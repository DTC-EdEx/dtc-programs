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

1. Start a Claude Code session on `DTC-EdEx/dtc-programs` and say:
   "This is a Development session for <name>."
2. Describe what you want to try. Claude builds it in your folder on a branch
   and opens a pull request.
3. Merge it yourself. Wait about 10 minutes.
4. Paste the practice page into a course in your Development sub-account and
   try it.

## The few rules

1. **Public repository.** No student information, passwords, or keys.
2. **Never copy `salt.css` or `salt.js`.** SALT already loads from the root
   account. A second copy breaks every SALT component on the page.
3. **Only you change your folder** (Trae and Wes can too). The Team rules
   check blocks anyone else.
4. **Loader files** (`canvas-upload/`) are changed only by Trae or Wes.

## From Development to a program (or SALT)

Nothing moves from a Development folder as-is. To use an idea in your
program, rebuild it to the program rules (SALT look and feel, accessible,
works on phones), put it in the program's `program.css` / `program.js`,
check it yourself, and have another designer approve it. See
[accessibility-review.md](accessibility-review.md). If other programs could
use it, propose it for SALT in that pull request (Jodie reviews proposals).

## Adding a folder for a new person (Trae or Wes)

1. Copy `templates/development/` to `development/<first-name>/` and replace
   `[NAME]`, `[FIRST]`, and `[folder]` in every file.
2. Add the folder to `.github/CODEOWNERS` and to `.github/guard/people.json`
   (under `development`, and the person under `people`).
3. Create their Development sub-account in Canvas and upload the two loader
   files (see [canvas-sub-account-setup.md](canvas-sub-account-setup.md)).
