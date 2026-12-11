<!--
HTML-only phase (from December 11, 2026): designers open pull requests here
only for their own Development folder. Program folders (pages, home pages,
Student Lounge pages, banners, profile notes, program code) are saved by
Trae or Wes; send them what to save in Teams.
-->

## What changed

<!-- Which program, which page(s) or code, and why. -->

**Program:** <!-- If the program isn't yours (outside Heather's home pages and
banners or Keith's Student Lounge pages), its designer must approve. Only a
program's designer changes its program.css / program.js. -->

**Kind of change:** <!-- Development folder / (Trae or Wes) program pages, notes, or banners -->

**How much the Canvas app matters for this program:** <!-- critical / sometimes /
rarely (from "Program at a glance" in the program's CLAUDE.md) -->

## SALT check (Development folder)

<!-- Claude fills this in for components, CSS, or JavaScript: ✅ no clashes
found, ⚠️ possible clash (what, where, fix), or ℹ️ a similar SALT component
already exists. Skip for practice pages that only use SALT components. -->

## For program CSS or JavaScript: another designer reviews (paused)

<!-- Paused during the HTML-only phase. Skip this section for pages only or a Development folder. Pick another
designer under "Reviewers" on the right. They try it and approve. Questions
about accessibility: ask Jodie. -->

- **Canvas link where the reviewer can try it:** <!-- a page in your
  Development sub-account (or a practice course) that uses this code -->
- **What it does and how to use it:** <!-- one or two sentences, including
  how a keyboard user operates it -->
- [ ] It follows `docs/salt-look-and-feel.md`: SALT's buttons, hover and focus states, only `var(--salt-...)` colors, `salt-pilot-` names
- [ ] I ran my checks in `docs/accessibility-review.md`: Canvas checker, UDOIT, a browser extension (WAVE, axe DevTools, or Accessibility Insights), keyboard, screen reader, zoom
- [ ] I tried it on a phone, and in the Canvas app as the program needs
- [ ] `node --check` passes on `program.js`


## Checklist before merging

- [ ] Pages use SALT components and classes (no `<script>`, `<style>`, `<link>`, or `style="..."` in program pages)
- [ ] I previewed it in a Canvas course on a computer and a phone
- [ ] I checked it in the Canvas mobile app (required when the app is critical for this program)
- [ ] It works with keyboard only (Tab, Enter, Space, Esc)
- [ ] The Canvas accessibility checker shows no issues
- [ ] UDOIT shows no errors
- [ ] No student information is in this change
