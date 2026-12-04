# DTC EdEx — Program Pages

Course home pages, Student Lounges, and other Canvas pages for every Davis Tech program,
plus each designer's practice sandbox,
built on the shared [SALT framework](https://github.com/DTC-EdEx/DTC-Main-SALT).

Think of it like a team playbook: **SALT** is the core offense everyone runs,
and each **program folder** is that program's page of notes. The team owns the
playbook, so when someone moves on, the notes stay.

## How it fits together

**Right now, program pages are HTML only.** Designers tell Claude which
program, what the page is about, and which SALT components they'd like to use.
Claude builds the page from SALT's pre-approved components and examples, and
the designer pastes it into Canvas. Programs have no CSS or JavaScript of
their own. The team is going slowly on purpose so nothing breaks.

```
Canvas root account theme ──► SALT (DTC-Main-SALT)            every page, every sub-account
        │
        ├─ program sub-accounts ──► nothing extra               pages use SALT only
        │
        ├─ Student Lounges sub-account ──► student-lounges/     Keith's Student Lounge code
        │
        └─ designer sandbox sub-account ──► sandboxes/<name>/   that designer's practice courses only
```

Each designer also has a **sandbox**: their own Canvas sub-account plus a
folder here, where they can try new CSS and JavaScript safely. Only that
designer approves changes to it. An idea from a sandbox reaches real pages
only after the team sees it and Trae or Wes adds it to SALT.

Two designers own a shared design:

- **Keith** owns the Student Lounge design: CSS, JavaScript, and example pages
  in `student-lounges/`, loaded only in the **Student Lounges** sub-account. He
  merges his own changes.
- **Heather** owns the course home page design, which lives in SALT
  (`DTC-Main-SALT`). Trae or Wes approve her changes. She can also add or
  change the banner in any program.

Both keep the SALT look and feel, accessibility, and phone support.

Guides:

- [Program profile sessions](docs/program-profiles.md) (teach Claude about each program's students)
- [Designer sandboxes](docs/sandboxes.md)
- [Keeping the SALT look and feel](docs/salt-look-and-feel.md) (for any CSS or JavaScript written here)
- [Canvas sub-account setup](docs/canvas-sub-account-setup.md)
- [Testing SALT in Canvas Beta](docs/canvas-beta-testing.md) (optional; production is the default)
- [Banner images](docs/banners.md) (stored here so links never expire)
- [GitHub organization settings](docs/github-organization-setup.md) (owners)

## Folder layout

```
CLAUDE.md                     team rules Claude reads every session
templates/                    program and sandbox templates; paused program code
docs/                         how-to guides
programs/<program>/
    CLAUDE.md                 how this program uses Canvas (fill this in!)
    home-page/                (one file per course, e.g. tepl-1120.html)
    student-lounge/           Student Lounge (orientation course) pages
    pages/                    other pages, named by topic (e.g. shop-safety-rules.html)
    banners/                  program banner (welding.png) and course banners (tewg-1200.png)
programs/udc-programs/        UDC parent sub-account, with its 13 sub-accounts inside
sandboxes/<name>/             each designer's practice space (sandbox.css, sandbox.js, pages/)
student-lounges/              Keith's Student Lounge CSS, JavaScript and design examples
tools/enable-program-code.js  turns on CSS/JavaScript for a program (Trae or Wes)
.github/CODEOWNERS            who is notified about changes to each folder
```

## Everyday workflow

1. Open Claude Code on this repository and say which program you're working on,
   what the page is about, and which SALT components you'd like to use.
2. Claude reads the team `CLAUDE.md` and the program's `CLAUDE.md`, then builds
   or edits the page on a branch, using only SALT's pre-approved components.
3. **Preview:** paste the HTML into your sandbox course in Canvas. Check it on
   a computer and in the Canvas mobile app.
4. Run the **Canvas accessibility checker** and **UDOIT**.
5. Open a pull request and complete its checklist. The program's designer is
   automatically notified.
   - **Your own program:** merge it yourself.
   - **Home pages and home page banners:** Heather may merge in any program.
     **Student Lounge pages and `student-lounges/`:** Keith may merge.
   - **Someone else's program otherwise:** wait for that designer's approval.
   - **Your own sandbox:** only you approve and merge. Never change someone
     else's sandbox.
   - **SALT itself (DTC-Main-SALT):** Trae or Wes approves.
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

When a program changes hands, update its `CLAUDE.md`, this table,
`.github/CODEOWNERS`, and `.github/guard/people.json`.

## Ground rules

- This repository is **public** (GitHub Pages serves the program files from
  it). Never add student information.
- Changes to SALT components themselves go to
  [DTC-Main-SALT](https://github.com/DTC-EdEx/DTC-Main-SALT), straight to
  production by default, or through Canvas Beta first when someone asks.
