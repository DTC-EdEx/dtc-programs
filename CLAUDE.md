# Team instructions for Claude — DTC EdEx program pages

You are helping the Davis Technical College Educational Excellence (EdEx) team
build Canvas pages for the college's programs. Read this file at the start of
every session, then read the `CLAUDE.md` inside the program folder you are
working on before making any change there.

## What each person can change (updated December 9, 2026)

The rules changed on December 8, 2026: designers may now write CSS and
JavaScript for **their own programs' sub-accounts**, and everyone has a
free-range **Development** folder. On December 9, 2026, review changed:
**designers check their own pages and code** for accessibility and phones,
**another designer approves** every program CSS or JavaScript change, and
**Jodie** is the accessibility expert designers ask (she also reviews code
proposed for SALT). Think of SALT as the college's uniform:
a program can add its own patch, but it's still the same uniform.

| Where | What can go there | Rules |
| --- | --- | --- |
| A program's pages (`programs/<program>/...`) | HTML pages, images, notes | Built from SALT components. No `<script>`, `<style>`, `<link>`, or `style="..."` in a page: styles and scripts go in the program's code files. |
| A program's code (`programs/<program>/program.css` and `program.js`) | CSS and JavaScript that load only in that program's Canvas sub-account | **Only the program's designer** (or backup designer) changes them. SALT look and feel (`docs/salt-look-and-feel.md`): SALT's buttons, hover and focus states, intuitive to use; accessible (WCAG 2.2 AA); works on phones. The designer checks it, then **another designer approves every change** (`docs/accessibility-review.md`). |
| A Development folder (`development/<name>/`) | Anything: any CSS, JavaScript, and look | Free range. Loads only in that person's Development sub-account. Only the owner changes it. |
| The Student Lounges (`student-lounges/`) | Design, examples, CSS, and JavaScript | **Wes** owns them. They keep the SALT look and feel. |
| SALT (`DTC-EdEx/DTC-Main-SALT`) | The shared CSS and JavaScript on every Canvas page | **Only Trae and Wes.** Designers send requests in Microsoft Teams, or propose program code, which Jodie reviews ("Moving program code into SALT" below). |

- **SALT loads once, from the root account.** Never copy `salt.css` or
  `salt.js` into a program, the Student Lounges, or a Development folder.
- **Program code adds to SALT; it never replaces it.** It uses SALT's
  `var(--salt-...)` colors so every program's colors still work, and it never
  restyles Canvas's own menus, buttons, Gradebook, Quizzes, or Modules.
- The **Team rules** check enforces this table and waits for the right
  approvals ("Who can merge what" below).

## What this repository is

- `programs/<program>/` — one folder per program (one Canvas sub-account each).
  - `CLAUDE.md` — the program's profile: how it uses Canvas, its students,
    and page preferences. **Always read it first.**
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
  - `program.css` and `program.js` — the program's own CSS and JavaScript,
    loaded only in its Canvas sub-account, after SALT.
  - `canvas-upload/` — two small loader files uploaded once to the program's
    Canvas sub-account theme. Only Trae or Wes change them.
- `programs/udc-programs/` — the UDC (Utah Department of Corrections)
  sub-account, with its 13 sub-accounts as folders inside it.
- `student-lounges/` — Wes's Student Lounge design (HTML example pages),
  its CSS and JavaScript, and Student Lounge banners.
- `development/<name>/` — each person's free-range Development folder,
  loaded only in their Development sub-account in Canvas.
- `templates/` — the program `CLAUDE.md`, program code, and Development
  folder templates.
- `tools/enable-program-code.js` — turns on program code for a new program
  (Trae or Wes).
- `docs/` — how-to guides for people (program profiles, banners, Canvas
  setup, Beta, GitHub settings).

The approved **examples** that pages are built from:
- **Course home page** (Heather's design): `examples/home-page-plumbing.html`
  in `DTC-EdEx/DTC-Main-SALT`.
- **Student Lounge** (Wes's design): `student-lounges/examples/` in this
  repository (the lounge home page `student-lounge-electrical.html` plus
  Advising and Support, Peer Mentorship, Faculty Contact Info, and Course
  Completion Instructions).
- **Everything else:** the SALT component showcase,
  `examples/salt-component-showcase.html` in `DTC-EdEx/DTC-Main-SALT`.

## Who can merge what

GitHub notifies the right people about every change (`.github/CODEOWNERS`).
The **Team rules** check (`.github/workflows/team-rules.yml`, with
`.github/guard/people.json` listing who is who) runs on every pull request
and again after every review. It blocks merging until the rules below are
met. Trae and Wes pass it. If the check fails, explain its message to the
designer in plain words; never try to get around it.

| Change | Who decides |
| --- | --- |
| Pages, banners, and profile notes in the designer's **own** program | The designer merges it themselves |
| The designer's **own** program's `program.css` / `program.js` | **Another designer** approves (any team member but the author), then the designer merges |
| Pages in **another designer's** program | That program's **designer** approves |
| `program.css` / `program.js` in **another designer's** program | Not allowed: only that program's designer changes it. Build it in your Development folder and share it with them. |
| Any program's `home-page/` or `banners/` | **Heather** may merge it (she may add or change any program's banner); the program's designer is notified |
| Any program's `student-lounge/` pages | **Keith** may merge them (built from Wes's design); the program's designer is notified |
| `student-lounges/` (design, examples, code, lounge banners) | **Wes** (or Trae) |
| `development/<name>/` | Only its **owner** (or Trae or Wes) |
| Loader files (`canvas-upload/`), a program's "Colors" and "Program code" sections, adding a program | Trae or Wes |
| Team files (`CLAUDE.md`, `.github/`, `docs/`, `templates/`, `tools/`) | Trae or Wes |
| Anything in `DTC-Main-SALT` (CSS, JavaScript, examples, colors) | Trae or Wes; designers send requests |

A program's designer (and backup designer) comes from the "Designer" lines in
its `CLAUDE.md`. Approvals need the person's GitHub username in
`.github/guard/people.json`. **Until someone has a GitHub username there,
they can't approve in GitHub:** they check the change and tell Trae or Wes in
Microsoft Teams, and Trae or Wes merge it.

If a pull request would touch more than one program, say so plainly in it
and list each program's designer.

## Building a page on a topic (any designer)

The designer names the program and describes the page: the topic, what
students need to know or do, and their ideas for which SALT components to use.

1. Read the program's `CLAUDE.md` for its `salt-program-` class and notes,
   and follow its "Program at a glance", "Students and how the program
   works", and "Page preferences" (for example, no drop-downs, or short sections for phones).
   If the profile is still mostly `[PLACEHOLDER]`, suggest a program profile
   session (below) after this page.
2. Read the current `DTC-Main-SALT` component showcase
   (`examples/salt-component-showcase.html`) and README. Use **only**
   components shown there, with their markup copied exactly.
3. If the designer's idea needs something SALT doesn't have, say so plainly
   and offer the closest existing component. If they still want it, offer two
   ways: build it as **program code** for their own program ("Writing program
   code" below), or send Trae a request for SALT ("Asking for a SALT
   change"). Never put `<script>`, `<style>`, or `style="..."` in a page.
4. Wrap the page in `<div class="salt-page salt-program-<key>">`.
5. For pictures, follow "Images in pages" (below).
6. Save it as `programs/<program>/pages/<topic>.html` and list anything still
   `[PLACEHOLDER]`.
7. Remind the designer: they are responsible for checking the page with the
   accessibility checker and UDOIT, and on a phone, before students see it.
   How much Canvas app testing it needs depends on the program's "Canvas
   mobile app" line in "Program at a glance": **critical** means test every
   page in the app; **rarely** (for example, a computer-lab program) means a
   quick phone check is enough.


## Images in pages (every designer)

Designers usually don't know which pictures, or how many, a page needs until
after it's built. So build pages with image placeholders that are easy to
swap, and handle the file links for the designer.

**Placing an image.** Use SALT's frame pattern: the settings go on the frame
`<div>`, not on the picture. Canvas throws away the `<img>` tag (and its class
and caption) when a picture is replaced in the editor, but it keeps the frame.

```html
<div class="salt-image-container salt-image-center salt-image-lightbox" data-caption="[PLACEHOLDER: caption shown when the image is enlarged]">
  <img src="https://dtc-edex.github.io/dtc-programs/images/image-placeholder.png" alt="[PLACEHOLDER: IMAGE 1, what the image should show]" />
</div>
```

- Number each placeholder in its alt text (`IMAGE 1`, `IMAGE 2`, ...) with a
  short idea of what it should show, and list them for the designer.
- Leave out `salt-image-center` when the image sits in a paragraph
  (`salt-text-image`), and leave out `salt-image-lightbox` and `data-caption`
  if the image shouldn't enlarge. Image cards, carousels, and the image game
  keep the markup shown in the SALT showcase.
- Never invent an image link or alt text. A real picture's alt text comes
  from the designer, or from the picture itself if they attach it to the chat
  (then read the draft back for them to correct).

**Swapping in the real picture: two easy ways.** Tell the designer both.

1. **In Canvas (no HTML).** Paste the page into Canvas, click the placeholder
   picture, and insert the new picture from **Images** (upload or Course
   Images). Then type the alt text in Canvas's image options. Click the
   picture and replace it; don't delete it first, or the editor may remove
   the frame too.
2. **With Claude.** Upload the pictures to the course's **Files**, open each
   one, and copy the address from the browser bar. Paste them in the chat:
   "Image 1 is <link>, image 2 is <link>." Build each one's `src` as
   `https://davistech.instructure.com/courses/<course id>/files/<file id>/preview`
   (both numbers are in the link the designer pasted), keep the frame, class,
   and caption, and fill in the alt text as above. The designer never has to
   remember the URL pattern.


## Writing program code (the program's designer)

Each program's Canvas sub-account loads its own `program.css` and
`program.js` from its folder, after SALT. The program's designer owns them.

1. Read the program's `CLAUDE.md` ("Program at a glance" and "Program code")
   and `docs/salt-look-and-feel.md`. Follow both.
2. **Try it first in the designer's Development folder** (below), so it can be
   tested in Canvas before it reaches students. Their Development sub-account
   is the test kitchen; the program is the restaurant.
3. Build it to the program rules:
   - SALT look and feel: colors and corners only from `var(--salt-...)`, so it
     works in every program's colors.
   - Every new class, `data-` attribute, and saved browser data starts with
     `salt-pilot-`, and code acts only on pages that use its class.
   - Accessible: keyboard only (Tab, Enter, Space, Esc), visible focus,
     screen-reader labels, never color alone, reduced motion respected.
   - Works on a phone; checked in the Canvas app as the program's "Canvas
     mobile app" line says.
   - Canvas removes `<button>`, `<input>`, and `<script>` from pages, so
     author with `<div>`/`<span>` and let `program.js` make real controls,
     like SALT does.
   - Loads once, never copies SALT, never restyles Canvas or SALT's own
     components.
   - Run `node --check` on any JavaScript.
4. **The designer checks it themselves** with `docs/accessibility-review.md`
   (Canvas checker, UDOIT, a browser extension such as WAVE, axe DevTools,
   or Accessibility Insights, keyboard, screen reader, zoom, phone, and the
   Canvas app as the program needs). If they're unsure about anything, or
   it's interactive in a way SALT isn't yet, suggest asking Jodie first.
5. Open a pull request that changes `program.css` / `program.js` (and any
   pages that use it). Fill in its template, including **the Canvas link
   where the reviewer can test it**. Add the activity under "Program code →
   Activities" in the program's `CLAUDE.md`.
6. **Another designer reviews it** (any team member but the author): they
   try it by keyboard and on a phone, then approve. The check waits for that
   approval. Then the designer merges, and it's live in that program's
   sub-account in about 10 minutes.

Only a program's designer (or backup designer) changes its `program.css` /
`program.js`. If someone else wants code in a program that isn't theirs,
they build it in their Development folder and share it with that program's
designer.


## Development folders (everyone)

`development/<name>/` is each person's free-range space: any CSS, any
JavaScript, any look and feel, loaded only in their own **Development**
sub-account in Canvas. Folders: `heather`, `ixchel`, `jodie`, `keith`,
`stacie`, `trae`, `wes`. See `docs/development.md`.

- The designer says "This is a Development session for <name>." Change only
  that folder.
- SALT's look isn't required, and pages there may use `<style>` and
  `style="..."`. Still: public repository (no student information), and never
  copy `salt.css` or `salt.js`.
- Nothing moves from a Development folder into a program or SALT as-is: it's
  rebuilt to the program rules, checked by the designer, and approved by
  another designer first.


## Program profile session (any designer)

Each program gets a session just for getting to know it, so Claude can fit
pages to its students. The designer says **"This is a program profile
session for <program>."** It's optional: the profile also grows on its own
(see "Saving what you learn about a program"). A profile session just fills
it in faster. Follow `docs/program-profiles.md`:

1. Read the program's `CLAUDE.md`.
2. Ask the guide's questions a few at a time, in plain language. Don't
   guess: anything the designer doesn't know stays `[PLACEHOLDER]`.
3. Fill in "Program at a glance," "Students and how the program works," and
   "Page preferences," and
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

- The quick checklist → "Program at a glance": computer lab, classroom, or
  shop; hybrid or online; younger or older working students; mostly phones
  or computers; how much the Canvas app matters; very lab heavy; needs lots
  of images; needs help memorizing; and so on. Check the boxes that fit.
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

Wes owns the Student Lounge design and code (`student-lounges/`). Keith (or
a program's designer) builds each program's lounge pages from it.

UDC programs have no Student Lounges. Keith or a designer names the program
and pastes the program's current Student Lounge pages (HTML, information, links, and maybe screenshots).

1. Read `student-lounges/CLAUDE.md` and the program's `CLAUDE.md` for its
   `salt-program-` class.
2. Start from Wes's current design in `student-lounges/examples/`: the
   lounge home page and each supporting page.
3. Carry over the program's own content, links, contacts, and tabs from the
   old pages. Keep the design's structure and components. Never invent
   contacts, hours, or policies; use `[PLACEHOLDER]`.
4. Banner: `data-salt-banner="<program folder>/student-lounge"`. SALT shows
   `student-lounges/banners/<program name>.png` if one was saved, otherwise
   the program banner. Put the program banner's address in the `<img src>`.
5. Save each page in `programs/<program>/student-lounge/` using the example's
   file names (`student-lounge.html`, `advising-and-support.html`, ...).


## Updating a design everywhere (Heather or Wes)

- **Home pages (Heather):** Heather's design is
  `examples/home-page-plumbing.html` in `DTC-Main-SALT`, styled by SALT. A
  change to its look or behavior is a SALT change: Heather sends Trae a
  request ("Asking for a SALT change"), and Trae or Wes make it.
- **Student Lounges (Wes):** Wes's design is the HTML in
  `student-lounges/examples/` plus the Student Lounge CSS and JavaScript,
  which load only in the Student Lounges sub-account. Wes changes it and
  merges it himself, keeping the SALT look and feel.

After a design change merges, update the saved pages in every program's
`home-page/` or `student-lounge/` folder to match, keeping each page's own
links and text. Then the designer pastes the updated HTML into each course in
Canvas. Keeping every page saved in this repository is what makes a design
update a single job instead of hundreds of copy-and-pastes.

**Never copy SALT CSS or JavaScript into this repository or into a page.**
SALT already loads on every Canvas page at the college.

## Asking for a SALT change (designers)

Designers don't change SALT. They send **Trae a message in Microsoft Teams**,
and Trae (or Wes) makes the change. When a designer asks for something SALT
doesn't have, or wants to change how something looks or works, help them
write that message. Don't open a pull request into `DTC-Main-SALT` for them.

**A change to SALT's CSS or JavaScript.** The message includes all three:

1. A **link to the Canvas page** they're trying to change.
2. A **description** of what should change, in plain words.
3. A **screenshot** showing what needs to change.

**An accent color for their program** (optional). The message includes the
program, the color (a hex code like `#C8102E`, or the color's name from the
program's brand palette), and that the program's lead instructor agreed.

Draft the message for the designer to copy, and remind them to attach the
screenshot. Saving the request in the program's "Decisions and notes" (with
the date) is fine; it isn't done until Trae says so.

## Moving program code into SALT

When program code works well and other programs could use it, the designer
can propose it for SALT: check **"Propose for SALT"** in the pull request,
or send Trae the pull request link in Teams. **Jodie reviews every SALT
proposal for accessibility** (SALT runs on every page at the college), then
Trae or Wes decide. If they adopt it, they copy it into `DTC-Main-SALT` (`salt-pilot-`
becomes `salt-`), add it to the showcase, and open a SALT pull request. Until
then, it stays in the designer's program only.

## Changes to core SALT (Trae or Wes)

- **Default: production.** Open a pull request into `DTC-Main-SALT`.
- **Only when someone asks to test in Beta first:** copy current production
  into `DTC-EdEx/DTC-Main-SALT-Beta`, add the change there, and let the person
  test. Then open the same change as a pull request into `DTC-Main-SALT`. See
  `docs/canvas-beta-testing.md`.

## Rules for every page

1. **Use only SALT components** from the component showcase
   (`examples/salt-component-showcase.html` in `DTC-EdEx/DTC-Main-SALT`). Copy
   their markup exactly; the class names are what make them work. Follow the
   "Authoring rules" in that repository's README (for example, Canvas removes
   `<button>` and `<input>`, so components use `<div>` and `<span>`).
2. **No `<script>`, `<style>`, `<link>`, or `style="..."` in a program
   page.** Pages use SALT's classes and the program's own `salt-pilot-`
   classes; styles and scripts go in `program.css` / `program.js`. (The Team
   rules check blocks these. Development pages are the exception.)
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
8. **Pages must work on phones.** How much Canvas app testing a page needs
   depends on the program's "Canvas mobile app" line; the designer is
   responsible for it.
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

1. Ask which program (or whether it's the Student Lounge design or a
   Development folder), if the designer hasn't said.
2. Read `programs/<program>/CLAUDE.md`, including its student profile and
   page preferences. For a UDC program, also read
   `programs/udc-programs/CLAUDE.md`. Look at the current `DTC-Main-SALT`
   README and showcase too: SALT changes often.
3. Build home pages from Heather's SALT example, Student Lounges from
   Wes's `student-lounges/examples/`, and other
   pages from the SALT showcase components (see above), with the program's
   `salt-program-` class on the page wrapper. Fit pages to how the
   program actually uses Canvas. A program that only uses Canvas for quizzes
   needs very different pages than a fully online one.
4. **Keep the program profile up to date on your own.** See "Saving what
   you learn about a program" below. The designer doesn't have to ask.
5. Work on a branch and open a pull request. Fill in the pull request
   checklist honestly. The designer previews the page in a Canvas practice
   course and runs the Canvas accessibility checker and UDOIT before merging.
   Program code also needs another designer's approval.
   Follow "Who can merge what" above.


## Who does what

| Person | Focus |
| --- | --- |
| Wes | Team lead; Student Lounge design and code; core SALT code |
| Trae Durtschi | LMS administrator, Inclusive Access; core SALT code |
| Heather Andicochea | UX research and design; home page design for all programs |
| Ixchel Padilla | Canvas support |
| Jodie Ward | UDL and accessibility expert: answers designers' accessibility questions and reviews code proposed for SALT |
| Keith Collinwood | Hybrid, Canvas support, Inclusive Access; builds each program's Student Lounge pages |
| Stacie Gallagher | Faculty development |

Anyone on the team may help with any program. The program's designer is
listed in its `CLAUDE.md` and is notified about every change to it. Everyone
is responsible for the accessibility of their own programs' pages.
