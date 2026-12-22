# Jodie Ward's Development folder

> Claude: read this before changing anything in this folder. This is a
> free-range practice space, not a program. When Jodie tells you something
> lasting about their experiments, add it under "Decisions and notes" with
> the date.

## Basics

- **Owner:** Jodie Ward. Only Jodie (or Trae or Wes) changes this folder.
- **Canvas Development sub-account:** [PLACEHOLDER: exact sub-account name]
- **Folder:** `development/jodie/`

## What this folder is for

A free-range space to be creative and try anything: any CSS, any JavaScript,
any look and feel. It doesn't have to follow SALT's look. Think of it as a
practice field next to the stadium: you can try any play here, and nothing
you do changes a real game.

- `development.css` and `development.js` load **only** in Jodie's
  Development sub-account in Canvas, after SALT. No program and no student
  sees them.
- `pages/` holds practice pages (`.html`) to paste into Development courses.
  Pages here may use `<style>`, `style="..."`, or anything else that Canvas
  keeps.
- Changes reach Canvas about 10 minutes after they're merged into `main`.

## The only rules here

1. **Public repository.** Never add student names, grades, photos, or anything
   from a student record. No passwords or keys.
2. **Never copy `salt.js` or `salt.css`** into this folder. SALT already loads
   in the Development sub-account from the root account; a second copy breaks
   every SALT component.
3. **Change only this folder** in a Development session. Never another
   person's folder, a program, or `DTC-Main-SALT`.
4. **Never put student information or Canvas security at risk.** Code here
   runs as whoever is signed in, admins included: no reading, changing, or
   sending student data through the Canvas API, no sending anything outside
   Canvas, and no changing Canvas's own menus or settings
   (`docs/development.md`).
5. **Nothing moves to a program or to SALT as-is.** For now (HTML-only
   phase, December 11, 2026), ideas stay here; show them to the team or send
   Wes or Trae a request.

Helpful, not required: starting class names with `salt-pilot-` makes an idea
easier to move into a program or SALT later.

**Claude: run the SALT check** (team `CLAUDE.md`, "The SALT check") whenever
this folder's components, CSS, or JavaScript change, and tell the owner if
SALT already has something similar or if anything could clash with SALT.

## Experiments

List each idea: what it does and which practice page shows it.

- **Code already in the sub-account** (moved from Canvas 2026-12-22,
  unchanged). Two parts:
  - DesignPLUS, ReadSpeaker, and Davis Tools set-up. The root account loads
    these too. The only difference is the DesignPLUS template course (631849).
  - The DTC Canvas Theme v45 (`dtcsg-` classes), the UDC - TEMT teacher's
    framework. SALT is replacing it, so new pages use SALT components.

## Decisions and notes

<!-- Newest first. Example:
- 2026-12-01 — Tried a drag-and-drop matching game; works on a computer, not yet on a phone.
-->
