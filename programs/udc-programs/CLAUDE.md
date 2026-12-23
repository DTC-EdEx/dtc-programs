# UDC (parent sub-account)

> Claude: read this before changing anything in this folder. Whenever you
> learn something lasting about this program, save it in the section where it
> fits (team `CLAUDE.md`, "Saving what you learn about a program").

## Program basics

- **Program:** UDC (parent sub-account)
- **Canvas sub-account:** [PLACEHOLDER: exact sub-account name]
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

- **SALT program class:** Each UDC folder uses the class of its matching main-campus program, so UDC pages look the same as the main campus. See "SALT program class" in each folder's `CLAUDE.md`.

## Program code (paused)

Turned on 2026-12-08, paused 2026-12-11 (HTML-only phase, Wes's decision).
This program's sub-account loads `program.css` and `program.js` from this
folder, after SALT. For now they stay empty and only Trae or Wes change
them; pages use SALT components only. See "Program code (paused)" in the
team `CLAUDE.md`. Home page design stays in SALT (Heather), and Student
Lounge code stays in `student-lounges/` (Wes).

`canvas-upload/` holds the two loader files for the Canvas sub-account
theme. Don't change them.

### Activities

List each one: what it does, which pages use it, the date it merged, and
who approved it.

- (none yet)

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Instructors want the calendar link at the top of the home page. (Stacie)
-->

- 2026-12-23: UDC students must not be able to message each other. Along
  with the Canvas permissions, every UDC `program.css` hides the Inbox
  link (a deliberate exception to "never restyle Canvas's own menus"). A new
  UDC program folder needs the same rule. (Trae)
- 2026-12-08 — Program CSS and JavaScript turned on (tools/enable-program-code.js).

- 2026-12-04 — UDC programs have no Student Lounges. Their orientation
  instructions happen in person, not in Canvas. (Trae)
