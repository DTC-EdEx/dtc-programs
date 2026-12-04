# Canvas sub-account setup

## Program sub-accounts: nothing to upload (for now)

Right now, program pages are HTML only. They use SALT, which the **root
account** theme already loads in every sub-account. So a program
sub-account needs **no uploaded files**. Program colors come from each page's
`salt-program-` class, not from Canvas.

> ⚠️ **Never upload the SALT files themselves in a sub-account.** SALT would
> load twice. `salt.js` resets itself when it starts, so a second copy attaches
> every button twice, and reveals and flip cards open and instantly close.

## The Student Lounges sub-account (Keith)

Every program's Student Lounge course is in the **Student Lounges**
sub-account. It gets Keith's two loader files, uploaded **once**, the same way
as a sandbox (table below):

- `student-lounges/canvas-upload/student-lounges-theme.css` as the CSS file
  and the Mobile app CSS file
- `student-lounges/canvas-upload/student-lounges-theme.js` as the JavaScript
  file and the Mobile app JavaScript file

After that, Keith's merged changes reach every Student Lounge in about 10
minutes. Check that `https://dtc-edex.github.io/dtc-programs/student-lounges/student-lounges.css`
shows code before uploading.

## Turning on program code later (Trae or Wes)

When the team decides a program may have its own CSS and JavaScript:

1. In a Claude Code session on this repository, run
   `node tools/enable-program-code.js <folder>` (for example
   `hvacr-technician`, `udc-programs/weld`, or `--all` for every program).
   It adds the program's `program.css` and `program.js`, its Canvas loader
   files, the "Program code (on)" section in its `CLAUDE.md`, and the
   `.github/CODEOWNERS` lines.
2. Open a pull request and merge it.
3. Upload the program's `canvas-upload/program-theme.css` and
   `program-theme.js` in its sub-account theme, the same way as a sandbox
   (table below, with `program-theme` in place of `sandbox-theme`).

All program code follows [salt-look-and-feel.md](salt-look-and-feel.md).

## Designer sandbox sub-accounts

Each designer's sandbox sub-account gets **two small loader files**, uploaded
**once**. They point Canvas at `sandboxes/<name>/sandbox.css` and
`sandbox.js` on GitHub. After that, changes happen in GitHub, and Canvas picks
them up within about 10 minutes of a merge.

| Theme Editor → Upload slot | Root account (done) | Each sandbox sub-account |
| --- | --- | --- |
| CSS file | SALT browser styles | `canvas-upload/sandbox-theme.css` |
| JavaScript file | SALT browser code | `canvas-upload/sandbox-theme.js` |
| Mobile app CSS file | SALT mobile styles | `canvas-upload/sandbox-theme.css` (same file) |
| Mobile app JavaScript file | SALT mobile code | `canvas-upload/sandbox-theme.js` (same file) |

### One-time setup (root account admin)

1. Turn on **GitHub Pages** for `DTC-EdEx/dtc-programs`: Settings → Pages →
   Deploy from branch → `main` → `/ (root)`. Check that
   `https://dtc-edex.github.io/dtc-programs/sandboxes/trae/sandbox.css`
   shows code.
2. In Canvas, root account → **Settings** → check **"Let sub-accounts use the
   Theme Editor to customize their own branding."** Save. If a sub-account's
   Theme Editor has no **Upload** tab afterward, custom JavaScript/CSS for
   sub-accounts also has to be allowed for your Canvas instance. Check the root
   account settings, or ask your Instructure contact.
3. Create one sandbox sub-account per designer, with their practice courses
   inside it. Record its exact name in `sandboxes/<name>/CLAUDE.md`.

### For each sandbox sub-account

1. Download the two files from GitHub: open
   `sandboxes/<name>/canvas-upload/sandbox-theme.css` → **Download raw file**
   (the down-arrow button). Do the same for `sandbox-theme.js`.
2. In Canvas, open the sandbox sub-account → **Themes** → open its theme in
   the **Theme Editor** → **Upload** tab, and upload the files as shown in the
   table above.
3. **Preview Your Changes** → **Save theme** → **Apply theme**.
4. Check a SALT page in a sandbox course:
   - Interactive pieces (reveals, flip cards, tabs) open and close normally.
   - SALT and the sandbox file each loaded once. Open the browser console
     (F12) and run
     `[...document.scripts].map(s => s.src).filter(s => s.includes("github.io"))`.
     You should see each file listed one time.
