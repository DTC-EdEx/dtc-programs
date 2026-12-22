# DTC EdEx — Program Pages

Course home pages, Student Lounges, and other Canvas pages for every Davis
Tech program, built on the shared
[SALT framework](https://github.com/DTC-EdEx/DTC-Main-SALT).

Think of it like a team playbook: **SALT** is the core offense everyone runs,
and each **program folder** is that program's page of notes. The team owns the
playbook, so when someone moves on, the notes stay.

## How it fits together

**For the next few months (from December 11, 2026), designers build HTML
only:** pages made from SALT's approved components, pasted into Canvas.
Program CSS and JavaScript are paused, and only Trae or Wes change program
folders here. Everyone still has a free-range **Development** folder (and
Development sub-account) for trying anything that doesn't put student
information or Canvas security at risk.

```
Canvas root account theme ──► SALT (DTC-Main-SALT)              every page, every sub-account
        │
        ├─ program sub-account ──► programs/<program>/program.*   that program only (Jodie, then Trae or Wes approve)
        ├─ Student Lounges ─────► student-lounges/student-lounges.*   (Wes)
        └─ Development (each person) ──► development/<name>/development.*   free range
```

- **Heather** owns the course home page design, which lives in SALT
  (`DTC-Main-SALT`). She can also add or change the banner in any program.
- **Wes** owns the Student Lounge design and code in `student-lounges/`.
  **Keith** builds each program's lounge pages from it.
- **Designers check their own** pages for accessibility and phones. **Jodie**
  is the accessibility expert to ask.
- **Changes to SALT itself** are requests to Wes or Trae in Microsoft Teams (a link
  to the Canvas page, a description, and a screenshot). **Accent colors**
  go to Wes or Trae in Teams. Trae or Wes make them.
- **New components** for SALT (rare): the designer builds and tests it in
  their Development sub-account, presents it at a team meeting, makes the
  team's changes, and Trae or Wes merge it into `DTC-Main-SALT` (see
  "Proposing a new SALT component" in `CLAUDE.md`).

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
    program.css, program.js   the program's own code (paused: empty for now)
    canvas-upload/            loader files uploaded once to the program's sub-account
programs/udc-programs/        UDC parent sub-account, with a folder for each UDC program inside
student-lounges/              Wes's Student Lounge design, code, and lounge banners
development/<name>/           each person's free-range Development folder
.github/CODEOWNERS            who is notified about changes to each folder
.github/guard/                the Team rules check (who may change what, and who must approve)
```

## Everyday workflow

1. Open Claude Code with `DTC-Main-SALT` and this repository, and say which
   program you're working on, what the page is about, any special
   instructions, and which SALT components you'd like to use.
2. Claude reads the team `CLAUDE.md` and the program's `CLAUDE.md`, builds
   the page from SALT's components only, and gives you the HTML file.
3. **Preview:** paste the HTML into a practice course in Canvas. Check it on
   a computer and a phone, and in the Canvas mobile app as much as the
   program needs ("Canvas mobile app" in its "Program at a glance").
4. Run the **Canvas accessibility checker** and **UDOIT**.
5. Paste the final HTML into the real course.
6. To keep a page or banner in this repository, send it to Trae or Wes in
   Teams. (For now, only they save program pages.) **Program profile notes
   are different:** Claude saves what it learns about a program in a pull
   request you can merge for your own program (see
   `docs/program-profiles.md`).
7. Every pull request under `programs/` records who proposed it and which
   program. A page also gives its Canvas link and the accessibility and
   mobile testing boxes, ticked by the person who tested it.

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
| Firefighter | `firefighter` | Ixchel Padilla |
| EMT / Advanced EMT | `emt-advanced-emt` | Ixchel Padilla |
| UDC Programs | `udc-programs` | Ixchel Padilla |
| Pharmacy Technician | `pharmacy-technician` | Jodie Ward |
| Machining Technology | `machining-technology` | Ixchel Padilla |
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
| Academic Development (WKSK) | `academic-development` | Stacie Gallagher |
| Composite Technology | `composite-technology` | Stacie Gallagher |
| Electrical Apprenticeship | `electrical-apprenticeship` | Trae Durtschi |
| Plumbing Apprenticeship | `plumbing-apprenticeship` | Trae Durtschi |
| HVACR Technician | `hvacr-technician` | Trae Durtschi |

### UDC sub-accounts (Ixchel Padilla)

UDC names match the main campus course codes (renamed in Canvas December 22,
2026). Canvas has 13 UDC sub-accounts and this repository has 9 folders,
because four names are used by two sub-accounts each. Sub-accounts with the
same name use the same folder and the same loader files.

| Canvas sub-account | Folder in `programs/udc-programs/` | Program | Two sub-accounts? |
| --- | --- | --- | --- |
| UDC - TEAM | `team` | Automation | Yes (one was UDC - IAMT) |
| UDC - TEAU | `teau` | Automotive | No (was UDC - AUTO) |
| UDC - TEBP | `tebp` | Business | No |
| UDC - TECA | `teca` | Culinary Arts | Yes (one was UDC - CULA) |
| UDC - TEIT | `teit` | Information Technology | Yes (one was UDC - ITEC) |
| UDC - TEMT | `temt` | Machining | No |
| UDC - TEWG | `tewg` | Web and Graphic Design | Yes (one was UDC - DMDC) |
| UDC - TEWT | `tewt` | Welding | No (was UDC - WELD) |
| UDC - WKSK | `wksk` | Academic Development | No (was UDC - Academic Development) |

When a program changes hands, update its `CLAUDE.md` (the "Designer" line,
which the Team rules check reads), this table, and `.github/CODEOWNERS`.

## Ground rules

- This repository is **public** (GitHub Pages serves the program files from
  it). Never add student information.
- Changes to SALT itself (CSS, JavaScript, colors) are made by Trae or Wes in
  [DTC-Main-SALT](https://github.com/DTC-EdEx/DTC-Main-SALT). Designers send
  requests to Wes or Trae in Microsoft Teams.
- Program and Student Lounge code adds to SALT and never copies it; SALT
  loads once, from the root account.
