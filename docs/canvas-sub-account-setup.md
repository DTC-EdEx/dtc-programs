# Canvas sub-account setup

## Program sub-accounts: nothing to upload (for now)

Right now, program pages are HTML only. They use SALT, which the **root
account** theme already loads in every sub-account. So a program
sub-account needs **no uploaded files**. Program colors come from each page's
`salt-program-` class, not from Canvas.

> ⚠️ **Never upload the SALT files themselves in a sub-account.** SALT would
> load twice. `salt.js` resets itself when it starts, so a second copy attaches
> every button twice, and reveals and flip cards open and instantly close.

If the team later decides programs may have their own CSS and JavaScript, the
paused files are in `templates/program-code/`, and the steps are the same as
for a sandbox below.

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
