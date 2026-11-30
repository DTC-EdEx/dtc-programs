# Banner images

Each program has a `banners/` folder for its course home page and Student
Lounge banner images:

```
programs/<program>/banners/
    home-page/          one banner per course, e.g. tepl-1120.png
    student-lounge/     the program's Student Lounge banner(s)
```

## Why here instead of OneDrive

OneDrive public links expire after 30 days. This repository is public and
GitHub Pages already serves it to Canvas (that's how each program's
`program.js` loads), so a banner saved here keeps working until someone
deletes it.

## Adding a banner

1. **Name the file** in lowercase with hyphens, after the course code or page:
   `tepl-1120.png`, `student-lounge.png`. No spaces.
2. **Keep it small.** Save as `.png` or `.jpg`, about 1200 px wide, and under
   500 KB if you can. GitHub refuses any file over 100 MB.
3. **Put it in the right folder** and open a pull request, the same as a page.
   The merge rules are the same as for `home-page/` and `student-lounge/`.
4. **After it merges, wait about 10 minutes**, then use this address in the
   page's `<img src="...">`:

   ```
   https://dtc-edex.github.io/dtc-programs/programs/<program>/banners/home-page/<file>
   ```

   For example:
   `https://dtc-edex.github.io/dtc-programs/programs/hvacr-technician/banners/home-page/tehv-1100.png`

   For a UDC course, include the sub-account folder:
   `.../programs/udc-programs/weld/banners/home-page/<file>`

## Rules

- **Everything here is public.** No student photos, names, or anything from a
  student record. Get permission for any photo of a staff member or
  instructor before adding it.
- **Every banner needs `alt` text** on the page. If the banner has words in
  it, the `alt` text says those words. If it's only decoration, use `alt=""`.
- **Words in a banner** need at least 4.5:1 contrast with what's behind them,
  the same as page text. Put important information (dates, links) in the page
  itself, not only in the image.
- **Changing a banner:** give the new file a new name (`tepl-1120-v2.png`) and
  update the page's link. Browsers and Canvas can keep showing an old image
  for a while when a file is replaced under the same name.
- Only use images the college has the right to use.
