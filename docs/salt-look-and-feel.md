# Keeping the SALT look and feel

> **Paused for now (December 11, 2026).** Designers build HTML only for the
> next few months, so no one writes program CSS or JavaScript. This page is
> kept in case program code comes back. Page checks still apply to every
> page, and designers use these checks to test a new component before
> proposing it for SALT (see "Proposing a new SALT component" in `CLAUDE.md`).

Any CSS or JavaScript written for Canvas must look and behave like SALT. That
covers each program's code (`program.css` / `program.js`), Wes's Student
Lounge code, and changes to SALT itself. The one exception is Development
folders, which are free range (`docs/development.md`). Think of SALT as the college's
uniform: you can add a patch for your program, but it's still the same uniform.
Claude follows this page whenever it writes code in this repository.

## 1. Use SALT's settings, never your own values

SALT stores its colors and shapes as **variables**: named settings that change
automatically with each page's `salt-program-` class. Using them means new code
picks up every program's colors with no extra work, and stays readable.

| Use this | For | Not this |
| --- | --- | --- |
| `var(--salt-primary)`, `--salt-primary-dark`, `--salt-primary-darker`, `--salt-primary-bright` | main color: headings, borders, buttons | a hex code like `#144992` |
| `var(--salt-secondary)`, `--salt-secondary-dark`, `--salt-secondary-light`, `--salt-secondary-pale` | the program's accent | a second brand color you picked |
| `var(--salt-pale)`, `--salt-light`, `--salt-surface-soft` | soft backgrounds and panels | light grays or tints you mixed |
| `var(--salt-gray)`, `--salt-gray-light`, `--salt-gray-mid`, `--salt-gray-strong` | dividers, quiet borders | `#ccc`, `#ddd`, ... |
| `var(--salt-text)`, `--salt-text-muted`, `var(--salt-white)` | text and text on color | `black`, `#333`, `white` |
| `var(--salt-error)`, `--salt-error-dark`, `--salt-error-pale` | errors and warnings only | red you picked |
| `rgba(var(--salt-primary-rgb), 0.15)` (also `--salt-secondary-rgb`, `--salt-text-rgb`) | see-through tints and shadows | `rgba(20, 73, 146, .15)` |
| `var(--salt-radius)` (10px), `var(--salt-radius-small)` (7px) | rounded corners | other corner sizes |
| `font-family: inherit` | all text | a new font |

The current list of variables is the `:root` block near the top of `salt.css`
in `DTC-EdEx/DTC-Main-SALT`. If a variable is missing there, ask Trae or Wes to
add it to SALT rather than inventing a color.

## 2. Reuse before you build

- **Start from an existing SALT component** in the showcase
  (`examples/salt-component-showcase.html` in DTC-Main-SALT). New code should
  add to a SALT component, not rebuild one that looks a little different.
- Match SALT's feel: soft shadows (`0 2px 8px rgba(0, 0, 0, 0.06)` resting,
  up to `0 9px 22px rgba(0, 0, 0, 0.16)` when lifted), gentle 0.2s
  transitions, generous padding, and headings in the primary color.
- Phones first: check at SALT's widths (900px, 600px, 480px) and in the
  Canvas app.

## 3. Accessibility is part of the look

- Text contrast at least 4.5:1 (3:1 for large text and icons). SALT's colors
  already pass; your own wouldn't be checked.
- Visible focus: reuse SALT's outline,
  `outline: 3px solid rgba(var(--salt-primary-rgb), 0.4); outline-offset: 3px;`.
- Works with keyboard only (Tab, Enter, Space, Esc) and has screen-reader
  labels. Canvas removes `<button>` and `<input>` from pages, so author with
  `<div>`/`<span>` and let JavaScript make them real controls, like SALT does.
- Never color alone: pair color with text, an icon, or a shape.
- Respect `@media (prefers-reduced-motion: reduce)`: turn animations off.

## 4. Stay in your lane

- **Prefix everything you add** (classes, `data-` attributes, saved browser
  data) with `salt-pilot-`. Student Lounge code uses `salt-pilot-lounge-`.
  The prefix keeps programs from colliding with SALT, and lets an idea move
  into SALT later just by renaming `salt-pilot-` to `salt-`.
- **Every CSS selector is scoped** to your own `salt-pilot-` class (Student
  Lounge code may also restyle SALT classes such as `.salt-home`). Never
  restyle Canvas's own menus, buttons, Gradebook, Quizzes, or Modules.
- JavaScript acts only on pages that contain its own class, runs once, and
  never copies `salt.js` or `salt.css`.

## 5. Quick check before a pull request

- [ ] No hex colors, `rgb()` numbers, or fonts of my own (only `var(--salt-...)`)
- [ ] Looks right in two programs' colors (for example `salt-program-plumbing` and `salt-program-hvac`)
- [ ] Phone width and the Canvas app
- [ ] Keyboard only, visible focus, screen reader, reduced motion
- [ ] Every selector starts with my `salt-pilot-` class (or, in Student Lounge code, a SALT class)

## 6. Check it, then get Jodie's approval, then Trae's or Wes's

Only the program's designer changes its code. Run the checks in
[accessibility-review.md](accessibility-review.md) yourself, put the Canvas
link in the pull request, and ask Jodie to review it. After she approves,
Trae or Wes approves. Questions along the way: ask Jodie.

## Who writes code where

| Code | Where it lives | Loads in | Who approves |
| --- | --- | --- | --- |
| A program's code | `programs/<program>/program.css` and `program.js` | that program's sub-account | Only its **designer** changes it; **Jodie** approves, then **Trae or Wes**; the designer merges |
| Student Lounge design and code | `student-lounges/` here | the **Student Lounges** sub-account | **Wes** |
| Course home page design | `salt.css` / `salt.js` and `examples/home-page-*.html` in `DTC-Main-SALT` | every course | **Heather** designs; **Trae or Wes** approve |
| SALT itself | `DTC-Main-SALT` | every Canvas page | **Trae or Wes** |
| Experiments (free range, this page doesn't apply) | `development/<name>/` here | that person's Development sub-account | the owner |

Every row except Development follows this page. Heather's and anyone else's SALT changes also
follow SALT's own rules (`CLAUDE.md` in `DTC-Main-SALT`).
