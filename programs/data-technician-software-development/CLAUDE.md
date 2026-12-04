# Data Technician / Software Development

> Claude: read this before changing anything in this folder. Whenever you
> learn something lasting about this program, save it in the section where it
> fits (team `CLAUDE.md`, "Saving what you learn about a program").

## Program basics

- **Program:** Data Technician / Software Development
- **Canvas sub-account:** [PLACEHOLDER: exact sub-account name]
- **Designer:** Stacie Gallagher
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

## Students and how the program works

Claude adds to this whenever a designer mentions something lasting about the
program, in any session, and during a profile session
(`docs/program-profiles.md`). Claude uses it to fit every page to these
students. Students are described in general only: never a student's name,
story, or record.

- **Where students learn:** [PLACEHOLDER: computer lab, classroom lecture,
  shop / lab / clinical floor, online at home, at a job site (apprenticeship), ...]
- **Format and pace:** [PLACEHOLDER: on-campus, hybrid, or online;
  self-paced and open-entry, or a cohort on a set schedule]
- **How they reach Canvas:** [PLACEHOLDER: mostly phone, mostly computer, or
  both; when in the day; any spotty Wi-Fi]
- **Time in Canvas vs. hands-on practice:** [PLACEHOLDER: e.g. 20% Canvas,
  80% in the shop practicing the trade]
- **Comfort with computers:** [PLACEHOLDER: new to computers, comfortable, or
  very tech-savvy]
- **Who the students are:** [PLACEHOLDER: in general, e.g. working adults,
  high school students, English learners, reading level]
- **What helps them succeed:** [PLACEHOLDER]
- **What trips them up:** [PLACEHOLDER]

## Page preferences

What instructors and students want on every page. Claude follows these
unless the designer says otherwise for one page.

- **Drop-downs, tabs, and flip cards (content that starts hidden):**
  [PLACEHOLDER: fine to use, use sparingly, or avoid and show everything]
- **Page length and layout:** [PLACEHOLDER: short pages, one long scrolling
  page, checklists, lots of pictures, ...]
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

- **SALT program class:** Two palettes: `salt-program-data-technology` for Data Technology courses (primary `#172554`) and `salt-program-software` for Software Development courses (primary `#033666`, orange accent `#E66912`, shown as `#B1510E` so text stays readable).

## Program code (paused)

Right now this program has **no CSS or JavaScript of its own**. Its pages use
only SALT's pre-approved components and examples (see the team `CLAUDE.md`,
"What designers build right now"). An idea that needs new code is tried in the
designer's sandbox (`sandboxes/<name>/`) and shown to the team first.
When the team is ready, Trae or Wes turn program code on with
`node tools/enable-program-code.js <folder>` (see
`docs/canvas-sub-account-setup.md`).

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Instructors want the calendar link at the top of the home page. (Stacie)
-->
