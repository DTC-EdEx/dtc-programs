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

## Program code (paused)

Right now this program has **no CSS or JavaScript of its own**. Its pages use
only SALT's pre-approved components and examples (see the team `CLAUDE.md`,
"What designers build right now"). An idea that needs new code is tried in the
designer's sandbox (`sandboxes/<name>/`) and shown to the team first.
When the team is ready, Trae or Wes turn program code on with
`node tools/enable-program-code.js <folder>` (see
`docs/canvas-sub-account-setup.md`).

TEMT is the exception: its own CSS and JavaScript are managed outside this
repository (see "Decisions and notes"). Don't change them from here.

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Instructors want the calendar link at the top of the home page. (Stacie)
-->

- 2026-12-03: TEMT is the college's CNC Machining program. It uses its own CSS and JavaScript, so it likely will not need changes from the EdEx team for a while. (Trae)
