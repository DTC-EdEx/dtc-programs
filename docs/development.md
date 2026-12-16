# Development folders

Each person has a **Development folder** here, `development/<name>/`, and a
**Development sub-account** in Canvas that loads it. It's a free-range
space: any CSS, any JavaScript, any look and feel. It doesn't have to follow
SALT. Think of it as a test kitchen: try any recipe there before anything
goes on the restaurant's menu.

Folders: `heather`, `ixchel`, `jodie`, `keith`, `stacie`, `trae`, `wes`.

## What's in a folder

```
development/<name>/
    CLAUDE.md          what the folder is, its few rules, and a list of experiments
    development.css    styles that load only in your Development sub-account
    development.js     JavaScript that loads only in your Development sub-account
    pages/             practice pages (.html) to paste into Development courses
    canvas-upload/     two loader files, uploaded once to your Development sub-account
```

## Working in your folder with Claude Code

1. Start a Claude Code session with **both** `DTC-EdEx/dtc-programs` and
   `DTC-EdEx/DTC-Main-SALT`, and say: "This is a Development session for
   <name>."
2. Describe what you want to try. Claude builds it in your folder on a branch
   and opens a pull request.
3. **Claude runs the SALT check** and tells you if SALT already has something
   similar, or if anything you built could clash with SALT (for example, a
   class name SALT already uses). Fix those before you show the idea to
   anyone. The results are also in the pull request.
4. Merge it yourself. Wait about 10 minutes.
5. Paste the practice page into a course in your Development sub-account and
   try it.

## The few rules

1. **Public repository.** No student information, passwords, or keys.
2. **Never put student information or Canvas security at risk.** Your code
   runs as whoever is signed in, admins included. So it never reads,
   changes, or sends grades, submissions, enrollments, or other student data
   through the Canvas API; never sends anything to a website outside Canvas
   or loads scripts from other websites; and never changes Canvas's own
   menus, settings, Gradebook, Quizzes, or Modules. When in doubt, ask Trae
   or Wes first.
3. **Never copy `salt.css` or `salt.js`.** SALT already loads from the root
   account. A second copy breaks every SALT component on the page.
4. **Only you change your folder** (Trae and Wes can too). The Team rules
   check blocks anyone else.
5. **Loader files** (`canvas-upload/`) are changed only by Trae or Wes.

## From Development to a program (or SALT)

**For now, nothing moves from a Development folder into a program.**
Designers build HTML only (December 11, 2026). You can show an idea to the
team, or send Wes or Trae a request for SALT in Teams.

**A new component for SALT** (Wes and Trae, December 16, 2026): if a page
really needs something SALT doesn't have, it probably helps other programs
too, so it's proposed for `DTC-Main-SALT`:

1. Claude checks whether SALT already has something that works, and asks
   what the learner does with it and which programs could use it.
2. You build it here with `salt-pilot-` names; Claude runs the SALT check.
3. You test it here for accessibility and phones (`docs/accessibility-review.md`).
4. You send Wes or Trae the proposal in Teams (Claude drafts it) to put it on
   the next team meeting agenda.
5. You present it, the team suggests changes, and you make them here.
6. Trae or Wes bring it into `DTC-Main-SALT` and merge it.

This should be rare. Small fixes to existing components are just a Teams
message. There's no approval buddy process for now. See "Proposing a new
SALT component" in `CLAUDE.md`.

## Adding a folder for a new person (Trae or Wes)

1. Copy `templates/development/` to `development/<first-name>/` and replace
   `[NAME]`, `[FIRST]`, and `[folder]` in every file.
2. Add the folder to `.github/CODEOWNERS` and to `.github/guard/people.json`
   (under `development`, and the person under `people`).
3. Create their Development sub-account in Canvas and upload the two loader
   files (see [canvas-sub-account-setup.md](canvas-sub-account-setup.md)).
