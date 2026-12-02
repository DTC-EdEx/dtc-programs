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

## Which banner a page shows

SALT picks the banner by itself. It works like a sticky note on a poster: the
program banner is the poster every course shows, and a course banner, if one
exists, goes on top.

| Page | SALT shows this banner if it exists... | ...otherwise |
| --- | --- | --- |
| Course home page (for example TEBP 1500) | `banners/home-page/tebp-1500.jpg` (or `.png`) | the program banner, e.g. `banners/home-page/tebp.jpg` |
| Student Lounge home page | `banners/student-lounge/student-lounge.jpg` (or `.png`) | the program banner in `banners/home-page/` |

So you only upload a course banner for a course that should look different.
Every other course uses the program banner.

## Adding a banner

1. **Name the file** in lowercase with a hyphen between the letters and
   numbers. No spaces.
   - Course banner: the course code, e.g. `tebp-1500.jpg` (not `TEBP 1500.jpg`
     or `tebp1500.jpg`).
   - Program banner: the program's course prefix, e.g. `tebp.jpg`.
   - Student Lounge banner: always `student-lounge.jpg` (or `.png`).
2. **Keep it small.** Save as `.jpg` or `.png`, about 1200 px wide, and under
   500 KB if you can. GitHub refuses any file over 100 MB. If both a `.jpg`
   and a `.png` have the same name, the `.jpg` wins.
3. **Put it in the right folder** and open a pull request, the same as a page.
   The merge rules are the same as for `home-page/` and `student-lounge/`.
4. **After it merges, wait about 10 minutes.** Pages already set up (step 5)
   pick it up without any change in Canvas.
5. **In the page's HTML**, the banner looks like this (from the SALT home page
   and Student Lounge examples):

   ```html
   <!-- course home page -->
   <div class="salt-home-banner" data-salt-banner="business/tebp-1500">
       <img src="https://dtc-edex.github.io/dtc-programs/programs/business/banners/home-page/tebp.jpg" alt="" />
   </div>

   <!-- Student Lounge home page -->
   <div class="salt-home-banner" data-salt-banner="business/student-lounge">
       <img src="https://dtc-edex.github.io/dtc-programs/programs/business/banners/home-page/tebp.jpg" alt="" />
   </div>
   ```

   - `data-salt-banner` is the program folder name, a `/`, and the course code
     (or `student-lounge`).
   - The `<img src>` is the program banner, the one shown when there's no
     course banner.
   - For a UDC course, include the sub-account folder:
     `data-salt-banner="udc-programs/weld/<course-code>"` and
     `.../programs/udc-programs/weld/banners/home-page/<file>`.

## Rules

- **Everything here is public.** No student photos, names, or anything from a
  student record. Get permission for any photo of a staff member or
  instructor before adding it.
- **Every banner needs `alt` text** on the page. If the banner has words in
  it, the `alt` text says those words. If it's only decoration, use `alt=""`.
- **Words in a banner** need at least 4.5:1 contrast with what's behind them,
  the same as page text. Put important information (dates, links) in the page
  itself, not only in the image.
- **Changing a banner:** replace the file and keep the same name. SALT looks
  for the name, so a new name would not be found. Students may see the old
  image for up to about an hour while their browser or the app holds on to it.
- Only use images the college has the right to use.
