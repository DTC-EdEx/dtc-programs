# DTC EdEx — Program Pages

Course home pages, Student Lounges, and other Canvas pages for every Davis
Tech program, built on the shared
[SALT framework](https://github.com/DTC-EdEx/DTC-Main-SALT).

Think of it like a team playbook: **SALT** is the core offense everyone runs,
and each **program folder** is that program's page of notes. The team owns the
playbook, so when someone moves on, the notes stay.

## How it fits together

Designers build pages from SALT's components, and (since December 8, 2026)
may add CSS and JavaScript for **their own programs**, as long as it keeps
the SALT look and feel, is accessible, works on phones, and **another
designer** has approved it. Everyone also has a free-range **Development** folder for
trying anything.

```
Canvas root account theme ──► SALT (DTC-Main-SALT)              every page, every sub-account
        │
        ├─ program sub-account ──► programs/<program>/program.*   that program only (another designer approves)
        ├─ Student Lounges ─────► student-lounges/student-lounges.*   (Wes)
        └─ Development (each person) ──► development/<name>/development.*   free range
```

- **Heather** owns the course home page design, which lives in SALT
  (`DTC-Main-SALT`). She can also add or change the banner in any program.
- **Wes** owns the Student Lounge design and code in `student-lounges/`.
  **Keith** builds each program's lounge pages from it.
- **Designers check their own** pages and code for accessibility and phones,
  and **another designer** approves every program CSS and JavaScript change.
  **Jodie** is the accessibility expert to ask, and she reviews code proposed
  for SALT ([accessibility-review.md](docs/accessibility-review.md)).
- **Changes to SALT itself, and accent colors,** are requests to Trae in
  Microsoft Teams (a link to the Canvas page, a description, and a
  screenshot), or program code proposed for SALT, which Jodie reviews.
  Trae or Wes make them.

Guides:

- [Program profiles](docs/program-profiles.md) (teach Claude about each program's students)
- [Accessibility checks](docs/accessibility-review.md) (checks and free tools, peer review, when to ask Jodie)
- [SALT look and feel](docs/salt-look-and-feel.md) (rules for program and Student Lounge code)
- [Development folders](docs/development.md) (free-range practice)
- [Banner images](docs/banners.md) (stored here so links never expire)
- [Canvas sub-account setup](docs/canvas-sub-account-setup.md)
- [Testing SALT in Canvas Beta](docs/canvas-beta-testing.md) (Trae or Wes)
- [GitHub organization settings](docs/github-organization-setup.md) (owners)

## Folder layout

```
CLAUDE.md                     team rules Claude reads every session
templates/                    program CLAUDE.md, program code, and Development folder templates
tools/                        enable-program-code.js (turn on code for a new program)
docs/                         how-to guides
programs/<program>/
    CLAUDE.md                 the program's profile: how it uses Canvas, its students, preferences
    home-page/                (one file per course, e.g. tepl-1120.html)
    student-lounge/           Student Lounge (orientation course) pages
    pages/                    other pages, named by topic (e.g. shop-safety-rules.html)
    banners/                  program banner (welding.png) and course banners (tewg-1200.png)
    program.css, program.js   the program's own code (loads only in its sub-account)
    canvas-upload/            loader files uploaded once to the program's sub-account
programs/udc-programs/        UDC parent sub-account, with its 13 sub-accounts inside
student-lounges/              Wes's Student Lounge design, code, and lounge banners
development/<name>/           each person's free-range Development folder
.github/CODEOWNERS            who is notified about changes to each folder
.github/guard/                the Team rules check (who may change what, and who must approve)
```

## Everyday workflow

1. Open Claude Code on this repository and say which program you're working on,
   what the page is about, and which SALT components you'd like to use.
2. Claude reads the team `CLAUDE.md` and the program's `CLAUDE.md`, then builds
   or edits the page on a branch from SALT's components (and the program's own
   code, if it has some).
3. **Preview:** paste the HTML into a practice course in Canvas. Check it on
   a computer and a phone, and in the Canvas mobile app as much as the
   program needs ("Canvas mobile app" in its "Program at a glance").
4. Run the **Canvas accessibility checker** and **UDOIT**.
5. Open a pull request and complete its checklist. The program's designer is
   automatically notified.
   - **Your own program:** merge it yourself.
   - **Program CSS or JavaScript (your own program only):** wait for another
     designer's approval first.
   - **Home pages and banners:** Heather may merge in any program.
     **Program Student Lounge pages:** Keith may merge.
   - **Someone else's program otherwise:** wait for that designer's approval.
6. Paste the final HTML into the real course.

## Programs

| Program | Folder | Designer |
| --- | --- | --- |
| Nurse Assistant / Home Health Aide | `nurse-assistant-home-health-aide` | Heather Andicochea |
| Dental Assisting | `dental-assisting` | Heather Andicochea |
| Drafting and Design | `drafting-and-design` | Heather Andicochea |
| Surgical Technology | `surgical-technology` | Heather Andicochea |
| Phlebotomy | `phlebotomy` | Heather Andicochea |
| Business | `business` | Heather Andicochea |
| Manufacturing Technology | `manufacturing-technology` | Ixchel Padilla |
| Firefighter / EMT / Advanced EMT | `firefighter-emt-advanced-emt` | Ixchel Padilla |
| UDC Programs | `udc-programs` | Ixchel Padilla |
| Pharmacy Technician | `pharmacy-technician` | Jodie Ward |
| Machining Technology | `machining-technology` | Jodie Ward |
| Cosmetology | `cosmetology` | Jodie Ward |
| Nail Technician | `nail-technician` | Jodie Ward |
| Culinary Arts | `culinary-arts` | Jodie Ward |
| Esthetician / Brow and Lash | `esthetician-brow-and-lash` | Jodie Ward |
| Information Technology / Networking and Cybersecurity | `it-networking-and-cybersecurity` | Keith Collinwood |
| Automation Technology / Control Systems and Robotics | `automation-control-systems-robotics` | Keith Collinwood |
| Web and Graphic Design | `web-and-graphic-design` | Keith Collinwood |
| Automotive / Advanced Automotive | `automotive-advanced-automotive` | Keith Collinwood |
| Medical Assistant | `medical-assistant` | Keith Collinwood |
| Diesel Technology | `diesel-technology` | Keith Collinwood |
| Medical Coding and Billing | `medical-coding-and-billing` | Keith Collinwood |
| Data Technician / Software Development | `data-technician-software-development` | Stacie Gallagher |
| Welding Technology | `welding-technology` | Stacie Gallagher |
| Commercial Driver's License Class A | `cdl-class-a` | Stacie Gallagher |
| Practical Nursing | `practical-nursing` | Stacie Gallagher |
| Workplace Success and Academic Development | `workplace-success-academic-development` | Stacie Gallagher |
| Composite Technology | `composite-technology` | Stacie Gallagher |
| Electrical Apprenticeship | `electrical-apprenticeship` | Trae Durtschi |
| Plumbing Apprenticeship | `plumbing-apprenticeship` | Trae Durtschi |
| HVACR Technician | `hvacr-technician` | Trae Durtschi |

### UDC sub-accounts (Ixchel Padilla)

Folders inside `programs/udc-programs/`: `academic-development`, `auto`,
`cula`, `dmdc`, `iamt`, `team`, `itec`, `tebp`, `teca`, `teit`, `temt`,
`tewg`, `weld`. These are the Canvas sub-accounts **UDC - Academic
Development, UDC - AUTO, UDC - CULA, UDC - DMDC, UDC - IAMT, UDC - TEAM,
UDC - ITEC, UDC - TEBP, UDC - TECA, UDC - TEIT, UDC - TEMT, UDC - TEWG,
UDC - WELD**.

When a program changes hands, update its `CLAUDE.md` (the "Designer" line,
which the Team rules check reads), this table, and `.github/CODEOWNERS`.

## Ground rules

- This repository is **public** (GitHub Pages serves the program files from
  it). Never add student information.
- Changes to SALT itself (CSS, JavaScript, colors) are made by Trae or Wes in
  [DTC-Main-SALT](https://github.com/DTC-EdEx/DTC-Main-SALT). Designers send
  requests to Trae in Microsoft Teams.
- Program and Student Lounge code adds to SALT and never copies it; SALT
  loads once, from the root account.
