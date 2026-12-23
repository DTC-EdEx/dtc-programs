# Canvas sub-account setup

The **root account** theme loads SALT on every Canvas page. Program, Student
Lounges, and Development sub-accounts each add **two small loader files** on
top of it, uploaded **once**. A loader points Canvas at that sub-account's
CSS or JavaScript file on GitHub, so after that, changes happen in GitHub and
Canvas picks them up about 10 minutes after a merge.

Canvas loads every account's files from the top down: root (SALT) first, then
the sub-account's own. A UDC sub-account (for example UDC - TEWT) loads SALT,
then `udc-programs/program.*`, then its own `udc-programs/tewt/program.*`.

> ⚠️ **Never upload the SALT files themselves in a sub-account.** SALT would
> load twice. `salt.js` resets itself when it starts, so a second copy attaches
> every button twice, and reveals and flip cards open and instantly close.

## Which files go where

| Sub-account | Theme Editor → Upload: **CSS file** and **Mobile app CSS file** | **JavaScript file** and **Mobile app JavaScript file** |
| --- | --- | --- |
| Root account (done) | SALT browser / mobile styles | SALT browser / mobile code |
| Each program (and each UDC sub-account) | `programs/<program>/canvas-upload/program-theme.css` | `programs/<program>/canvas-upload/program-theme.js` |
| Student Lounges | `student-lounges/canvas-upload/student-lounges-theme.css` | `student-lounges/canvas-upload/student-lounges-theme.js` |
| Each person's Development sub-account | `development/<name>/canvas-upload/development-theme.css` | `development/<name>/canvas-upload/development-theme.js` |

Use the **same file** for the browser slot and the Mobile app slot.

**Exceptions. UDC - TEMT** had its own code before SALT, with different
CSS for the Canvas app, so it has three loader files. Follow the table in
`programs/udc-programs/temt/CLAUDE.md`. **Machining Technology** uses its two
loader files in the browser slots only; leave its Mobile app slots as they are.

## One-time setup (root account admin)

1. GitHub Pages is on for `DTC-EdEx/dtc-programs` (Settings → Pages → Deploy
   from branch → `main` → `/ (root)`). Check that
   `https://dtc-edex.github.io/dtc-programs/programs/business/program.js`
   shows code.
2. In Canvas, root account → **Settings** → check **"Let sub-accounts use the
   Theme Editor to customize their own branding."** Save. If a sub-account's
   Theme Editor has no **Upload** tab afterward, custom JavaScript/CSS for
   sub-accounts also has to be allowed for your Canvas instance. Check the
   root account settings, or ask your Instructure contact.
3. Create a **Development** sub-account for each person (Heather, Ixchel,
   Jodie, Keith, Stacie, Trae, Wes), with practice courses inside it. Record
   its exact name in `development/<name>/CLAUDE.md`.

## For each sub-account

1. Download the two loader files from GitHub: open the file (table above) →
   **Download raw file** (the down-arrow button).
2. In Canvas, open the sub-account → **Themes** → open its theme in the
   **Theme Editor** → **Upload** tab, and upload the files as in the table.
3. **Preview Your Changes** → **Save theme** → **Apply theme**.
4. Check a SALT page in a course in that sub-account:
   - Interactive pieces (reveals, flip cards, tabs) open and close normally.
   - Each file loaded once. Open the browser console (F12) and run
     `[...document.scripts].map(s => s.src).filter(s => s.includes("github.io"))`.
     You should see SALT and the sub-account's file, each one time.

A program whose `program.css` and `program.js` are still empty loads two
empty files: nothing changes for students until its designer adds code.

## Removing code from a sub-account

Open the sub-account → **Themes** → **Theme Editor** → **Upload**, remove the
four files, then **Preview Your Changes** → **Save theme** → **Apply theme**.
Or, to stop a program's code without Canvas, empty its `program.css` /
`program.js` in GitHub.
