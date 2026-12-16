# Program profile sessions

Each program gets one Claude Code session that's just for getting to know it:
who the students are, where and how they learn, and what instructors want on
their pages. Claude saves what it learns in the program's `CLAUDE.md`: the
quick checklist **"Program at a glance"** (computer lab or shop, hybrid or
online, younger or working-adult students, phones or computers, how much the
Canvas app matters, lab-heavy, lots of images, help memorizing, ...), plus
**"Students and how the program works"** and **"Page preferences."** Every
later session, for any designer, reads it first.

Think of it like the notes a substitute teacher leaves for the next one:
whoever builds the next page starts already knowing the class.

## Before the session

- Talk with the program's lead instructor if you can. Their answers matter
  most.
- If you can, have the program's current Canvas pages handy and watch a
  student use Canvas on the shop floor, in the lab, or wherever they learn.

## Running the session

1. Start a Claude Code session with `dtc-programs` (add `DTC-Main-SALT` too
   if you'll build pages afterward).
2. Say: **"This is a program profile session for <program>."**
3. Claude asks the questions below **a few at a time**, in plain language.
   Answer in your own words. "I don't know yet" is fine; Claude leaves a
   `[PLACEHOLDER]`.
4. Claude reads its notes back to you, fixes anything you correct, saves them
   in the program's `CLAUDE.md`, and opens a pull request. Merge it yourself
   if it's your program. For someone else's program, that program's designer
   approves it first. (This works during the HTML-only phase too.)

**Why this matters:** when a designer moves to other programs or leaves the
college, the next person starts with everything the team learned: how the
program uses Canvas, who its students are, and what its teachers and
students prefer. Months of relearning become one read.

You can run another session any time things change. Claude updates the
profile and adds a dated line under "Decisions and notes."

**You don't have to run a profile session to build the profile.** In every
session, Claude notices lasting information about the program (from what you
say or from pages you share) and saves it in the profile on its own. It tells
you in one line what it saved, and the change is in the same pull request,
so you can correct it before you merge. A profile session is just the
fastest way to fill in a new program.

## Questions Claude asks

**Where and how students learn**
- Where does learning happen: a computer lab, a classroom lecture, a shop,
  lab, or clinical floor, online at home, or at a job site?
- Is it on-campus, hybrid, or online? Self-paced and open-entry, or a cohort
  on a set schedule?
- How much time is in Canvas, and how much is hands-on practice?

**How students reach Canvas**
- Mostly on a phone, a computer, or both? When in their day?
- Is Wi-Fi spotty where they are? Are their hands busy or gloved?

**Who the students are** (in general, never one student)
- Working adults, high school students, career changers, English learners?
- How comfortable are they with computers?
- What helps them succeed? What trips them up?

**How much the Canvas app matters**
- Do students use the Canvas mobile app daily, sometimes, or rarely (for
  example, a computer-lab program)? This decides how much mobile testing each
  page and activity needs.

**What pages need**
- Is the program very lab or shop heavy?
- Do pages need lots of images or diagrams? Video?
- Do students need help memorizing terms, parts, steps, or codes?

**Page preferences**
- Drop-downs, tabs, and flip cards hide content until clicked. Fine, use
  sparingly, or avoid?
- Short pages or one long page? Checklists? Lots of pictures?
- What must students find on the home page in the first 10 seconds?
- Anything instructors or students have asked to avoid?

## What Claude does with it

- Fits every page to the profile. For example, a program that avoids
  drop-downs gets pages with everything shown, a mostly-phone program gets
  short sections with the most important thing first, a program that needs
  help memorizing gets flip cards, term practice, and sorting games, and a
  lab-heavy program gets checklists and step-by-step procedures.
- Sets the mobile testing reminder: "critical" means every page and every
  bit of program code is checked in the Canvas app; "rarely" means a quick
  phone check is enough.
- Uses SALT's components first. If a preference needs something SALT doesn't
  have, the program's designer can build it as program code (accessible,
  SALT look, approved by another designer; see `docs/accessibility-review.md`) or ask
  Trae for a SALT change.
- Never saves personal information: no student names, a particular
  student's story, accommodations, grades, or anything from a student
  record. It turns these into general statements ("some students struggle
  with logging in") or leaves them out. This repository is public.
