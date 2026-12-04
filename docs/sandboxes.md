# Designer sandboxes

Each designer has a **sandbox**: a Canvas sub-account of their own plus a
matching folder in this repository, `sandboxes/<name>/`. It's a practice field
next to the stadium. You can try any play there, and nothing you do changes a
real game.

**Right now, program pages are HTML only.** They use SALT's pre-approved
components and examples, and no program loads its own CSS or JavaScript. A
sandbox is the one place where a designer can try new CSS and JavaScript.

## What's in a sandbox folder

```
sandboxes/<name>/
    CLAUDE.md          what the sandbox is, its rules, and a list of experiments
    sandbox.css        styles that load only in your sandbox sub-account
    sandbox.js         JavaScript that loads only in your sandbox sub-account
    pages/             practice pages (.html) to paste into sandbox courses
    canvas-upload/     two loader files, uploaded once to your sandbox sub-account
```

Sandboxes today: `heather`, `ixchel`, `jodie`, `keith`, `stacie`, `trae`.

## Who changes what

- **Only you approve and merge changes to your own sandbox.** The Team rules
  check blocks anyone else's pull request that changes it (Trae and Wes
  excepted), and GitHub notifies you through `.github/CODEOWNERS`.
- Never change someone else's sandbox, a program folder, or `DTC-Main-SALT`
  from a sandbox session.

## Working in your sandbox with Claude Code

1. Start a Claude Code session on `DTC-EdEx/dtc-programs` and say:
   "This is my sandbox session (`sandboxes/<name>/`)."
2. Describe what you want to try. Claude builds it in your sandbox folder on a
   branch and opens a pull request.
3. Merge it yourself. Wait about 10 minutes.
4. Paste the practice page into a course in your sandbox sub-account. Try it
   on a computer, in the Canvas app, and with keyboard only.

## Rules that still apply in a sandbox

1. **Keep the SALT look and feel.** Colors and corners only from SALT's
   `var(--salt-...)` settings, SALT's focus outline, phone-first. See
   [salt-look-and-feel.md](salt-look-and-feel.md).

2. **Public repository.** No student names, grades, photos, or records.
3. **Never copy `salt.js` or `salt.css`** into a sandbox or a page. SALT
   already loads from the root account. A second copy breaks every
   interactive component.
4. **Prefix everything with `salt-pilot-`**: classes, `data-` attributes, and
   saved browser data. Then an idea can move into SALT without colliding.
5. **Activate only on pages that use it.** Each experiment looks for its own
   class and leaves other pages alone.

## From sandbox to everyone

```
1. Try it        Build it in your sandbox. Test it in your sandbox courses.
2. Make it ready Keyboard only (Tab, Enter, Space, Esc), visible focus, screen-reader
                 labels, phone and Canvas app, never color alone. Jodie can help.
3. Show it       Demo it at a team meeting.
4. Ask           Give Claude: the link to the Canvas page where it works, what it
                 is and does, that Jodie checked its accessibility, and that you
                 checked it on a phone in the Canvas app. Claude copies it into
                 DTC-Main-SALT (salt-pilot- becomes salt-), adds it to the
                 showcase, and opens a pull request. Trae or Wes approves.
5. Use it        Once it's live in SALT, any designer can use it on program pages.
```

## Adding a sandbox for a new designer (Trae or Wes)

1. Copy `templates/sandbox/` to `sandboxes/<first-name>/`.
2. Replace `[NAME]`, `[FIRST]`, and `[folder]` in every file.
3. Add the folder to `.github/CODEOWNERS` and `.github/guard/people.json`
   (under `sandboxes`) with the designer's GitHub username.
4. Create their sandbox sub-account in Canvas and upload the two loader files
   (see [canvas-sub-account-setup.md](canvas-sub-account-setup.md)).
