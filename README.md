# DTC EdEx — Program Pages

Course home pages, Student Lounges, and other Canvas pages for every Davis
Tech program, built on the shared
[SALT framework](https://github.com/DTC-EdEx/DTC-Main-SALT).

Think of it like a team playbook: **SALT** is the core offense everyone runs,
and each **program folder** is that program's page of notes. The team owns the
playbook, so when someone moves on, the notes stay.

## How it fits together

**For about the next 6 months, designers create HTML only.** Designers tell
Claude which program, what the page is about, and which SALT components they'd
like to use. Claude builds the page from SALT's approved components and
examples, and the designer pastes it into Canvas. Nobody adds CSS or
JavaScript here, and no sub-account loads anything but SALT. The goal is to
get comfortable with Claude Code and GitHub first.

```
Canvas root account theme ──► SALT (DTC-Main-SALT)     every page, every sub-account
        │
        └─ every sub-account ──► nothing extra          pages use SALT only
```

- **Heather** owns the course home page design, which lives in SALT
  (`DTC-Main-SALT`). She can also add or change the banner in any program.
- **Keith** owns the Student Lounge design: HTML example pages in
  `student-lounges/`. He merges his own changes.
- **Changes to SALT's CSS or JavaScript, and accent colors,** are requests to
  Trae in Microsoft Teams, with a link to the Canvas page, a description, and
  a screenshot. Trae or Wes make them.

Guides:

- [Program profiles](docs/program-profiles.md) (teach Claude about each program's students)
- [Banner images](docs/banners.md) (stored here so links never expire)
- [Canvas sub-account setup](docs/canvas-sub-account-setup.md)
- [Testing SALT in Canvas Beta](docs/canvas-beta-testing.md) (Trae or Wes)
- [GitHub organization settings](docs/github-organization-setup.md) (owners)

## Folder layout

```
CLAUDE.md                     team rules Claude reads every session
templates/                    the program CLAUDE.md template
docs/                         how-to guides
programs/<program>/
    CLAUDE.md                 the program's profile: how it uses Canvas, its students, preferences
    home-page/                (one file per course, e.g. tepl-1120.html)
    student-lounge/           Student Lounge (orientation course) pages
    pages/                    other pages, named by topic (e.g. shop-safety-rules.html)
    banners/                  program banner (welding.png) and course banners (tewg-1200.png)
programs/udc-programs/        UDC parent sub-account, with its 13 sub-accounts inside
student-lounges/              Keith's Student Lounge design (HTML examples) and lounge banners
.github/CODEOWNERS            who is notified about changes to each folder
.github/guard/                the Team rules check (HTML only; who may change what)
```

## Everyday workflow

1. Open Claude Code on this repository and say which program you're working on,
   what the page is about, and which SALT components you'd like to use.
2. Claude reads the team `CLAUDE.md` and the program's `CLAUDE.md`, then builds
   or edits the page on a branch, using only SALT's approved components.
3. **Preview:** paste the HTML into a practice course in Canvas. Check it on
   a computer and in the Canvas mobile app.
4. Run the **Canvas accessibility checker** and **UDOIT**.
5. Open a pull request and complete its checklist. The program's designer is
   automatically notified.
   - **Your own program:** merge it yourself.
   - **Home pages and home page banners:** Heather may merge in any program.
     **Student Lounge pages and `student-lounges/`:** Keith may merge.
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

When a program changes hands, update its `CLAUDE.md`, this table, and
`.github/CODEOWNERS`.

## Ground rules

- This repository is **public** (GitHub Pages serves the program files from
  it). Never add student information.
- Changes to SALT itself (CSS, JavaScript, colors) are made by Trae or Wes in
  [DTC-Main-SALT](https://github.com/DTC-EdEx/DTC-Main-SALT). Designers send
  requests to Trae in Microsoft Teams.
