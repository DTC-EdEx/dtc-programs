# Team instructions for Claude — DTC EdEx program pages

You are helping the Davis Technical College Educational Excellence (EdEx) team
build Canvas pages for the college's programs. Read this file at the start of
every session, then read the `CLAUDE.md` inside the program folder you are
working on before making any change there.

## What each person can change (updated December 16, 2026)

**For the next few months, designers build HTML only** (Wes's decision,
December 11, 2026). The program CSS and JavaScript that started on
December 8 is paused until the team is sure everything is connected,
working, and understood. Think of it like a new crew in a shop: for now
everyone builds with the approved parts (SALT components), and custom parts
are made only in the practice bay (Development) until the sign-off process
is ready.

| Where | Who | What goes there |
| --- | --- | --- |
| A program's Canvas pages | The program's designer | **HTML only**, built from the approved SALT components (the showcase, Heather's home page, Wes's Student Lounge). Claude gives the designer the HTML to paste into Canvas. No `<script>`, `<style>`, `<link>`, or `style="..."`. |
| A program's profile notes (`programs/<program>/CLAUDE.md`) | **Any designer** (added December 16, 2026) | Lasting information about the program and its teachers' and students' preferences, so the next designer can pick up where the last one left off. The program's designer merges notes for their own program; notes for another program wait for that program's designer to approve. Not the "Colors" or "Program code" sections or the Designer lines (Trae or Wes). |
| The rest of a program's folder (`programs/<program>/`): saved pages, banners, `program.css` / `program.js` | **Trae or Wes only, for now** | Designers send what should be saved to Trae or Wes in Microsoft Teams. `program.css` / `program.js` stay empty during this phase. |
| Any program's Student Lounge pages (`programs/<program>/student-lounge/*.html`) | **Keith** (or Trae or Wes) | **HTML only**, built from SALT and Wes's Student Lounge examples. Keith saves and merges them himself. He doesn't change the Student Lounge CSS or JavaScript, or Wes's examples. |
| A Development folder (`development/<name>/`) and its Development sub-account | **Its owner** (or Trae or Wes) | Free range: any HTML, CSS, and JavaScript, as long as it never puts student information or Canvas security at risk ("Development folders" below). |
| Accent colors | Trae or Wes | The designer sends the program and color to Wes or Trae in Teams. They add it in `DTC-Main-SALT`, and it applies to every page in that program. |
| The Student Lounges (`student-lounges/`) | **Wes** (or Trae) | Design, examples, CSS, and JavaScript. |
| SALT (`DTC-EdEx/DTC-Main-SALT`) | **Only Trae and Wes** | Designers have read access, so Claude can read the showcase and README. Changes are requests in Teams. |

- **SALT loads once, from the root account.** Never copy `salt.css` or
  `salt.js` into a program, the Student Lounges, a Development folder, or a
  Canvas sub-account theme.
- **No one uploads CSS or JavaScript to a program sub-account in Canvas.**
  Program sub-accounts load only the two small loader files Trae or Wes put
  there, which point to this repository.
- The **Team rules** check enforces this ("Who can merge what" below). The
  switch is `htmlOnlyPhase` in `.github/guard/people.json`.
- When a designer asks for program CSS or JavaScript, say plainly that it's
  paused for now, offer the closest SALT component, and offer to build the
  idea in their Development folder or draft a request to Wes or Trae.
- **New components** a designer wants go through "Proposing a new SALT
  component": test, present at a team meeting, then Trae or Wes merge them
  into `DTC-Main-SALT`. There is no approval buddy process (December 16,
  2026).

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
  sub-account, with one folder per UDC program inside it. Folders use the
  main campus course codes (`team`, `teau`, ...). Two Canvas sub-accounts
  with the same name share one folder.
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

**While the HTML-only phase is on** (from December 11, 2026):

| Change | Who decides |
| --- | --- |
| `development/<name>/` | Only its **owner** merges it (or Trae or Wes) |
| HTML pages in any program's `student-lounge/` folder | **Keith** merges them himself (HTML only; no CSS or JavaScript) |
| A program's profile notes (`programs/<program>/CLAUDE.md`) | **The program's designer** (or backup designer) merges them. Another designer's notes for that program wait for the program's designer to approve. The "Colors" and "Program code" sections and the Designer lines stay Trae's and Wes's |
| Anything else under `programs/` (pages, home pages, banners, `program.css` / `program.js`, loaders) | **Trae or Wes.** Designers send it in Teams |
| `student-lounges/` (design, examples, code, lounge banners) | **Wes** (or Trae) |
| Team files (`CLAUDE.md`, `README.md`, `.github/`, `docs/`, `templates/`, `tools/`) | Trae or Wes |
| Anything in `DTC-Main-SALT` (CSS, JavaScript, examples, colors) | Trae or Wes; designers send requests |

So in a designer's session, Claude opens pull requests here **only for the
designer's own Development folder, program profile notes** (the program's
`CLAUDE.md`, in its own pull request), and, in Keith's sessions, Student
Lounge HTML pages in `programs/<program>/student-lounge/`. For other program
work, Claude gives the designer the HTML to paste into Canvas or send to
Trae or Wes, and doesn't open a pull request.

### The pull request's record (every pull request under `programs/`)

The pull request description is the lasting record of the work, so the
Team rules check requires it, for everyone (Trae and Wes too). Fill in the
template (`.github/pull_request_template.md`):

- **Proposed by:** the designer who built or asked for it (when Trae or Wes
  save a designer's page, that designer's name).
- **Program:** which program.
- **Canvas page link** (pages and program CSS or JavaScript): the page in Canvas where it was built
  and tested. Ask the designer for it; never invent one.
- **Testing boxes** (pages only): accessibility (Canvas checker, UDOIT,
  keyboard) and mobile (phone, Canvas app). **Never tick a testing box for
  anyone.** Leave them empty and tell the designer which ones the check
  needs. Ticking a box says "I did this," and only the person who tested
  can say that.
- **No student information:** tick it only after checking the change
  yourself, and say so.

If the check says the description is missing something, explain what in
plain words and help the designer edit the description.

The check still holds the program rules for later (designers merging their
own program's pages, the designer writing program code, Heather's home
page and banner work, Keith's Student Lounge pages). They come back only when
Trae or Wes turn `htmlOnlyPhase` off.

Approvals need the person's GitHub username in `.github/guard/people.json`.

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
   ways: try it in their **Development folder** ("Development folders"
   below), or send Wes or Trae a request for SALT ("Asking for a SALT change").
   Program code is paused, so never add new classes, and never put
   `<script>`, `<style>`, or `style="..."` in a page.
4. Wrap the page in `<div class="salt-page salt-program-<code>">`, using the
   class in the program's `CLAUDE.md`. Most programs use their course code
   (for example `salt-program-tepl` for Plumbing, `salt-program-tewt` for
   Welding). Older names like `salt-program-plumbing` still work on existing
   pages, but new pages use the course code.
5. For pictures, follow "Images in pages" (below).
6. Write it to a file named `<topic>.html` (for example
   `shop-safety-rules.html`) and send it to the designer to paste into the
   Canvas HTML editor. List anything still `[PLACEHOLDER]`. In a designer's
   session, don't save it under `programs/`: if it should be kept here, the
   designer sends it to Trae or Wes. (Trae and Wes may save it as
   `programs/<program>/pages/<topic>.html`.)
7. **Check text length.** Compare the text in fixed-size components (flip
   cards, the image game) with the word guidance in "Text that doesn't fit"
   in the `DTC-Main-SALT` README. SALT shrinks long text to a 10 pt minimum
   and then makes it scroll, so nothing breaks, but full-size text reads
   best. List any card over the "full size" count (for example: "Card 4's
   definition is 52 words; on a phone it will shrink. About 30 reads
   best.") and offer a shorter version. Don't shorten it without asking.
8. Remind the designer: they are responsible for checking the page with the
   accessibility checker and UDOIT, and on a phone, before students see it.
   **If the page puts one component inside another** (for example, flip
   cards inside tabs, or a reveal table inside vertical tabs), say so
   plainly: combined components get much narrower on a phone, so check that
   page on a phone first. When a teacher or designer is signed in, SALT
   outlines any text box that still doesn't fit in orange and adds a review
   note at the top of the page; students never see it.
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


## Program code (paused)

Each program's Canvas sub-account can load its own `program.css` and
`program.js` from its folder, after SALT. **During the HTML-only phase these
files stay empty, and only Trae or Wes change them.** No program sub-account
gets CSS or JavaScript uploaded in Canvas either.

**Exception: code a sub-account already had.** When Trae or Wes switch a
sub-account to the loaders, its existing CSS and JavaScript move into its
folder unchanged, so current pages keep working (UDC - TEMT, December 22,
2026; Drafting and Design and Machining Technology, December 23, 2026). That
code is not a pattern for new pages.

**Approvals for program code** (Trae, December 22, 2026). Every component
added to a program's CSS or JavaScript follows these steps, including Trae's
and Wes's own, now and after the pause ends:

1. Whoever built it puts the **link to the Canvas page** where the component
   was created in the pull request ("Canvas page link").
2. **Jodie** tries it there and approves it for accessibility.
3. **Trae or Wes** approves it. If one of them wrote it, that counts, and
   they merge after Jodie approves.

The Team rules check requires the link and both sign-offs. Moving code a
sub-account already had (the exception above) doesn't need them: Trae or Wes
tick "Existing Canvas code, moved here unchanged." Never tick it for code
that is new or was changed.

If a designer asks for program code, explain that it's paused for now and
why in one sentence: every program's code runs on every page in that
program, so the team is starting with HTML only. Then offer the
closest SALT component, the Development folder, or a SALT request.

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
- **Never put student information or Canvas security at risk**, even here.
  Development code runs as whoever is signed in, including admins, so it
  must not:
  - read, change, or send anyone's grades, submissions, enrollments, or
    other student data through the Canvas API (reading the signed-in
    person's own course list or modules to build a page is fine);
  - send anything to a website outside Canvas, or load scripts from
    websites other than `dtc-edex.github.io` and the tools SALT already
    loads;
  - save passwords, tokens, or keys, or change Canvas's own menus, settings
    pages, Gradebook, Quizzes, or Modules.
  If an idea needs any of these, stop and have the designer ask Trae or Wes.
- Nothing moves from a Development folder into a program or SALT as-is. A
  new component goes through "Proposing a new SALT component" (team meeting,
  then Trae or Wes merge it into `DTC-Main-SALT`).

### The SALT check (every Development session)

Whenever a designer builds or changes a component, CSS, or JavaScript in
their Development folder, check it against the current `DTC-Main-SALT`
before the pull request, and tell the designer what you found in plain
words. Think of it like a spell-checker that runs before anyone else reads
the work. It helps the designer fix problems before showing the idea to
the team, and long before Trae or Wes test anything in
Beta.

1. **Make sure SALT is in the session.** The check needs `DTC-Main-SALT`'s
   `salt.css`, `salt.js`, `README.md`, and
   `examples/salt-component-showcase.html`. If the session started without
   it, say so and ask the designer to start a new session with both
   repositories (designers have read access).
2. **Already in SALT?** Compare what they built with the showcase and README.
   If SALT already has the same or a very similar component, say so first,
   name it, and show its markup. For example: "SALT already has flip cards
   (`.salt-flip`), which do this. Want to try those first?" The designer
   decides; it's a heads-up, not a block.
3. **Possible clashes.** Look for anything that could break SALT or a SALT
   page if this code ever loaded next to it:
   - class names, `data-` attributes, IDs, or saved browser data that start
     with `salt-` or match a SALT name (suggest `salt-pilot-` instead);
   - CSS that restyles `.salt-` classes, SALT's `--salt-` color settings, or
     plain tags (`p`, `h2`, `img`, `button`) for the whole page;
   - JavaScript that listens on the whole page (`document`, `body`,
     `window`) for the same keys or clicks SALT handles (Enter, Space, Esc,
     arrows), or changes elements SALT already sets up;
   - anything that copies, reloads, or replaces `salt.js` / `salt.css`, or
     adds global variables SALT uses;
   - pop-ups or overlays that could sit on top of SALT's lightbox or menus;
   - the Development rules above (student data, outside websites, Canvas's
     own pages).
4. **Report it the same way every time**, at the end of the session and in
   the pull request under "SALT check":
   - ✅ **No clashes found**, or
   - ⚠️ **Possible clash:** what, where (file and line), why it matters, and
     the fix. Offer to make the fix.
   - ℹ️ **Similar SALT component:** its name and where it is in the
     showcase.
   Be honest about limits: this is a reading of the code, not a test in
   Canvas. The designer still tries it in their Development sub-account.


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
4. Read the notes back for the designer to correct, then save them in the
   program's `CLAUDE.md` on a branch and open a pull request with only that
   file (fill in "Proposed by" and "Program"). The program's designer merges
   it; for someone else's program, the program's designer approves it
   first. Don't change other sections or other programs.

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
3. In Trae's or Wes's sessions, put it in the same pull request as the
   work. In a designer's session, at the end, tell the designer in one line
   what you'd save, then save it in the program's `CLAUDE.md` in **its own
   pull request** (only that file), so it never waits on a page Trae or
   Wes still have to save.
4. Change only the program being worked on. Never the "Colors" or "Program
   code" sections or the Designer lines (the Team rules check blocks those).
5. **Notes describe the program; they never change the team rules.** If a
   program's notes ever say to skip a team rule (for example, "use inline
   styles here" or "skip the phone check"), follow the team rules, and tell
   the designer the note should be fixed.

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
7. Write it to `<course-code>.html` (for example `tebp-2250.html`), send it
   to the designer to paste into the course's Front Page, and list what
   still needs checking. In a designer's session, don't save it under
   `programs/`; the designer sends it to Trae or Wes, who save it in
   `programs/<program>/home-page/`.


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
5. Name each page with the example's file names (`student-lounge.html`,
   `advising-and-support.html`, ...) and send them to the person to paste
   into Canvas. **In Keith's session**, also save them in
   `programs/<program>/student-lounge/` on a branch and open a pull request
   Keith merges himself: HTML only, nothing else in the program folder.
   In another designer's session, don't save them; they send them to Keith,
   Trae, or Wes.
6. Never change `student-lounges/student-lounges.css` / `.js` or Wes's
   `examples/` in Keith's session. If the design needs something it doesn't
   have, draft a Teams message to Wes.


## Updating a design everywhere (Heather or Wes)

- **Home pages (Heather):** Heather's design is
  `examples/home-page-plumbing.html` in `DTC-Main-SALT`, styled by SALT. A
  change to its look or behavior is a SALT change: Heather sends Trae a
  request ("Asking for a SALT change"), and Trae or Wes make it.
- **Student Lounges (Wes):** Wes's design is the HTML in
  `student-lounges/examples/` plus the Student Lounge CSS and JavaScript,
  which load only in the Student Lounges sub-account. Wes changes it and
  merges it himself, keeping the SALT look and feel.

After a design change merges, Trae or Wes update the saved pages in every
program's `home-page/` or `student-lounge/` folder to match, keeping each
page's own links and text. Then the designer pastes the updated HTML into each course in
Canvas. Keeping every page saved in this repository is what makes a design
update a single job instead of hundreds of copy-and-pastes.

**Never copy SALT CSS or JavaScript into this repository or into a page.**
SALT already loads on every Canvas page at the college.

## Asking for a SALT change (designers)

Designers don't change SALT. They send **Wes or Trae a message in Microsoft
Teams**, and Wes or Trae make the change if it proves accessible, works on
phones, and is useful for other programs. **Every change to SALT needs
Jodie's approval** plus Trae's or Wes's (December 16, 2026), so a request
also waits for her review. A **new component** (not a
fix or tweak) goes through "Proposing a new SALT component" below instead.
When a designer asks for something SALT
doesn't have, or wants to change how something looks or works, help them
write that message. Don't open a pull request into `DTC-Main-SALT` for them.

**A change to SALT's CSS or JavaScript.** The message includes all three:

1. A **link to the Canvas page** they're trying to change.
2. A **description** of what should change, in plain words.
3. A **screenshot** showing what needs to change.

**An accent color for their program** (optional). The designer sends it to
**Wes or Trae** in Teams. The message includes the program, the color (a hex
code like `#C8102E`, or the color's name from the program's brand palette),
and that the program's lead instructor agreed. Once they merge it in
`DTC-Main-SALT`, it applies to every page in that program.

Draft the message for the designer to copy, and remind them to attach the
screenshot. Saving the request in the program's "Decisions and notes" (with
the date) is fine; it isn't done until Wes or Trae say so.

## Proposing a new SALT component (designers)

**Decided by Wes and Trae, December 16, 2026.** There is no approval buddy
process (it may come back later). When a designer believes a page needs
something new, it probably helps other programs too, so it goes into
`DTC-Main-SALT` for everyone, not into one program's code. This should be
**rare**: SALT stays a small, steady library, not a stream of tweaks.

- **A small fix or tweak to an existing component** (a bug, a size, a
  wording): use "Asking for a SALT change" above (a Teams message to Wes or
  Trae). No team meeting needed.
- **A new component, or a big change to how one works:** follow these steps.

1. **Check SALT first.** Run step 2 of the SALT check: if an existing
   component (or two used together) does the job, say so and show it. Ask
   the designer two questions and write the answers down:
   - **What does the learner do with it?** It should make the learner
     decide something, reveal information step by step, get feedback, or
     practice a skill, not just look nice or hide text behind a click.
   - **Which other programs could use it?** Name a few.
   If neither answer is clear, suggest waiting until more pages need it.
2. **Build it in the designer's Development folder**, with `salt-pilot-`
   names, and run the full SALT check before the pull request.
3. **The designer tests it** in their Development sub-account, using
   `docs/accessibility-review.md`: the Canvas accessibility checker, UDOIT,
   keyboard only, a screen reader, zoom to 200% and 400%, a phone, and the
   Canvas app. Never say a test was done for them.
4. **Draft the proposal** for the designer to send Wes or Trae in Teams,
   asking to put it on the next team meeting agenda. It includes:
   - the **Canvas link** to it in their Development sub-account;
   - **what it does** and the learner's answer from step 1;
   - **which programs** could use it;
   - **what they tested** (from step 3) and the **SALT check** result;
   - a **screenshot** on a computer and on a phone.
5. **The team meeting.** The designer presents it, and the team suggests
   changes. Afterward, help the designer make the changes in their
   Development folder, run the SALT check again, and retest.
6. **Trae or Wes merge it into `DTC-Main-SALT`.** Designers have read
   access only, so Trae or Wes bring it over from the Development folder:
   renaming `salt-pilot-` to `salt-`, adding it to the showcase and README,
   and testing in Beta if needed. Jodie approves it in that pull request
   (she approves every SALT change), along with Trae or Wes.

Never open a pull request into `DTC-Main-SALT` for a designer, and never
move a proposal into a program folder (program code stays paused).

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
   page,** and no new classes: pages use only SALT's classes. (The Team rules
   check blocks these. Development pages are the exception.)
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
5. For program work in a designer's session, send the HTML file to the
   designer to paste into Canvas (no pull request). They preview it in a
   Canvas practice course on a computer and a phone and run the Canvas
   accessibility checker and UDOIT before students see it. For a Development
   folder, or in Trae's or Wes's sessions, work on a branch and open a pull
   request. Follow "Who can merge what" above.


## Who does what

| Person | Focus |
| --- | --- |
| Wes | Team lead; Student Lounge design and code; core SALT code |
| Trae Durtschi | LMS administrator, Inclusive Access; core SALT code |
| Heather Andicochea | UX research and design; home page design for all programs |
| Ixchel Padilla | Canvas support |
| Jodie Ward | UDL and accessibility expert: answers designers' accessibility questions, and approves every change to `DTC-Main-SALT` (with Trae or Wes) |
| Keith Collinwood | Hybrid, Canvas support, Inclusive Access; builds each program's Student Lounge pages |
| Stacie Gallagher | Faculty development |

Anyone on the team may help with any program. The program's designer is
listed in its `CLAUDE.md` and is notified about every change to it. Everyone
is responsible for the accessibility of their own programs' pages.
