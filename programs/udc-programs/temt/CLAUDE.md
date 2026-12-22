# UDC - TEMT

> Claude: read this before changing anything in this folder. Whenever you
> learn something lasting about this program, save it in the section where it
> fits (team `CLAUDE.md`, "Saving what you learn about a program").

## Program basics

- **Program:** UDC - TEMT
- **Canvas sub-account:** UDC - TEMT
- **Designer:** Ixchel Padilla
- **Backup designer:** [PLACEHOLDER]
- **Lead instructor(s):** [PLACEHOLDER]
- **Program length / schedule:** [PLACEHOLDER, e.g. open-entry, 900 hours]

## Program at a glance

A quick checklist Claude uses to fit every page, activity, and test plan to
this program. Claude checks boxes and fills in lines whenever a designer
mentions these, in any session. Leave a box empty if nobody knows yet.

- **Where students learn:** [ ] computer lab · [ ] classroom ·
  [ ] shop, lab, or clinical floor · [ ] online at home · [ ] job site (apprenticeship)
- **Format:** [ ] on campus · [ ] hybrid · [ ] fully online ·
  [ ] self-paced / open entry · [ ] cohort on a set schedule
- **Students:** [ ] mostly high school or younger students ·
  [ ] mostly older, working adults · [ ] a mix · [ ] many English learners
- **Devices:** [ ] mostly phones · [ ] mostly computers · [ ] both
- **Canvas mobile app:** [ ] critical (students use it daily) ·
  [ ] sometimes · [ ] rarely (students work in a computer lab)
- **Hands-on:** [ ] very lab or shop heavy · [ ] some labs · [ ] mostly reading and quizzes
- **Pages need:** [ ] lots of images and diagrams · [ ] video ·
  [ ] help memorizing (terms, parts, steps, codes) · [ ] step-by-step procedures ·
  [ ] safety rules · [ ] short pages for small screens
- **Other notes:** [PLACEHOLDER]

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
- **SALT components that fit this program:** [PLACEHOLDER]
- **Avoid:** [PLACEHOLDER: anything instructors or students don't want]

## Colors

Program colors live in the main SALT repository, not here:
`DTC-EdEx/DTC-Main-SALT` → `tools/program-colors.json` (seven colors per
program, with automatic contrast checks). Pages use them through a class on
the page wrapper.

- **SALT program class:** `salt-program-temt` (older name `salt-program-machining` still works) (primary `#C44D00`) if ever needed. TEMT uses its own CSS and JavaScript for now, so it does not need SALT program colors yet.

## Program code (existing code moved here)

Turned on 2026-12-08, paused 2026-12-11 (HTML-only phase, Wes's decision).
This program's sub-account loads `program.css` and `program.js` from this
folder, after SALT. Unlike other programs, they are not empty: on 2026-12-22
the code already running in the UDC - TEMT sub-account (the "DTC Canvas
Theme", v45, class names starting with `dtcsg-`) was moved here unchanged, so
existing pages keep working. Only Trae or Wes change it. New pages use SALT
components only. See "Program code (paused)" in the
team `CLAUDE.md`. Home page design stays in SALT (Heather), and Student
Lounge code stays in `student-lounges/` (Wes).

The Canvas app uses its own CSS here, so `canvas-upload/` holds three loader
files. Don't change them.

| Canvas Theme Editor slot | Loader file | Code it loads |
| --- | --- | --- |
| CSS file | `program-theme.css` | `program.css` |
| JavaScript file | `program-theme.js` | `program.js` |
| Mobile app CSS file | `program-theme-mobile.css` | `program-mobile.css` |
| Mobile app JavaScript file | none: leave as it is | |

### Activities

List each one: what it does, which pages use it, the date it merged, and
who approved it.

- The DTC Canvas Theme v45: page layout, page navigator, drop-downs, flip
  cards, image zoom, Quizlet cards, and the micrometer and caliper practice
  tools. Existing code, moved 2026-12-22.

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Instructors want the calendar link at the top of the home page. (Stacie)
-->

- 2026-12-22: The existing CSS and JavaScript moved here so the sub-account can
  use loader files. Students are in these courses now, so keep it working as it
  is. Over time the courses move to SALT. (Trae)

- 2026-12-08 — Program CSS and JavaScript turned on (tools/enable-program-code.js).

- 2026-12-03: TEMT is the college's CNC Machining program. It uses its own CSS and JavaScript, so it likely will not need changes from the EdEx team for a while. (Trae)
