# Canvas sub-account setup

## Every sub-account: nothing to upload

For about the next 6 months, pages are HTML only. They use SALT, which the
**root account** theme already loads in every sub-account. So **no
sub-account uploads any CSS or JavaScript**: not program sub-accounts, not
the Student Lounges sub-account, and not designers' practice (sandbox)
sub-accounts. Program colors come from each page's `salt-program-` class, not
from Canvas.

> ⚠️ **Never upload the SALT files themselves in a sub-account.** SALT would
> load twice. `salt.js` resets itself when it starts, so a second copy attaches
> every button twice, and reveals and flip cards open and instantly close.

## If loader files were already uploaded somewhere

Earlier plans had small "loader" files for designer sandbox sub-accounts and
the Student Lounges sub-account. Those files have been removed from GitHub. If
any were uploaded in Canvas, take them out:

1. Open the sub-account → **Themes** → open its theme in the **Theme Editor**.
2. On the **Upload** tab, remove the CSS file, JavaScript file, Mobile app CSS
   file, and Mobile app JavaScript file.
3. **Preview Your Changes** → **Save theme** → **Apply theme**.

Designers can keep their practice sub-accounts and courses for previewing
pages. They just load SALT, like every other course.

## GitHub Pages (banners)

Banner images are served from this repository through GitHub Pages
(`https://dtc-edex.github.io/dtc-programs/`). It's turned on under Settings →
Pages → Deploy from branch → `main` → `/ (root)`. See [banners.md](banners.md).
