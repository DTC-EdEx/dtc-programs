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

- `examples/` is Keith's current Student Lounge design: the lounge home page
  and its supporting pages, in HTML. **This is the design every program's
  Student Lounge is built from.** It started as a copy of SALT's
  `examples/student-lounge/`.
- `banners/` holds Student Lounge banners, named after the program
  (`welding.png`). A program without one uses its program banner.

## Rules for the Student Lounge design

1. **HTML only, for now.** The Student Lounges sub-account loads only SALT,
   like every other sub-account. The design uses SALT's components and
   classes, copied exactly from the SALT showcase. No `<script>`, `<style>`,
   `<link>`, or `style="..."`.
2. **Accessible and mobile-ready before merging.** Headings start at `<h2>`,
   meaningful `alt` text, link text that says where it goes, never color
   alone, and checked on a phone and in the Canvas app. Jodie Ward can help.
3. **Public repository.** No student information.
4. If the design needs something SALT doesn't have, Keith sends Trae a
   request (see "Asking for a SALT change" in the team `CLAUDE.md`).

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
- 2026-12-01 — Contact cards show office hours under the name. (Keith)
-->

- 2026-12-04 — UDC programs have no Student Lounges; their orientation
  instructions are in person, not in Canvas. (Trae)
- 2026-12-07 — For about the next 6 months, the Student Lounges are HTML
  only, like every program: no Student Lounge CSS or JavaScript. Keith still
  owns the lounge design (`examples/`) and merges it himself. (Trae)
- 2026-12-04 — Keith owns the Student Lounge design and merges it without
  other approval, as long as it's accessible and mobile-ready. (Trae)
