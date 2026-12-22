<!--
HTML-only phase (from December 11, 2026): designers open pull requests here
for their own Development folder and for program profile notes (a program's
CLAUDE.md). Keith also saves Student Lounge pages. Other program pages,
banners, and program code are saved by Trae or Wes; send them what to save
in Teams.

The Team rules check reads this description. For any change under
programs/, fill in "About this change." For a page, also fill in the Canvas
link and tick the testing boxes. Only the person who did the testing ticks
them (Claude never ticks them for you). Editing this description runs the
check again.
-->

## About this change

**Proposed by:** <!-- the designer who built or asked for this (their name) -->

**Program:** <!-- for example Cosmetology. For a Development folder, write "Development" -->

**Kind of change:** <!-- page / home page / Student Lounge page / program notes / banner / Development folder -->

**Canvas page link:** <!-- pages and program CSS or JavaScript: the link to the page in Canvas where it was built and tested, for example https://davistech.instructure.com/courses/12345/pages/shop-safety-rules -->

**What changed and why:** <!-- one or two sentences -->

## Testing (required for pages)

<!-- How much the Canvas app matters comes from the program's "Canvas mobile
app" line in "Program at a glance" (its CLAUDE.md). -->

- [ ] Accessibility: the Canvas accessibility checker shows no issues
- [ ] Accessibility: UDOIT shows no errors
- [ ] Accessibility: it works with keyboard only (Tab, Enter, Space, Esc)
- [ ] Mobile: I checked it on a phone
- [ ] Mobile: I checked it in the Canvas app (or the program's app line says rarely)

## Every change under programs/

- [ ] No student information or personal details are in this change (no student names or stories, accommodations, grades, ID numbers, or instructor contact details beyond the program's public pages)
- [ ] Pages use SALT components and classes only (no `<script>`, `<style>`, `<link>`, or `style="..."`)

## SALT check (Development folder)

<!-- Claude fills this in for components, CSS, or JavaScript: ✅ no clashes
found, ⚠️ possible clash (what, where, fix), or ℹ️ a similar SALT component
already exists. Skip for practice pages that only use SALT components. -->

## For program CSS or JavaScript: Jodie approves, then Trae or Wes

<!-- Skip this section for pages, notes, or a Development folder. During the
HTML-only phase only Trae or Wes open these. Fill in "Canvas page link" above
so Jodie can try the component, and ask her under "Reviewers" first. -->

- **What it does and how to use it:** <!-- one or two sentences, including
  how a keyboard user operates it -->
- [ ] It follows `docs/salt-look-and-feel.md`: SALT's buttons, hover and focus states, only `var(--salt-...)` colors, `salt-pilot-` names
- [ ] I ran my checks in `docs/accessibility-review.md`: a browser extension (WAVE, axe DevTools, or Accessibility Insights), screen reader, zoom
- [ ] `node --check` passes on `program.js`

**Only when Trae or Wes move a sub-account's old code into its folder** (no
Canvas link or Jodie approval needed; leave empty for anything new):

- [ ] Existing Canvas code, moved here unchanged
