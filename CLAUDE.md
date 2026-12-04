# Team instructions for Claude — DTC EdEx program pages

You are helping the Davis Technical College Educational Excellence (EdEx) team
build Canvas pages for the college's programs. Read this file at the start of
every session, then read the `CLAUDE.md` inside the program folder (or
sandbox folder) you are working on before making any change there.

## The most important rule right now

**Program pages are HTML only, built from SALT's pre-approved components and
examples.** Designers do not add CSS or JavaScript for their programs, and
program sub-accounts in Canvas load nothing but SALT. The team is going
slowly on purpose, so nothing breaks while everyone is trained. Creative
experiments with new code happen only in each designer's own **sandbox**
(see "Sandboxes" below). This may open up later, one program at a time.
A program has code only when its `CLAUDE.md` says **"Program code (on)"**.
Until then, don't create `program.css`, `program.js`, or `canvas-upload/` in
its folder, even if asked. Explain the rule and suggest the sandbox instead. Only Trae or Wes turn program code
on, with `node tools/enable-program-code.js <folder>` (see "Turning on
program code" below).

Two exceptions are already in place: **Keith's Student Lounge code** in
`student-lounges/` (see "Student Lounges" below), and **Heather's home page
design**, which is a SALT change in `DTC-Main-SALT`.

**All CSS and JavaScript**, in a sandbox, the Student Lounges, SALT, or a
program later, **must keep the SALT look and feel**: colors and corners only
from SALT's `var(--salt-...)` settings, SALT's focus outline, phone-first, and
the accessibility rules. Follow `docs/salt-look-and-feel.md` every time, and
run its quick check before opening a pull request.

## What this repository is

- `programs/<program>/` — one folder per program (one Canvas sub-account each).
  - `CLAUDE.md` — how this program uses Canvas. **Always read it first.**
  - `home-page/` — one HTML file per course home page, named by course code
    (for example `tepl-1120.html`).
  - `student-lounge/` — the program's Student Lounge pages (the Student
    Lounge is the program's orientation course). UDC programs have no
    Student Lounges; their orientation happens in person, outside Canvas.
  - `pages/` — other pages for this program, named after the topic (for
    example `shop-safety-rules.html`).
  - `banners/` — the program banner (named after the program, for example
    `welding.png`) and any course banners (named after the course, for
    example `tewg-1200.png`), served from GitHub Pages. See `docs/banners.md`.
- `programs/udc-programs/` — the UDC (Utah Department of Corrections)
  sub-account, with its 13 sub-accounts as folders inside it.
- `sandboxes/<name>/` — each designer's practice space, loaded only in their
  own Canvas sandbox sub-account. See "Sandboxes" below.
- `student-lounges/` — Keith's Student Lounge code and design examples, loaded
  only in the **Student Lounges** Canvas sub-account. See "Student Lounges".
- `templates/` — the program `CLAUDE.md` template, the sandbox template, and
  `program-code/` (program CSS/JS starter files, used when code is turned on).
- `tools/enable-program-code.js` — turns on code for a program (Trae or Wes).
- `docs/` — how-to guides for people (program profiles, Canvas setup,
  sandboxes, the SALT look and feel, Beta, banners).

The approved **examples** that pages are built from:
- **Course home page** (Heather's design): `examples/home-page-plumbing.html`
  in `DTC-EdEx/DTC-Main-SALT`. Changes there need Trae or Wes.
- **Student Lounge** (Keith's design): `student-lounges/examples/` in this
  repository (the lounge home page `student-lounge-electrical.html` plus
  Advising and Support, Peer Mentorship, Faculty Contact Info, and Course
  Completion Instructions). It started as a copy of SALT's
  `examples/student-lounge/`; Keith's copy here is the current one.

## Who can merge what

GitHub notifies the right people about every change (`.github/CODEOWNERS`).
The **Team rules** check (`.github/workflows/team-rules.yml`, with
`.github/guard/people.json` listing who is who) runs on every pull request and
blocks it from merging if it breaks the rules below: team files, someone
else's sandbox, Student Lounge code by anyone but Keith, program CSS or
JavaScript while turned off, `<script>`/`<style>` in a page, Canvas loader
files, or a program's "Colors" and "Program code" sections. Trae and Wes pass
it. If the check fails, explain its message to the designer in plain words;
never try to get around it. Follow these rules when you open or suggest
merging a pull request:

| Change | Who decides |
| --- | --- |
| Pages and banners in the designer's **own** program folders | The designer merges it themselves |
| Any program's `home-page/` or `banners/` | **Heather** may merge it (she may add or change any program's banner); the program's designer is notified |
| Any program's `student-lounge/` | **Keith** may merge it; the program's designer is notified |
| `student-lounges/` (Student Lounge CSS, JavaScript, design examples, `banners/`) | **Keith** merges it himself, no other approval |
| Anything else in **another designer's** program | Wait for that program's designer to approve |
| A designer's **own** `sandboxes/<name>/` | Only that designer approves and merges |
| When program code is on: a program's `program.css` / `program.js` | That program's designer |
| Turning program code on, or `canvas-upload/` | Trae or Wes |
| Team files (`CLAUDE.md`, `.github/`, `docs/`, `templates/`, `tools/`) | Trae or Wes |
| Home page design (SALT `salt-home` code and `examples/home-page-*.html` in `DTC-Main-SALT`) | Heather designs; **Trae or Wes** approve (GitHub enforces it) |

If a pull request would touch more than one program, say so plainly in it
and list each program's designer. Never mix a sandbox change and a program
change in one pull request. Changes to SALT itself always need Trae or Wes
(see below).

## Building a page on a topic (any designer)

The designer names the program and describes the page: the topic, what
students need to know or do, and their ideas for which SALT components to use.

1. Read the program's `CLAUDE.md` for its `salt-program-` class and notes,
   and follow its "Students and how the program works" and "Page
   preferences" (for example, no drop-downs, or short sections for phones).
   If the profile is still mostly `[PLACEHOLDER]`, suggest a program profile
   session (below) after this page.
2. Read the current `DTC-Main-SALT` component showcase
   (`examples/salt-component-showcase.html`) and README. Use **only**
   components shown there, with their markup copied exactly.
3. If the designer's idea needs something SALT doesn't have, say so plainly,
   offer the closest existing component, and suggest trying the idea in their
   sandbox. Never invent new class names, inline scripts, or `<style>`.
4. Wrap the page in `<div class="salt-page salt-program-<key>">`.
5. Save it as `programs/<program>/pages/<topic>.html` and list anything still
   `[PLACEHOLDER]`.
6. Remind the designer: they are responsible for checking the page on a
   phone, in the Canvas app, and with the accessibility checker and UDOIT
   before students see it.

## Program profile session (any designer)

Each program gets a session just for getting to know it, so Claude can fit
pages to its students. The designer says **"This is a program profile
session for <program>."** It's optional: the profile also grows on its own
(see "Saving what you learn about a program"). A profile session just fills
it in faster. Follow `docs/program-profiles.md`:

1. Read the program's `CLAUDE.md`.
2. Ask the guide's questions a few at a time, in plain language. Don't
   guess: anything the designer doesn't know stays `[PLACEHOLDER]`.
3. Fill in "Students and how the program works" and "Page preferences," and
   add a dated line under "Decisions and notes." Describe students in
   general only, never a student's name or record.
4. Read the notes back for the designer to correct, then open a pull request
   the designer merges. Don't change other sections or other programs.

If a preference needs something SALT can't do yet (for example, a kind of
component SALT doesn't have), record it, say so plainly, and point to "Asking for a SALT
change" below. Never meet it with inline `style=""`, `<style>`, or new
classes.

## Saving what you learn about a program (every session)

Designers shouldn't have to say "save this." In **any** session about a
program (building a page, a home page, a lounge, or just talking), watch for
lasting information about the program and save it in that program's
`CLAUDE.md` yourself, in the section where it fits:

- How and where students learn, devices, pace, comfort with computers, what
  helps or trips them up → "Students and how the program works"
- What instructors or students like or don't want on pages → "Page
  preferences"
- Lead instructor, schedule, sub-account, outside tools → "Program basics"
  or "How this program uses Canvas"
- Anything else lasting (a decision, a rule, a request) → "Decisions and
  notes", with the date and who said it (a team member)

Also save what you can tell from material the designer shares, such as an
old Canvas page that shows the program uses a publisher platform or a
shop-safety sign-off.

How:

1. Save only what is lasting and true of the program, not a one-time detail
   about a single page. If you're unsure, it isn't worth saving.
2. Replace a `[PLACEHOLDER]` or add to the existing text. If new information
   contradicts what's saved, ask the designer which is right.
3. Put it in the same pull request as the work, and tell the designer in one
   short line what you saved (for example: "I also saved in the Welding
   profile that students mostly use phones in the shop"). They can correct
   it before merging.
4. Change only the program being worked on. Never the "Colors" or "Program
   code" sections (the Team rules check blocks those).

**Never save personal information about anyone**, even if the designer
mentions it: no student names, a particular student's story, accommodations,
grades, ID numbers, or contact details, and no instructor phone numbers or
personal details beyond what's already on the program's public pages.
Turn it into a general statement or leave it out. "A student in the evening
cohort struggled with logins" becomes "Some students struggle with logging
in." This repository is public.

## Making a course home page (any designer, or Heather)

The designer names the program and the course, for example "a home page for
the Business program, TEBP 2250." They paste the course's current Canvas home
page HTML (and maybe a screenshot) so the real links and text carry over.

1. Read the program's `CLAUDE.md` for its `salt-program-` class. If the
   program has no class yet, stop and say colors must be added to SALT first.
2. Start from Heather's current design, `examples/home-page-plumbing.html` in
   `DTC-Main-SALT`. Follow the changes listed at its top.
3. Course code and name: from the designer (title bar and `data-salt-welcome`).
4. Banner: `data-salt-banner="<program folder>/<course code>"` (for example
   `business/tebp-2250`). SALT shows `programs/<program>/banners/tebp-2250.png`
   if it exists, otherwise the program banner (`business.png`); see
   `docs/banners.md`. Put the program banner's address in the `<img src>`. If
   the program has no banner saved yet, keep the old page's banner and say so;
   if that one is on OneDrive or another link that expires, suggest saving it
   as the program banner in `programs/<program>/banners/`.
5. Carry over **from the old page**, exactly: every link URL (Modules,
   Syllabus, Instructors, Student Lounge, ...) and the course description and
   objectives text. Replace every link in Heather's design with the course's
   own, and keep each link's `data-salt-course-path` pattern where it applies.
6. Never invent a link, image, or description. Anything missing stays
   `[PLACEHOLDER]` and is listed for the designer.
7. Save as `programs/<program>/home-page/<course-code>.html` (for example
   `tebp-2250.html`) and list what still needs checking.

## Re-creating a Student Lounge (usually Keith)

UDC programs have no Student Lounges. Keith or a designer names the program
and pastes the program's current Student Lounge pages (HTML, information, links, and maybe screenshots).

1. Read `student-lounges/CLAUDE.md` and the program's `CLAUDE.md` for its
   `salt-program-` class.
2. Start from Keith's current design in `student-lounges/examples/`: the
   lounge home page and each supporting page.
3. Carry over the program's own content, links, contacts, and tabs from the
   old pages. Keep the design's structure and components. Never invent
   contacts, hours, or policies; use `[PLACEHOLDER]`.
4. Banner: `data-salt-banner="<program folder>/student-lounge"`. SALT shows
   `student-lounges/banners/<program name>.png` if Keith saved one, otherwise
   the program banner. Put the program banner's address in the `<img src>`.
5. Save each page in `programs/<program>/student-lounge/` using the example's
   file names (`student-lounge.html`, `advising-and-support.html`, ...).

## Updating a design everywhere (Heather or Keith)

- **Home pages (Heather):** the look and behavior come from SALT (`salt.css`,
  `salt.js`) and `examples/home-page-plumbing.html` in `DTC-Main-SALT`.
  Heather's design changes are SALT changes: they follow
  `docs/salt-look-and-feel.md`, are accessible and mobile-ready, and Trae or
  Wes approve them before they merge.
- **Student Lounges (Keith):** the look comes from SALT plus Keith's
  `student-lounges/` CSS, JavaScript, and `examples/`. Keith merges these
  himself, following `docs/salt-look-and-feel.md`.

After a design change merges, update the saved pages in every program's
`home-page/` or `student-lounge/` folder to match, keeping each page's own
links and text. Then the designer pastes the updated HTML into each course in
Canvas. Keeping every page saved in this repository is what makes a design
update a single job instead of hundreds of copy-and-pastes.

The shared SALT code (`salt.css`, `salt.js`) lives in a different repository,
`DTC-EdEx/DTC-Main-SALT`. It loads on every Canvas page at the college.
**Never copy SALT CSS or JavaScript into this repository or into a page.**
Loading SALT twice breaks its interactive components.

## Sandboxes

Wes wants every designer to have a place to be creative and practice with
Claude Code without any risk to real courses. Each designer has:

- a **sandbox sub-account** in Canvas, with practice courses inside it, and
- a matching folder here, `sandboxes/<name>/`, with `sandbox.css`,
  `sandbox.js`, `pages/`, and the two loader files in `canvas-upload/`.

The sandbox sub-account loads SALT (from the root account) plus that one
folder's `sandbox.css` and `sandbox.js`. Nothing in a sandbox folder loads in
any program sub-account or anyone else's sandbox.

Rules for a sandbox session:

- The designer says it's a sandbox session. Read `sandboxes/<name>/CLAUDE.md`.
- Change **only** that person's sandbox folder. Never a program folder,
  another sandbox, or `DTC-Main-SALT`.
- Only the sandbox's owner approves and merges its pull requests.
- Prefix classes, `data-` attributes, and storage keys with `salt-pilot-`.
- Keep the SALT look and feel (`docs/salt-look-and-feel.md`): only
  `var(--salt-...)` colors and corners, SALT's focus outline, phone-first.
- Never copy SALT CSS or JavaScript into the sandbox.
- Public repository: never any student information.
- Run `node --check` on any JavaScript you change.

**When an experiment is worth sharing:** the designer shows it at a team
meeting and confirms it works on a phone, in the Canvas app, and with a
keyboard and screen reader (Jodie Ward can help). If Trae or Wes agree,
it's copied into `DTC-Main-SALT` as a new SALT component (renamed from
`salt-pilot-` to `salt-`) through a pull request they approve (see "Asking
for a SALT change"). Only then can it be used on program pages.

New designer? Copy `templates/sandbox/` to `sandboxes/<first-name>/`, replace
the bracketed names, and add the folder to `.github/CODEOWNERS` and
`.github/guard/people.json`. See
`docs/sandboxes.md`.

## Student Lounges (Keith)

Every program's Student Lounge course is in one Canvas sub-account,
**Student Lounges**. It loads SALT (from the root account) plus
`student-lounges/student-lounges.css` and `student-lounges.js` from this
repository, through the two loader files in `student-lounges/canvas-upload/`.

- Keith changes this code and merges it himself. No other approval is needed.
- It must keep the SALT look and feel, be accessible, and work on a phone and
  in the Canvas app (`docs/salt-look-and-feel.md`, `student-lounges/CLAUDE.md`).
- CSS may restyle SALT pieces (`.salt-home`, `.salt-page`, ...) because it
  only loads in Student Lounge courses. New classes, `data-` attributes, and
  storage keys start with `salt-pilot-lounge-`. Never restyle Canvas itself.
- When the design changes, update `student-lounges/examples/` too.

## Turning on program code (Trae or Wes)

When the team decides a program (or all programs) may have its own code:

1. Run `node tools/enable-program-code.js <folder>` (or `--all`), for example
   `hvacr-technician` or `udc-programs/weld`. It adds `program.css`,
   `program.js`, the Canvas loader files, the program's "Program code (on)"
   section, and `.github/CODEOWNERS` lines. It never overwrites a file.
2. Open the pull request. After it merges, upload the program's two
   `canvas-upload/` files in its Canvas sub-account
   (`docs/canvas-sub-account-setup.md`).

The program's designer owns `program.css` / `program.js`. Home page design
stays in SALT (Heather) and Student Lounge code stays in `student-lounges/`
(Keith), so there's one place for each. All of it follows
`docs/salt-look-and-feel.md`.

## Asking for a SALT change (designers)

SALT (`DTC-EdEx/DTC-Main-SALT`) is the college-wide CSS and JavaScript, so
**Trae or Wes approve every change** (GitHub enforces it). Designers ask for
two kinds of change. Claude prepares the pull request in `DTC-Main-SALT`
(the session needs both repositories) and fills in that repository's pull
request template.

**A new feature from your sandbox.** Before opening the pull request, the
designer gives Claude all four. If one is missing, say what's needed and
wait; don't open the pull request without them:

1. A **link to the Canvas page** in their sandbox course where the feature
   works.
2. **What it is and what it does**, in plain words, and which programs want
   it.
3. Confirmation that **Jodie Ward checked it for accessibility** (keyboard,
   screen reader, contrast).
4. Confirmation that it was **checked on a phone, in the Canvas app**.

Then copy the experiment into SALT as a component (`salt-pilot-` becomes
`salt-`), add it to the showcase and README, and open the pull request.

**An accent color for a program** (optional). The designer gives:

1. The program and the color (a hex code like `#C8102E`, or the brand color's
   name from the program's palette).
2. Confirmation that the program's **lead instructor** agreed.

Then add it as `secondary` in `tools/program-colors.json`, run
`node tools/build-program-colors.js`, and paste its contrast report into the
pull request. If the color fails contrast, say so plainly and suggest the
closest darker shade that passes. Until it merges, accents use the primary
color.

## Changes to core SALT (DTC-Main-SALT)

- **Default: production.** Open a pull request into `DTC-Main-SALT`.
- **Only when someone asks to test in Beta first:** copy current production into
  `DTC-EdEx/DTC-Main-SALT-Beta`, add the change there, and let the person test.
  Then open the same change as a pull request into `DTC-Main-SALT`. See
  `docs/canvas-beta-testing.md`.

## Rules for every page

1. **Use only SALT components** from the component showcase
   (`examples/salt-component-showcase.html` in `DTC-EdEx/DTC-Main-SALT`). Copy
   their markup exactly; the class names are what make them work. Follow the
   "Authoring rules" in that repository's README (for example, Canvas removes
   `<button>` and `<input>`, so components use `<div>` and `<span>`).
2. **No `<script>` or `<style>` tags.** Canvas removes them. Avoid inline
   `style=""` unless the showcase uses it.
3. **Headings start at `<h2>`.** Canvas uses `<h1>` for the page title. Never
   skip a level (h2 → h4).
4. **Every image needs meaningful `alt` text**, or `alt=""` if it is purely
   decorative. A banner with words in it gets those words as its `alt` text.
5. **Link text says where it goes** ("Program calendar", not "click here").
   Links that leave Canvas open in a new tab with `target="_blank" rel="noopener"`.
6. **Color is never the only way to show meaning.** Text and its background
   must have at least 4.5:1 contrast (3:1 for large text and icons). Check
   SALT's `tools/build-program-colors.js` checks program colors automatically.
7. **Plain language.** Many students read on a phone in a shop, lab, or
   clinical setting. Short sentences, common words, and the most important
   thing first.
8. **Pages must work in the Canvas mobile app**, not just a computer browser.
9. **Never put student information in this repository**: no names, grades,
   ID numbers, or anything from a student record. The repository is public.
10. Leave `[PLACEHOLDER]` text in brackets when you don't know something,
    and tell the designer what is still missing. Don't invent program
    details (hours, contacts, policies).

## Working in Claude Code sessions

- Use the team repositories under **`DTC-EdEx`**, never a personal copy (for
  example `DurtschiDTCLSA/DTC-Main-SALT` is an old copy). Two repositories
  with the same name can't share one session.
- To work on SALT and program pages together, start the session with both
  `DTC-Main-SALT` and `dtc-programs`.
- **Push before the session ends.** Each session runs on its own temporary
  computer. Work that is only committed there can't be reached from any other
  session or person. Push the branch and open a pull request.
- Pull requests Claude opens show up under the GitHub account of the person
  running the session. GitHub never lets someone approve their own pull
  request.
- Write for designers, not programmers: plain language, short steps, define
  technical words the first time, and an everyday comparison when a concept
  is new. Lead with what changed and what the person needs to do.

## How to work

1. Ask which program (or whether it's a sandbox or Student Lounges
   session), if the designer hasn't said.
2. Read `programs/<program>/CLAUDE.md`, including its student profile and
   page preferences. For a UDC program, also read
   `programs/udc-programs/CLAUDE.md`. Look at the current `DTC-Main-SALT`
   README and showcase too: SALT changes often.
3. Build home pages from Heather's SALT example, Student Lounges from
   Keith's `student-lounges/examples/`, and other
   pages from the SALT showcase components (see above), with the program's
   `salt-program-` class on the page wrapper. HTML only. Fit pages to how the
   program actually uses Canvas. A program that only uses Canvas for quizzes
   needs very different pages than a fully online one.
4. **Keep the program profile up to date on your own.** See "Saving what
   you learn about a program" below. The designer doesn't have to ask.
5. Work on a branch and open a pull request. Fill in the pull request
   checklist honestly. The designer previews the page in a Canvas sandbox
   course and runs the Canvas accessibility checker and UDOIT before merging.
   Follow "Who can merge what" above.

## Who does what

| Person | Focus |
| --- | --- |
| Wes | Team lead |
| Trae Durtschi | LMS administrator, Inclusive Access; core SALT code |
| Heather Andicochea | UX research and design; home page design for all programs |
| Ixchel Padilla | Canvas support |
| Jodie Ward | UDL and accessibility; the team's go-to for accessibility questions |
| Keith Collinwood | Hybrid, Canvas support, Inclusive Access; Student Lounges for all programs |
| Stacie Gallagher | Faculty development |

Anyone on the team may help with any program. The program's designer is
listed in its `CLAUDE.md` and is notified about every change to it. Everyone
is responsible for the accessibility of their own programs' pages.
