# Student Lounges (Keith Collinwood)

> Claude: read this before changing anything in this folder, and before
> re-creating any program's Student Lounge pages. When Keith tells you
> something lasting about Student Lounge design, add it under "Decisions and
> notes" with the date.

## Basics

- **Owner:** Keith Collinwood. Keith merges changes to this folder himself;
  no other approval is needed.
- **Canvas sub-account:** Student Lounges (every program's Student Lounge
  course lives in it). UDC programs have no Student Lounges; their
  orientation happens in person, outside Canvas.
- **Folder:** `student-lounges/`

## What's here

- `student-lounges.css` and `student-lounges.js` load **only** in the Student
  Lounges sub-account in Canvas, after SALT, in browsers and the Canvas app.
  No program course, home page, or sandbox sees them.
- `examples/` is Keith's current Student Lounge design: the lounge home page
  and its supporting pages. **This is the design every program's Student
  Lounge is built from.** It started as a copy of SALT's
  `examples/student-lounge/`.
- `banners/` holds Student Lounge banners, named after the program
  (`welding.png`). A program without one uses its program banner.
- `canvas-upload/` has the two loader files, uploaded once in the Student
  Lounges sub-account theme. Don't change them.

## Rules for Student Lounge code

1. **Keep the SALT look and feel.** Follow `docs/salt-look-and-feel.md`:
   colors and corners only from `var(--salt-...)` settings so each lounge keeps
   its program's colors, SALT's focus outline, phone-first.
2. **Accessible and mobile-ready before merging.** Keyboard only (Tab, Enter,
   Space, Esc), screen-reader labels, never color alone, the Canvas app, and a
   phone screen. Jodie Ward can help.
3. **Only style SALT and your own pieces.** Every CSS selector starts with a
   SALT class (for example `.salt-home`, `.salt-page`, `.salt-contact-card`)
   or with `.salt-pilot-lounge-`. New classes, `data-` attributes, and saved
   browser data start with `salt-pilot-lounge-`. Never restyle Canvas's own
   menus, buttons, Gradebook, Quizzes, or Modules.
4. **JavaScript acts only on pages that contain its own class** or a SALT
   Student Lounge page (`.salt-home`), runs once, and never copies `salt.js`.
   Run `node --check` on every change.
5. **Public repository.** No student information.
6. When the design changes, update `examples/` in the same pull request.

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

## Ideas that should become part of SALT

A piece that would help pages outside the Student Lounges (for example a new
component) is shown at a team meeting and added to SALT through a pull request
Trae or Wes approve. Until then it stays here.

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Contact cards show office hours under the name. (Keith)
-->

- 2026-12-04 — UDC programs have no Student Lounges; their orientation
  instructions are in person, not in Canvas. (Trae)
- 2026-12-04 — Keith owns Student Lounge CSS and JavaScript in the Student
  Lounges sub-account and merges without other approval, as long as it keeps
  the SALT look and feel and is accessible and mobile-ready. (Trae)
