# Student Lounges (Wes)

> Claude: read this before changing anything in this folder, and before
> re-creating any program's Student Lounge pages. When Wes tells you
> something lasting about Student Lounge design, add it under "Decisions and
> notes" with the date.

## Basics

- **Owner:** Wes. Wes (or Trae) changes this folder and merges it himself.
- **Canvas sub-account:** Student Lounges (every program's Student Lounge
  course lives in it). UDC programs have no Student Lounges; their
  orientation happens in person, outside Canvas.
- **Folder:** `student-lounges/`
- **Program lounge pages:** Keith builds each program's pages in
  `programs/<program>/student-lounge/` from Wes's design, and saves and
  merges the HTML himself. He doesn't change this folder (the CSS,
  JavaScript, examples, or loaders); those stay Wes's.

## What's here

- `examples/` is Wes's current Student Lounge design: the lounge home page
  and its supporting pages, in HTML. **This is the design every program's
  Student Lounge is built from.**
- `student-lounges.css` and `student-lounges.js` load only in the Student
  Lounges sub-account, after SALT. `canvas-upload/` holds their two loader
  files (uploaded once; see `docs/canvas-sub-account-setup.md`).
- `banners/` holds Student Lounge banners, named after the program
  (`welding.png`). A program without one uses its program banner.

## Rules for the Student Lounge design

1. **Keep the SALT look and feel** (`docs/salt-look-and-feel.md`): SALT
   components first, colors only from `var(--salt-...)` so every lounge keeps
   its program's colors. Wes owns the design, so he decides how far to go.
2. **Accessible and mobile-ready.** Headings start at `<h2>`, meaningful
   `alt` text, link text that says where it goes, never color alone, keyboard
   only, and checked on a phone and in the Canvas app. Jodie Ward can review.
3. **Public repository.** No student information.
4. Never copy `salt.css` or `salt.js`; SALT already loads from the root
   account.

## Re-creating a program's Student Lounge

Keith (or a designer) names the program and pastes the current Student Lounge
pages' HTML, information, and links.

1. Read the program's `CLAUDE.md` for its `salt-program-` class.
2. Start from the pages in `student-lounges/examples/`.
3. Carry over the program's own content, links, contacts, and tabs exactly.
   Never invent contacts, hours, or policies; use `[PLACEHOLDER]`.
4. Banner: `data-salt-banner="<program folder>/student-lounge"`. SALT shows
   `student-lounges/banners/<program name>.png` (for example `welding.png`)
   if it exists, otherwise the program banner in
   `programs/<program>/banners/`. See `docs/banners.md`.
5. Save in `programs/<program>/student-lounge/` with the example's file names,
   and list anything still `[PLACEHOLDER]`.

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Contact cards show office hours under the name. (Wes)
-->

- 2026-12-08 — Wes now owns the Student Lounge design and code
  (`examples/`, `student-lounges.css`, `student-lounges.js`). The lounges keep
  the SALT look and feel. Keith keeps building each program's lounge pages
  from Wes's design. (Trae)
- 2026-12-04 — UDC programs have no Student Lounges; their orientation
  instructions are in person, not in Canvas. (Trae)
- 2026-12-07 — For about the next 6 months, the Student Lounges are HTML
  only, like every program: no Student Lounge CSS or JavaScript. Keith still
  owns the lounge design (`examples/`) and merges it himself. (Trae)
  *Replaced 2026-12-08.*
- 2026-12-04 — Keith owns the Student Lounge design and merges it without
  other approval, as long as it's accessible and mobile-ready. (Trae)
  *Replaced 2026-12-08.*
