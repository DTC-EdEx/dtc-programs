# Machining Technology

> Claude: read this before changing anything in this folder. Whenever you
> learn something lasting about this program, save it in the section where it
> fits (team `CLAUDE.md`, "Saving what you learn about a program").

## Program basics

- **Program:** Machining Technology
- **Canvas sub-account:** CNC Machining (sometimes called Machining)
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
- **Text size:** at least 14 point everywhere it applies today, including SALT
  pages. The program wants to keep this. (Trae, 2026-12-23)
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

- **SALT program class:** `salt-program-temt` (older name `salt-program-machining` still works) (primary `#C44D00`)

## Program code (existing code moved here)

Turned on 2026-12-08, paused 2026-12-11 (HTML-only phase, Wes's decision).
This program's sub-account loads `program.css` and `program.js` from this
folder, after SALT. On 2026-12-23 the code already running in the sub-account
was moved here so existing pages keep working. The one change since: the rule
that hid the Canvas Inbox is gone. Only Trae or Wes
change it. New pages use SALT components only. See "Program code (paused)" in
the team `CLAUDE.md`. Home page design stays in SALT (Heather), and Student
Lounge code stays in `student-lounges/` (Wes).

- The DTC Canvas Theme here is a copy of the one in
  `programs/udc-programs/temt/` (v45). A fix to one may be needed in the other.
- The rest of the old Canvas files (DesignPLUS, ReadSpeaker, Davis Tools,
  module colors, navigation buttons) was a copy of what the root account
  already loads, so it was not moved.
- **Known conflict:** the 14-point minimum text size also enlarges small text
  inside SALT components, so SALT pages here run longer than in other programs.

`canvas-upload/` holds two loader files for the Canvas theme's **CSS file** and
**JavaScript file** slots only. This code is written for a browser, so leave
the Mobile app slots as they are. Don't change the loader files.

### Activities

List each one: what it does, which pages use it, the date it merged, and
who approved it.

- **The DTC Canvas Theme v45** (`dtcsg-` and `ii-` classes): page layout, page
  navigator, drop-downs, flip cards, image zoom, and the micrometer and caliper
  practice tools. Existing code, moved 2026-12-23.
- **14-point minimum text size:** enlarges smaller text in paragraphs, lists,
  and table cells on every Canvas page. Existing code, moved 2026-12-23.

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Instructors want the calendar link at the top of the home page. (Stacie)
-->

- 2026-12-23: Main campus Machining students keep the Canvas Inbox. The rule that
  hid it came with the UDC - TEMT theme, so it was removed here. When copying a
  theme fix from UDC - TEMT, leave its Inbox rules behind. (Trae)
- 2026-12-23: The existing CSS and JavaScript moved here so the sub-account can
  use the loader files. (Trae)
- 2026-12-08 — Program CSS and JavaScript turned on (tools/enable-program-code.js).
