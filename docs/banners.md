# Banner images

Course home page and Student Lounge banners are saved here, and SALT picks the
right one by itself. It works like a sticky note on a poster: the **program
banner** is the poster every course shows, and a **course banner**, if one
exists, goes on top.

## Where banners go and what to name them

The "program name" is the short name in the program's SALT class, listed in
the program's `CLAUDE.md` under "Colors": `salt-program-welding` → `welding`.

| Banner | Folder | File name | Example |
| --- | --- | --- | --- |
| **Program banner** (every course in the program) | `programs/<program folder>/banners/` | the program name | `programs/welding-technology/banners/welding.png` |
| **Course banner** (one course only) | `programs/<program folder>/banners/` | the course code, lowercase, with a hyphen | `programs/welding-technology/banners/tewg-1200.png` |
| **Student Lounge banner** | `student-lounges/banners/` | the program name | `student-lounges/banners/welding.png` |

How SALT chooses:

- **Course home page** (for example TEWG 1200): `tewg-1200.png` if it exists,
  otherwise the program banner `welding.png`.
- **Student Lounge:** `student-lounges/banners/welding.png` if it exists,
  otherwise the program banner `welding.png`.
- If neither exists, the page keeps the image already in its HTML.

So upload a course banner only for a course that should look different.

**UDC programs** use their own folder, for example
`programs/udc-programs/weld/banners/welding.png`. UDC has no Student Lounges.

## Naming rules

- Lowercase letters, numbers, and hyphens only. No spaces.
  `tewg-1200.png`, not `TEWG 1200.png` or `tewg1200.png`.
- `.png` or `.jpg`. If both exist with the same name, the `.jpg` wins.
- **Changing a banner:** replace the file and keep the same name. SALT looks
  for the name, so a new name would not be found. Students may see the old
  image for up to about an hour while their browser or the app holds on to it.

## Who can add banners

- **A program's designer:** banners in their own programs.
- **Heather:** any program's banners.
- **Keith:** `student-lounges/banners/`.

## Adding a banner

1. **Keep it small.** About 1200 px wide, under 500 KB if you can. GitHub
   refuses any file over 100 MB.
2. **Put it in the right folder** with the right name, and open a pull
   request.
3. **After it merges, wait about 10 minutes.** Pages already set up pick it up
   without any change in Canvas.

## In the page's HTML

The banner on a home page or Student Lounge (from the SALT examples):

```html
<!-- course home page: program folder / course code -->
<div class="salt-home-banner" data-salt-banner="welding-technology/tewg-1200">
    <img src="https://dtc-edex.github.io/dtc-programs/programs/welding-technology/banners/welding.png" alt="" />
</div>

<!-- Student Lounge: program folder / student-lounge -->
<div class="salt-home-banner" data-salt-banner="welding-technology/student-lounge">
    <img src="https://dtc-edex.github.io/dtc-programs/programs/welding-technology/banners/welding.png" alt="" />
</div>
```

The page wrapper's `salt-program-` class (for example
`<div class="salt-home salt-program-welding">`) tells SALT the program name.

## Why here instead of OneDrive

OneDrive public links expire after 30 days. This repository is public and
GitHub Pages serves it to Canvas, so a banner saved here keeps working until
someone deletes it.

## Rules

- **Everything here is public.** No student photos, names, or anything from a
  student record. Get permission for any photo of a staff member or
  instructor before adding it.
- **Every banner needs `alt` text** on the page. If the banner has words in
  it, the `alt` text says those words. If it's only decoration, use `alt=""`.
- **Words in a banner** need at least 4.5:1 contrast with what's behind them,
  the same as page text. Put important information (dates, links) in the page
  itself, not only in the image.
- Only use images the college has the right to use.
