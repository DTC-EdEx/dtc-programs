#!/usr/bin/env node
/*
 * Turn on CSS and JavaScript for one or more programs (Trae or Wes only).
 *
 *   node tools/enable-program-code.js hvacr-technician
 *   node tools/enable-program-code.js udc-programs/tewt plumbing-apprenticeship
 *   node tools/enable-program-code.js --all
 *
 * For each program folder it:
 *   1. copies templates/program-code/ into programs/<folder>/ (program.css,
 *      program.js, and the two Canvas loader files), filling in the
 *      program's name and folder;
 *   2. switches the program's CLAUDE.md "Program code" section to
 *      "Program code (on)", with today's date and who owns which files;
 *   3. adds .github/CODEOWNERS lines so the right people are notified
 *      (the designer, Jodie, Trae, and Wes for program.css / program.js).
 *
 * It never overwrites a file that already exists. Then open a pull request,
 * and after it merges upload the program's two canvas-upload/ files in its
 * Canvas sub-account (docs/canvas-sub-account-setup.md).
 */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var TEMPLATE = path.join(ROOT, "templates", "program-code");
var CODEOWNERS = path.join(ROOT, ".github", "CODEOWNERS");
var OFF = "## Program code\n";
var NOTES = "## Decisions and notes";

function fail(message) {
    console.error("Stopped: " + message);
    process.exit(1);
}

function listFiles(dir, base) {
    base = base || "";
    var out = [];
    fs.readdirSync(path.join(dir, base)).forEach(function (name) {
        var rel = path.join(base, name);
        if (fs.statSync(path.join(dir, rel)).isDirectory()) out = out.concat(listFiles(dir, rel));
        else out.push(rel);
    });
    return out;
}

function allProgramFolders() {
    var found = [];
    function walk(rel) {
        var dir = path.join(ROOT, "programs", rel);
        if (rel && fs.existsSync(path.join(dir, "CLAUDE.md"))) found.push(rel);
        fs.readdirSync(dir).forEach(function (name) {
            var sub = rel ? rel + "/" + name : name;
            if (fs.statSync(path.join(ROOT, "programs", sub)).isDirectory() && fs.existsSync(path.join(ROOT, "programs", sub, "CLAUDE.md")))
                walk(sub);
        });
    }
    walk("");
    return found;
}

/* The owners listed on a CODEOWNERS line, e.g. "/programs/business/". */
function ownersOf(lines, pattern) {
    for (var i = 0; i < lines.length; i++) {
        var parts = lines[i].trim().split(/\s+/);
        if (parts[0] === pattern) return parts.slice(1);
    }
    return null;
}

function enable(folder, today) {
    folder = folder.replace(/^programs\//, "").replace(/\/+$/, "");
    if (!/^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(folder)) fail('"' + folder + '" is not a program folder name.');
    var dir = path.join(ROOT, "programs", folder);
    var claudePath = path.join(dir, "CLAUDE.md");
    if (!fs.existsSync(claudePath)) fail("programs/" + folder + "/CLAUDE.md not found.");

    var claude = fs.readFileSync(claudePath, "utf8");
    if (claude.indexOf(OFF) === -1) {
        console.log("- programs/" + folder + ": already on (no \"## Program code\" section). Skipped.");
        return false;
    }
    var name = (claude.match(/^# (.+)$/m) || [])[1] || folder;

    /* 1. files */
    var files = listFiles(TEMPLATE);
    files.forEach(function (rel) {
        if (fs.existsSync(path.join(dir, rel))) fail("programs/" + folder + "/" + rel + " already exists. Nothing was changed for this program.");
    });
    files.forEach(function (rel) {
        var text = fs
            .readFileSync(path.join(TEMPLATE, rel), "utf8")
            .split("[PROGRAM NAME]").join(name)
            .split("[program-folder]").join(folder);
        fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
        fs.writeFileSync(path.join(dir, rel), text);
    });

    /* 2. CLAUDE.md */
    var start = claude.indexOf(OFF);
    var end = claude.indexOf(NOTES, start);
    if (end === -1) fail("programs/" + folder + '/CLAUDE.md has no "' + NOTES + '" section.');
    var section =
        "## Program code (on)\n\n" +
        "Turned on " + today + ". This program's sub-account loads `program.css` and\n" +
        "`program.js` from this folder, after SALT. The program's designer owns them.\n" +
        "All code follows `docs/salt-look-and-feel.md`. The designer checks\n" +
        "accessibility and phones first and links the Canvas page, Jodie approves,\n" +
        "and then Trae or Wes approves (`docs/accessibility-review.md`). Home\n" +
        "page design stays in SALT (Heather), and Student Lounge code stays in\n" +
        "`student-lounges/` (Wes).\n\n" +
        "`canvas-upload/` holds the two loader files for the Canvas sub-account\n" +
        "theme. Don't change them.\n\n" +
        "### Activities\n\n" +
        "List each one: what it does, which pages use it, the date it merged, and\n" +
        "who approved it.\n\n" +
        "- (none yet)\n\n";
    claude = claude.slice(0, start) + section + claude.slice(end);
    claude = claude.replace(
        /(## Decisions and notes\n\n<!--[\s\S]*?-->\n)/,
        "$1\n- " + today + " — Program CSS and JavaScript turned on (tools/enable-program-code.js).\n"
    );
    fs.writeFileSync(claudePath, claude);

    /* 3. CODEOWNERS */
    if (fs.existsSync(CODEOWNERS)) {
        var co = fs.readFileSync(CODEOWNERS, "utf8");
        var lines = co.split("\n");
        var top = folder.split("/")[0];
        var designer = ownersOf(lines, "/programs/" + top + "/") || [];
        var admins = ownersOf(lines, "*") || [];
        var codeOwners = designer.concat(["@JodieWard"], admins).filter(function (u, i, all) {
            return all.indexOf(u) === i;
        });
        var base = "/programs/" + folder + "/";
        function row(p, owners) {
            var key = base + p;
            while (key.length < 62) key += " ";
            return key.replace(/ *$/, " ") + owners.join(" ");
        }
        var block = [
            "",
            "# " + name + ": program code (turned on " + today + ")",
            row("program.*", codeOwners),
            row("canvas-upload/", admins)
        ];
        fs.writeFileSync(CODEOWNERS, co.replace(/\n*$/, "\n") + block.join("\n") + "\n");
    }

    console.log("- programs/" + folder + " (" + name + "): turned on.");
    return true;
}

var args = process.argv.slice(2);
if (!args.length) {
    console.log("Usage: node tools/enable-program-code.js <program-folder> [...]   or   --all");
    process.exit(1);
}
var today = new Date().toISOString().slice(0, 10);
var folders = args[0] === "--all" ? allProgramFolders() : args;
var changed = folders.filter(function (f) {
    return enable(f, today);
});
if (changed.length) {
    console.log("\nNext:");
    console.log("1. Open a pull request (Trae or Wes merge it).");
    console.log("2. After it merges, upload each program's canvas-upload/ files in its Canvas");
    console.log("   sub-account theme (docs/canvas-sub-account-setup.md).");
}
