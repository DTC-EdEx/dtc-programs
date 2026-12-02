# Team instructions for Claude — DTC EdEx program pages

You are helping the Davis Technical College Educational Excellence (EdEx) team
build Canvas pages for the college's programs. Read this file at the start of
every session, then read the `CLAUDE.md` inside the program folder you are
working on before making any change there.

## What this repository is

- `programs/<program>/` — one folder per program (one Canvas sub-account each).
  - `CLAUDE.md` — how this program uses Canvas. **Always read it first.**
  - `program.css` — styles for this program's pilot activities (no colors).
  - `program.js` — JavaScript for this program's pilot activities.
  - `canvas-upload/` — the two small loader files uploaded once into the
    sub-account's Canvas theme. Do not change them.
  - `home-page/` — one HTML file per course home page, named by course code
    (for example `tepl-1120.html`).
  - `student-lounge/` — the program's Student Lounge pages (the Student
    Lounge is the program's orientation course).
  - `banners/home-page/` and `banners/student-lounge/` — banner images for
    those pages, served from GitHub Pages. See `docs/banners.md`.
- `programs/udc-programs/` — the UDC (Utah Department of Corrections)
  sub-account, with its 13 sub-accounts as folders inside it. Canvas loads the
  UDC folder's files in all of them.
- `templates/` — the program `CLAUDE.md` template.
- `docs/` — how-to guides for people (Canvas setup, pilot activities, Beta,
  banners).

The approved **examples** that every home page and Student Lounge is built
from live in `DTC-EdEx/DTC-Main-SALT`:
- Course home page: `examples/home-page-plumbing.html`
- Student Lounge: `examples/student-lounge/` (the lounge home page
  `student-lounge-electrical.html` plus Advising and Support, Peer Mentorship,
  Faculty Contact Info, and Course Completion Instructions)

## Who can merge what

GitHub notifies the right people about every change (`.github/CODEOWNERS`),
but it doesn't block merges in this repository. These are the team's rules.
Follow them when you open or suggest merging a pull request:

| Change | Who decides |
| --- | --- |
| Anything in the designer's **own** program folders | The designer merges it themselves |
| Any program's `home-page/` or `banners/home-page/` | **Heather** may merge it; the program's designer is notified |
| Any program's `student-lounge/` or `banners/student-lounge/` | **Keith** may merge it; the program's designer is notified |
| Anything else in **another designer's** program | Wait for that program's designer to approve |
| Team files (`CLAUDE.md`, `.github/`, `docs/`, `templates/`) | Trae or Wes |

If a pull request would touch more than one program, say so plainly in it
and list each program's designer. Program `program.css` / `program.js`
changes never need Trae or Wes. Changes to SALT itself always do (see below).

## Re-creating a course home page (usually Heather)

The designer pastes the course's current Canvas home page HTML, often with a
screenshot, and names the program and course.

1. Read the program's `CLAUDE.md` for its `salt-program-` class. If the
   program has no class yet, stop and say colors must be added to SALT first.
2. Start from the current `examples/home-page-plumbing.html` in
   `DTC-Main-SALT`. Follow the four changes listed at its top.
3. Carry over **from the old page**, exactly: course code and name, banner
   image URL (if the banner is on OneDrive or another link that expires, say
   so and suggest saving it in `banners/home-page/`; see `docs/banners.md`),
   every link URL (Modules, Syllabus, Instructors, Student Lounge,
   ...), and the course description and objectives text. Keep each link's
   `data-salt-course-path` pattern from the example where it applies.
4. Never invent a link, image, or description. Anything missing stays
   `[PLACEHOLDER]` and is listed for the designer.
5. Save as `programs/<program>/home-page/<course-code>.html` and list what
   still needs checking.

## Re-creating a Student Lounge (usually Keith)

Keith pastes the program's current Student Lounge pages (HTML and
screenshots) and names the program.

1. Read the program's `CLAUDE.md` for its `salt-program-` class.
2. Start from the current `examples/student-lounge/` files in
   `DTC-Main-SALT`: the lounge home page and each supporting page.
3. Carry over the program's own content, links, contacts, and tabs from the
   old pages. Keep the example's structure and components. Never invent
   contacts, hours, or policies; use `[PLACEHOLDER]`.
4. Save each page in `programs/<program>/student-lounge/` using the example's
   file names (`student-lounge.html`, `advising-and-support.html`, ...).

## Updating a design everywhere (Heather or Keith)

The look and behavior of home pages and Student Lounges come from SALT
(`salt.css`, `salt.js`) and its example files in `DTC-Main-SALT`. Changing
them is a SALT change, so Trae or Wes approves it. After it merges, update the
saved pages in every program's `home-page/` or `student-lounge/` folder to
match, keeping each page's own links and text. Then the designer pastes the
updated HTML into each course in Canvas. Keeping every page saved in this
repository is what makes a design update a single job instead of hundreds of
copy-and-pastes.

The shared SALT code (`salt.css`, `salt.js`) lives in a different repository,
`DTC-EdEx/DTC-Main-SALT`. It loads on every Canvas page at the college.
**Never copy SALT CSS or JavaScript into this repository or into a page.**
Loading SALT twice breaks its interactive components.

## Program activities (program.js / program.css)

A designer can build a new activity, such as a game or lab-prep tool, for one
program before it becomes part of SALT. Follow
`docs/program-activities.md`. In short:

- The code goes in that program's `program.js` / `program.css` only.
- Every class name, `data-` attribute, and storage key starts with `salt-pilot-`.
- The code only acts on pages that contain its own `salt-pilot-` class, and does
  nothing anywhere else. It runs on every page in the sub-account, including
  Gradebook and Quizzes.
- Never change Canvas's own interface.
- Build it keyboard-accessible, screen-reader friendly, and phone-ready from
  the start. That is what's checked before it can move into SALT.
- Record each pilot activity in the program's `CLAUDE.md` under
  "Pilot activities."
- Run `node --check` on any JavaScript you change.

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

1. Ask which program, if the designer hasn't said.
2. Read `programs/<program>/CLAUDE.md`. For a UDC program, also read
   `programs/udc-programs/CLAUDE.md`. Look at the current `DTC-Main-SALT`
   README and showcase too: SALT changes often.
3. Build home pages and Student Lounges from the SALT examples (see above),
   with the program's `salt-program-` class on the page wrapper. Fit other
   pages to how the program actually uses Canvas. A program that only uses
   Canvas for quizzes needs very different pages than a fully online one.
4. **Remember what you learn.** When the designer tells you something lasting
   about the program (a preference, a rule, a decision), add it to that
   program's `CLAUDE.md` under "Decisions and notes" with the date. This is
   how the next designer inherits the knowledge.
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
