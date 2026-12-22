#!/usr/bin/env node
/*
 * Team rules check for pull requests (run by .github/workflows/team-rules.yml).
 *
 *   node .github/guard/check.js <base-ref> <head-ref> <github-username> [reviews.json]
 *
 * It reads the pull request's changes with git (it never runs anything from
 * the pull request) and the pull request's reviews (reviews.json, from the
 * GitHub API), and fails when a change breaks the team rules or still needs
 * someone's approval:
 *
 *   - HTML-only phase (people.json "htmlOnlyPhase.on", from December 11,
 *     2026): everything under programs/ is changed only by Trae or Wes.
 *     Designers build HTML pages to paste into Canvas and change only their
 *     own Development folder. Two exceptions: Keith (roles.studentLoungePages)
 *     may save HTML pages in any program's student-lounge/ folder (no CSS or
 *     JavaScript), and any designer may update a program's profile notes
 *     (its CLAUDE.md, added December 16, 2026). The program's designer (or
 *     backup designer) merges notes for their own program; notes for someone
 *     else's program wait for that designer's approval. The "Colors" and
 *     "Program code" sections and the Designer lines stay Trae's and Wes's.
 *     The program rules below wait for when it's off.
 *   - The pull request's description (from the template): every change under
 *     programs/ says who proposed it, which program, and that it has no
 *     student information. A page change also gives the Canvas page link and
 *     ticks the accessibility and mobile testing boxes. This applies to
 *     everyone, Trae and Wes included, because it's the record of the work.
 *   - programs/<program>/: pages (.html), images, notes (.md), and the
 *     program's own program.css and program.js.
 *       * Pages may not contain <script>, <style>, <link>, or style="..."
 *         (styles and scripts go in program.css / program.js).
 *       * program.css / program.js are changed only by the program's
 *         designer (or backup designer), Trae, or Wes.
 *       * A page change by anyone but the program's designer (or backup
 *         designer) needs the designer's approval, except Heather's changes
 *         to home-page/ and banners/, and Keith's changes to student-lounge/.
 *       * canvas-upload/ loaders, the "Colors" and "Program code" sections of
 *         a program's CLAUDE.md, and adding or removing a program: Trae or Wes.
 *   - Program CSS and JavaScript, in both phases and for everyone, Trae and
 *     Wes included (Trae, December 22, 2026): the description links the
 *     Canvas page where the component was built, Jodie approves
 *     (accessibility), and Trae or Wes approves (or wrote it). The one
 *     exception is code a sub-account already had: Trae or Wes tick
 *     "Existing Canvas code, moved here unchanged".
 *   - development/<name>/: free range, changed only by its owner.
 *   - student-lounges/ (design, examples, code): Wes (or Trae).
 *   - Everything else (CLAUDE.md, README.md, .github/, docs/, templates/,
 *     tools/, anything at the top level): Trae or Wes only.
 *
 * Trae and Wes (the "admins" in people.json) pass every check except the
 * description and the program code approvals above.
 * The program's designer is read from its CLAUDE.md on main, so a pull
 * request can't change who must approve it.
 */
"use strict";

var execFileSync = require("child_process").execFileSync;
var fs = require("fs");
var path = require("path");

var base = process.argv[2];
var head = process.argv[3];
var author = String(process.argv[4] || "").toLowerCase();
var reviewsFile = process.argv[5];
/* The pull request's description, from the workflow (never run, only read). */
var prBody = String(process.env.PR_BODY || "").replace(/<!--[\s\S]*?-->/g, "");
if (!base || !head || !author) {
    console.error("Usage: node .github/guard/check.js <base-ref> <head-ref> <github-username> [reviews.json]");
    process.exit(2);
}

var people = JSON.parse(fs.readFileSync(path.join(__dirname, "people.json"), "utf8"));
function lower(name) {
    return String(name || "").toLowerCase();
}
function usernameOf(person) {
    return (people.people || {})[person] || "";
}
function hasUsername(person) {
    var u = usernameOf(person);
    return !!u && !/GITHUB-USERNAME/i.test(u);
}
function isPerson(person) {
    return hasUsername(person) && lower(usernameOf(person)) === author;
}
var admins = (people.admins || []).map(lower);
var isAdmin = admins.indexOf(author) !== -1;
var roles = people.roles || {};
var htmlOnlyPhase = !!(people.htmlOnlyPhase && people.htmlOnlyPhase.on);

/* Who has approved: each reviewer's latest approve / changes-requested / dismissed review. */
var approvedBy = {};
if (reviewsFile && fs.existsSync(reviewsFile)) {
    var reviews = [];
    try {
        reviews = JSON.parse(fs.readFileSync(reviewsFile, "utf8"));
    } catch (e) {
        reviews = [];
    }
    if (Array.isArray(reviews)) {
        reviews.forEach(function (r) {
            if (!r || !r.user || !r.user.login) return;
            if (["APPROVED", "CHANGES_REQUESTED", "DISMISSED"].indexOf(r.state) === -1) return;
            approvedBy[lower(r.user.login)] = r.state === "APPROVED";
        });
    }
}
var ADMIN = "Trae or Wes";
function approvedByPerson(person) {
    return hasUsername(person) && approvedBy[lower(usernameOf(person))] === true;
}

function git(args, quiet) {
    return execFileSync("git", args, {
        encoding: "utf8",
        maxBuffer: 64 * 1024 * 1024,
        stdio: ["ignore", "pipe", quiet ? "ignore" : "inherit"]
    });
}
var mergeBase = git(["merge-base", base, head]).trim();

function fileAt(ref, file) {
    try {
        return git(["show", ref + ":" + file], true);
    } catch (e) {
        return null; /* the file doesn't exist there */
    }
}

/* Changed paths (both sides of a rename). */
var changed = [];
git(["diff", "--name-status", "-M", mergeBase, head])
    .split("\n")
    .filter(Boolean)
    .forEach(function (line) {
        line.split("\t").slice(1).forEach(function (p) {
            if (changed.indexOf(p) === -1) changed.push(p);
        });
    });

var problems = [];
function block(file, why) {
    problems.push("- `" + file + "`: " + why);
}

/* Approvals still needed: "Person" -> [reasons]. */
var waiting = {};
function need(person, why) {
    if (person === ADMIN) {
        if (isAdmin || admins.some(function (u) { return approvedBy[u] === true; })) return;
    } else if (approvedByPerson(person) || isPerson(person)) return;
    waiting[person] = waiting[person] || [];
    if (waiting[person].indexOf(why) === -1) waiting[person].push(why);
}

/* The "## Colors" and "## Program code ..." sections of a program CLAUDE.md. */
function programLockedSections(text) {
    if (text === null) return null;
    return text
        .split(/\n(?=## )/)
        .filter(function (part) {
            return /^## (Colors|Program code)/.test(part.replace(/^\n+/, ""));
        })
        .join("\n");
}

/* The "Designer" and "Backup designer" lines of a program CLAUDE.md. */
function designerLines(text) {
    if (text === null) return null;
    return (text.match(/^- \*\*(Designer|Backup designer):\*\*.*$/gm) || []).join("\n");
}

/* A program's profile notes (its CLAUDE.md): checks shared by both phases. */
function checkProgramNotes(file, oldText, newText) {
    if (oldText === null || newText === null) {
        block(file, "adding or removing a program is done by Trae or Wes.");
        return false;
    }
    if (programLockedSections(oldText) !== programLockedSections(newText)) {
        block(file, "the \"Colors\" and \"Program code\" sections are changed only by Trae or Wes.");
        return false;
    }
    if (designerLines(oldText) !== designerLines(newText)) {
        block(file, "the \"Designer\" and \"Backup designer\" lines decide who approves this program's changes, so only Trae or Wes change them.");
        return false;
    }
    return true;
}

/* The program folder a path belongs to ("business", "udc-programs/tewt"), from main. */
var programCache = {};
function programOf(parts) {
    var candidates = [];
    if (parts.length > 3) candidates.push(parts[1] + "/" + parts[2]);
    candidates.push(parts[1]);
    for (var i = 0; i < candidates.length; i++) {
        var folder = candidates[i];
        if (!(folder in programCache)) programCache[folder] = fileAt(mergeBase, "programs/" + folder + "/CLAUDE.md");
        if (programCache[folder] !== null) return folder;
    }
    return null;
}
function designersOf(folder) {
    var text = programCache[folder] || "";
    var names = [];
    [/^- \*\*Designer:\*\*\s*(.+)$/m, /^- \*\*Backup designer:\*\*\s*(.+)$/m].forEach(function (re) {
        var m = text.match(re);
        if (m) {
            var name = m[1].trim();
            if ((people.people || {})[name] !== undefined) names.push(name);
        }
    });
    return names;
}

var ASSETS = /\.(html?|png|jpe?g|gif|webp|svg|md)$/i;
var CODE = /\.(css|scss|less|js|mjs|cjs|ts)$/i;

function checkPage(file, text) {
    if (text === null) return;
    if (/<\s*(script|style|link)\b/i.test(text)) {
        return block(file, "pages can't contain <script>, <style>, or <link>." + (htmlOnlyPhase ? " Use SALT's components and classes only." : " Put styles and scripts in the program's program.css / program.js."));
    }
    if (/<[^>]*\sstyle\s*=/i.test(text)) {
        return block(file, "pages can't use style=\"...\". Use SALT's classes" + (htmlOnlyPhase ? "." : ", or a class styled in program.css."));
    }
}

/* Program CSS or JavaScript (not the Canvas loader files). */
function isProgramCode(file) {
    var parts = file.split("/");
    return parts[0] === "programs" && parts.indexOf("canvas-upload") === -1 && CODE.test(file);
}
/* Code a sub-account already had, moved here by Trae or Wes: no new approvals. */
var movedCode = isAdmin && ticked("Existing Canvas code, moved here unchanged");
function needCodeApprovals() {
    if (movedCode) return;
    need(roles.accessibility, "program CSS or JavaScript needs an accessibility approval first");
    need(ADMIN, "program CSS or JavaScript needs Trae's or Wes's approval after Jodie's");
}

changed.forEach(function (file) {
    if (isAdmin) {
        if (isProgramCode(file)) needCodeApprovals();
        return;
    }
    var parts = file.split("/");
    var name = parts[parts.length - 1];
    var oldText = fileAt(mergeBase, file);
    var newText = fileAt(head, file);

    if (parts.indexOf("canvas-upload") !== -1) {
        return block(file, "Canvas loader files are changed only by Trae or Wes.");
    }

    /* development/<name>/... : free range, owner only */
    if (parts[0] === "development" && parts.length > 2) {
        var owner = (people.development || {})[parts[1]];
        if (!owner) return block(file, "there's no Development folder named `" + parts[1] + "`. Trae or Wes add new ones.");
        if (!isPerson(owner)) return block(file, "only " + owner + " changes their own Development folder.");
        return;
    }

    /* student-lounges/... : Wes */
    if (parts[0] === "student-lounges") {
        return block(file, "the Student Lounge design and code are changed by Wes (or Trae).");
    }

    /* HTML-only phase: program folders are Trae's and Wes's for now. */
    if (parts[0] === "programs" && htmlOnlyPhase) {
        /* Exception: Keith saves Student Lounge pages (HTML only) in any program. */
        var phaseFolder = parts.length > 2 ? programOf(parts) : null;
        var phaseArea = phaseFolder ? parts.slice(phaseFolder.split("/").length + 1) : [];
        if (phaseArea.length === 2 && phaseArea[0] === "student-lounge" &&
                /\.html?$/i.test(name) && isPerson(roles.studentLoungePages)) {
            return checkPage(file, newText);
        }
        /* Exception: any designer updates a program's profile notes. */
        if (phaseArea.length === 1 && name === "CLAUDE.md") {
            if (!checkProgramNotes(file, oldText, newText)) return;
            var noteDesigners = designersOf(phaseFolder);
            if (noteDesigners.some(isPerson)) return; /* their own program: they merge it */
            if (!noteDesigners.length) {
                return block(file, "this program's CLAUDE.md doesn't name a designer listed in people.json yet, so Trae or Wes save its notes for now. Send them the notes in Teams.");
            }
            if (!noteDesigners.some(approvedByPerson)) {
                need(noteDesigners[0], "notes for " + phaseFolder + " (" + noteDesigners.join(" or ") + " approves)");
            }
            return;
        }
        return block(file, "for now (Wes's decision, December 11, 2026), only Trae or Wes change program folders. " +
            "Designers build HTML pages to paste into Canvas, and try code in their own Development folder. " +
            "To save a page here, send it to Trae or Wes in Teams. (Program profile notes, the program's CLAUDE.md, you can save yourself.)");
    }

    /* programs/... */
    if (parts[0] === "programs" && parts.length > 2) {
        var folder = programOf(parts);
        if (!folder) return block(file, "adding a program is done by Trae or Wes.");
        var inProgram = parts.slice(folder.split("/").length + 1);
        var area = inProgram.length > 1 ? inProgram[0] : "";

        if (inProgram.length === 1 && name === "CLAUDE.md") {
            if (!checkProgramNotes(file, oldText, newText)) return;
        } else if (inProgram.length === 1 && (name === "program.css" || name === "program.js")) {
            var codeDesigners = designersOf(folder);
            if (!codeDesigners.some(isPerson)) {
                return block(file, "a program's CSS and JavaScript are changed only by its designer" +
                    (codeDesigners.length ? " (" + codeDesigners.join(" or ") + ")" : "") +
                    ". Ask them, or build it in your Development folder.");
            }
            needCodeApprovals();
            return;
        } else if (CODE.test(name)) {
            return block(file, "program code goes only in the program's own program.css and program.js.");
        } else if (name !== ".gitkeep" && !ASSETS.test(name)) {
            return block(file, "program folders hold pages (.html), images, notes (.md), program.css, and program.js.");
        } else if (/\.html?$/i.test(name)) {
            checkPage(file, newText);
        }

        /* The program's designer approves changes by anyone else. */
        var designers = designersOf(folder);
        var mine = designers.some(isPerson);
        var heatherArea = (area === "home-page" || area === "banners") && isPerson(roles.homePagesAndBanners);
        var keithArea = area === "student-lounge" && isPerson(roles.studentLoungePages);
        if (!mine && !heatherArea && !keithArea) {
            if (!designers.length) {
                return block(file, "this program's CLAUDE.md doesn't name a designer listed in people.json. Ask Trae or Wes.");
            }
            var someoneApproved = designers.some(approvedByPerson);
            if (!someoneApproved) {
                need(designers[0], "changes to " + folder + " (" + designers.join(" or ") + " approves)");
            }
        }
        return;
    }

    block(file, "team files are changed only by Trae or Wes.");
});

/* The pull request's description: the record of who proposed it and how it
   was tested. Required for every change under programs/, for everyone. */
var missing = [];
function field(label) {
    var m = prBody.match(new RegExp("\\*\\*" + label + ":\\*\\*[ \\t]*([^\\n]*)", "i"));
    return m ? m[1].trim() : "";
}
function filledIn(value) {
    return !!value && !/PLACEHOLDER/i.test(value) && /[a-z0-9]/i.test(value);
}
function ticked(words) {
    return prBody.split("\n").some(function (line) {
        return /^\s*[-*]\s*\[[xX]\]/.test(line) && line.toLowerCase().indexOf(words.toLowerCase()) !== -1;
    });
}
var programChanges = changed.filter(function (f) {
    return f.split("/")[0] === "programs" && !/(^|\/)\.gitkeep$/.test(f);
});
var pageChanges = programChanges.filter(function (f) {
    return /\.html?$/i.test(f) && fileAt(head, f) !== null;
});
if (programChanges.length) {
    if (!filledIn(field("Proposed by"))) missing.push("**Proposed by:** the name of the designer who built or asked for this.");
    if (!filledIn(field("Program"))) missing.push("**Program:** which program this is for.");
    if (!ticked("No student information")) missing.push("Tick \"No student information or personal details are in this change.\"");
}
var codeChanges = movedCode ? [] : programChanges.filter(isProgramCode);
if (pageChanges.length || codeChanges.length) {
    if (!/https:\/\/davistech(\.beta)?\.instructure\.com\/courses\/\d+\//i.test(field("Canvas page link"))) {
        missing.push("**Canvas page link:** the link to the page in Canvas where it was built and tested (it starts with `https://davistech.instructure.com/courses/`).");
    }
}
if (pageChanges.length) {
    [
        ["Canvas accessibility checker", "Accessibility: the Canvas accessibility checker shows no issues."],
        ["UDOIT", "Accessibility: UDOIT shows no errors."],
        ["keyboard only", "Accessibility: it works with keyboard only."],
        ["on a phone", "Mobile: I checked it on a phone."],
        ["in the Canvas app", "Mobile: I checked it in the Canvas app (or the program's app line says rarely)."]
    ].forEach(function (box) {
        if (!ticked(box[0])) missing.push("Tick \"" + box[1] + "\"");
    });
}

var waitingLines = Object.keys(waiting).map(function (person) {
    var line = "- **" + person + "**: " + waiting[person].join("; ") + ".";
    if (person !== ADMIN && !hasUsername(person)) {
        line += " (" + person + "'s GitHub username isn't in `.github/guard/people.json` yet, so they can't approve here. Trae or Wes can merge it after " + person + " checks it.)";
    }
    return line;
});

var summary;
if (problems.length || waitingLines.length || missing.length) {
    summary = "## Team rules check: not ready yet\n\n";
    if (missing.length) {
        summary +=
            "The pull request's description is missing some of the record (edit the description at the top of the pull request; this check then runs again):\n\n" +
            missing.map(function (m) { return "- " + m; }).join("\n") + "\n\n" +
            "Only the person who did the testing ticks the testing boxes.\n\n";
    }
    if (problems.length) {
        summary +=
            "This pull request by @" + author + " changes things the team rules keep for someone else:\n\n" +
            problems.join("\n") + "\n\n";
    }
    if (waitingLines.length) {
        summary +=
            "Waiting for approval (approve with **Review changes → Approve**; this check then runs again):\n\n" +
            waitingLines.join("\n") + "\n\n";
    }
    summary += "See `CLAUDE.md` (\"Who can merge what\"). Questions: ask Trae or Wes.\n";
} else {
    summary = "## Team rules check: passed\n\n" + changed.length + " changed file(s) follow the team rules.\n";
}
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
process.exit(problems.length || waitingLines.length || missing.length ? 1 : 0);
