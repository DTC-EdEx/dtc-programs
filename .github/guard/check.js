#!/usr/bin/env node
/*
 * Team rules check for pull requests (run by .github/workflows/team-rules.yml).
 *
 *   node .github/guard/check.js <base-ref> <head-ref> <github-username>
 *
 * It reads the pull request's changes with git (it never runs anything from
 * the pull request) and fails if the author changed something the team rules
 * keep for Trae and Wes. For now designers write HTML only:
 *
 *   - No CSS or JavaScript anywhere, and no Canvas loader files.
 *   - programs/: pages (.html), images, and notes (.md). Pages may not contain
 *     <script>, <style>, <link>, or style="..." (SALT's classes only). The
 *     "Colors" and "Program code" sections of a program's CLAUDE.md, and adding
 *     or removing a program: Trae or Wes only.
 *   - student-lounges/: Keith's example pages, banners, and notes. Its rules
 *     (CLAUDE.md above "## Decisions and notes"): Trae or Wes only.
 *   - Everything else (CLAUDE.md, README.md, .github/, docs/, templates/,
 *     anything at the top level): Trae or Wes only.
 *
 * Trae and Wes (the "admins" in people.json) pass every check.
 */
"use strict";

var execFileSync = require("child_process").execFileSync;
var fs = require("fs");
var path = require("path");

var base = process.argv[2];
var head = process.argv[3];
var author = String(process.argv[4] || "").toLowerCase();
if (!base || !head || !author) {
    console.error("Usage: node .github/guard/check.js <base-ref> <head-ref> <github-username>");
    process.exit(2);
}

var people = JSON.parse(fs.readFileSync(path.join(__dirname, "people.json"), "utf8"));
function lower(name) {
    return String(name || "").toLowerCase();
}
var admins = (people.admins || []).map(lower);
var isAdmin = admins.indexOf(author) !== -1;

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

/* Text before the first heading in `stops` (the protected rules part). */
function rulesPart(text, stops) {
    if (text === null) return null;
    var at = text.length;
    stops.forEach(function (heading) {
        var i = text.indexOf("\n" + heading);
        if (i !== -1 && i < at) at = i;
    });
    return text.slice(0, at);
}

/* The "## Colors" and "## Program code ..." sections of a program CLAUDE.md. */
function programLockedSections(text) {
    if (text === null) return null;
    var parts = text.split(/\n(?=## )/);
    return parts
        .filter(function (part) {
            return /^## (Colors|Program code)/.test(part.replace(/^\n+/, ""));
        })
        .join("\n");
}

var ASSETS = /\.(html?|png|jpe?g|gif|webp|md)$/i;
var CODE = /\.(css|scss|less|js|mjs|cjs|ts)$/i;
var NO_CODE = "designers write HTML only for now. CSS and JavaScript changes go to Trae (see CLAUDE.md, \"Asking for a SALT change\").";

function checkPage(file, text) {
    if (text === null) return true;
    if (/<\s*(script|style|link)\b/i.test(text)) {
        block(file, "pages can't contain <script>, <style>, or <link>. Use SALT components only.");
        return false;
    }
    if (/<[^>]*\sstyle\s*=/i.test(text)) {
        block(file, "pages can't use style=\"...\". Use SALT's classes only.");
        return false;
    }
    return true;
}

changed.forEach(function (file) {
    if (isAdmin) return;
    var parts = file.split("/");
    var name = parts[parts.length - 1];
    var oldText = fileAt(mergeBase, file);
    var newText = fileAt(head, file);

    if (parts.indexOf("canvas-upload") !== -1 || CODE.test(name)) {
        return block(file, NO_CODE);
    }

    /* student-lounges/... (Keith) */
    if (parts[0] === "student-lounges" && parts.length > 1) {
        if (lower(people.keith) !== author) {
            return block(file, "the Student Lounge design is changed by Keith.");
        }
        if (parts.length === 2 && name === "CLAUDE.md") {
            var stop = ["## Decisions and notes"];
            if (rulesPart(oldText, stop) !== rulesPart(newText, stop)) {
                return block(file, "the Student Lounge rules (above \"## Decisions and notes\") are changed only by Trae or Wes.");
            }
            return;
        }
        if (name !== ".gitkeep" && !ASSETS.test(name)) {
            return block(file, "the Student Lounges folder holds example pages, banners, and notes only.");
        }
        if (/\.html?$/i.test(name)) checkPage(file, newText);
        return;
    }

    /* programs/... */
    if (parts[0] === "programs" && parts.length > 2) {
        if (name === "CLAUDE.md") {
            if (oldText === null || newText === null) {
                return block(file, "adding or removing a program is done by Trae or Wes.");
            }
            if (programLockedSections(oldText) !== programLockedSections(newText)) {
                return block(file, "the \"Colors\" and \"Program code\" sections are changed only by Trae or Wes.");
            }
            return;
        }
        if (name !== ".gitkeep" && !ASSETS.test(name)) {
            return block(file, "program folders hold pages (.html), images, and notes only. " + NO_CODE);
        }
        if (/\.html?$/i.test(name)) checkPage(file, newText);
        return;
    }

    block(file, "team files are changed only by Trae or Wes.");
});

var summary;
if (problems.length) {
    summary =
        "## Team rules check: changes needed\n\n" +
        "This pull request by @" + author + " changes things the team rules keep for someone else:\n\n" +
        problems.join("\n") +
        "\n\nSee `CLAUDE.md` (\"Who can merge what\"). If this change is intended, ask Trae or Wes.\n";
} else {
    summary = "## Team rules check: passed\n\n" + changed.length + " changed file(s) follow the team rules.\n";
}
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
process.exit(problems.length ? 1 : 0);
