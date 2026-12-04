# Keeping the SALT look and feel

Any CSS or JavaScript written outside SALT must look and behave like SALT. That
covers a designer's sandbox now, and later program code, home page code
(Heather), and Student Lounge code (Keith). Think of SALT as the college's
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
  data) with `salt-pilot-`. Home page code uses `salt-pilot-home-` and Student
  Lounge code uses `salt-pilot-lounge-`.
- **Every CSS selector is scoped** to your own `salt-pilot-` class, or to the
  page markers in "When program code is on" below. Never restyle Canvas's own
  menus, buttons, Gradebook, Quizzes, or Modules.
- JavaScript acts only on pages that contain its own class, runs once, and
  never copies `salt.js` or `salt.css`.

## 5. Quick check before a pull request

- [ ] No hex colors, `rgb()` numbers, or fonts of my own (only `var(--salt-...)`)
- [ ] Looks right in two programs' colors (for example `salt-program-plumbing` and `salt-program-hvac`)
- [ ] Phone width and the Canvas app
- [ ] Keyboard only, visible focus, screen reader, reduced motion
- [ ] Every selector starts with my `salt-pilot-` class or my page marker

## When program code is on

When Trae or Wes turn on code for a program (`node tools/enable-program-code.js`,
see `docs/canvas-sub-account-setup.md`), its folder gets three pairs of files.
Each pair has its own owner:

| Files | Owner | Applies to |
| --- | --- | --- |
| `program.css` / `program.js` | the program's designer | that program's own `salt-pilot-` activities |
| `home-page.css` / `home-page.js` | **Heather** (any program) | course home pages: selectors start `[data-salt-pilot-page="home-page"]` |
| `student-lounge.css` / `student-lounge.js` | **Keith** (any program) | Student Lounge pages: selectors start `[data-salt-pilot-page="student-lounge"]` |

The page marker is an attribute on the page wrapper, for example
`<div class="salt-home salt-program-hvac" data-salt-pilot-page="home-page">`.
That way Heather's and Keith's code only ever reaches their own pages, even
though all three files load in the same sub-account. They may restyle SALT's
`salt-home` pieces on their pages, as long as they follow sections 1 to 4.
