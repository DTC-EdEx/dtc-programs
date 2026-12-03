# UDC - TEMT

> Claude: read this before changing anything in this folder. When the designer
> tells you something lasting about this program, add it under
> "Decisions and notes" with the date.

## Program basics

- **Program:** UDC - TEMT
- **Canvas sub-account:** [PLACEHOLDER: exact sub-account name]
- **Designer:** Ixchel Padilla
- **Backup designer:** [PLACEHOLDER]
- **Lead instructor(s):** [PLACEHOLDER]
- **Program length / schedule:** [PLACEHOLDER, e.g. open-entry, 900 hours]

## How this program uses Canvas

Check the one that fits best, then describe it in your own words below.

- [ ] Fully in Canvas: most learning happens on a computer in Canvas
- [ ] Hybrid: Canvas content plus in-person labs or shop time
- [ ] Mostly paper or hands-on: Canvas only for a few quizzes or grades
- [ ] Publisher content: Canvas mainly links out (Cengage, etc.)
- [ ] Calendar or announcements only

**In our own words:** [PLACEHOLDER: what a student actually does in Canvas
in a typical week, and what happens outside Canvas]

**Outside tools:** [PLACEHOLDER: publisher platforms, simulators, apps]

## Students

- **Where and how they use Canvas:** [PLACEHOLDER: shop floor on a phone,
  computer lab, at home, ...]
- **Things that trip them up:** [PLACEHOLDER]

## Pages

- **Home page needs:** [PLACEHOLDER: what students must find in the first
  10 seconds]
- **Student Lounge needs:** [PLACEHOLDER: what this program's Student Lounge
  (orientation course) must cover: safety rules, uniforms, tools, hours,
  certifications, ...]
- **SALT components that fit this program:** [PLACEHOLDER]
- **Avoid:** [PLACEHOLDER: anything instructors or students don't want]

## Colors

Program colors live in the main SALT repository, not here:
`DTC-EdEx/DTC-Main-SALT` → `tools/program-colors.json` (seven colors per
program, with automatic contrast checks). Pages use them through a class on
the page wrapper.

- **SALT program class:** `salt-program-machining` (primary `#C44D00`) if ever needed. TEMT uses its own CSS and JavaScript for now, so it does not need SALT program colors yet.

## Pilot activities

Custom activities built only for this program live in `program.js` and
`program.css`, with class names starting `salt-pilot-`. List each one here:
what it does, which pages use it, and whether it has passed the mobile and
accessibility review for moving into main SALT.

- (none yet)

> This sub-account sits under the **UDC** sub-account, so Canvas also
> loads `programs/udc-programs/program.css` and `program.js` here.
> Read `programs/udc-programs/CLAUDE.md` for facility rules first.

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Instructors want the calendar link at the top of the home page. (Stacie)
-->

- 2026-12-03: TEMT is the college's CNC Machining program. It uses its own CSS and JavaScript, so it likely will not need changes from the EdEx team for a while. (Trae)
