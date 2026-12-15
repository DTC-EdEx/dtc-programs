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

Planned for later (not in effect yet): you test the component in your
Development sub-account for accessibility and phones, your **approval
buddy** (another designer) signs off, Claude Code checks that it doesn't
clash with `DTC-Main-SALT`, and with your buddy's sign-off it's merged into
your program's folder. If the team thinks other programs could use it, it
goes into SALT only with Jodie's approval plus Wes's or Trae's. See "Coming
later" in `CLAUDE.md`.

## Adding a folder for a new person (Trae or Wes)

1. Copy `templates/development/` to `development/<first-name>/` and replace
   `[NAME]`, `[FIRST]`, and `[folder]` in every file.
2. Add the folder to `.github/CODEOWNERS` and to `.github/guard/people.json`
   (under `development`, and the person under `people`).
3. Create their Development sub-account in Canvas and upload the two loader
   files (see [canvas-sub-account-setup.md](canvas-sub-account-setup.md)).
