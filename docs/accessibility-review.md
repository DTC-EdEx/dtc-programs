# Accessibility checks (every designer)

> **Paused for now (December 11, 2026).** Designers build HTML only for the
> next few months, so no one writes program CSS or JavaScript. This page is
> kept in case program code comes back. Page checks still apply to every
> page, and designers use these checks to test a new component before
> proposing it for SALT (see "Proposing a new SALT component" in `CLAUDE.md`).

*Updated December 9, 2026.*

**Designers check their own pages and code for accessibility and phones.
Another designer approves every program CSS or JavaScript change. Jodie
Ward is the team's accessibility expert: ask her whenever you're unsure.**

Think of it like a kitchen: each cook tastes their own dish, a second cook
tastes it before it goes out, and Jodie is the chef you call over when
something seems off. She teaches and helps; she doesn't have to taste every
plate.

## Who does what

| Who | What they do |
| --- | --- |
| **The program's designer** | Builds the pages and the program's `program.css` / `program.js` (only their own programs). Runs every check below before asking for a review. |
| **Another designer** (any team member except the author) | Reviews and approves program code changes. Opens the Canvas link and tries it, by keyboard and on a phone. |
| **Jodie Ward** | Answers questions. **Approves every change to SALT** (since December 16, 2026), because SALT runs on every page at the college. |
| **Trae or Wes** | Decide whether to adopt a SALT proposal, and write or approve every SALT change along with Jodie. |

Pages built only from SALT components need no reviewer: SALT's components
were already checked, so the designer's own checks are enough.

## When to ask Jodie

Ask her (in Teams, or tag her in the pull request) when:

- you're building something **interactive that SALT doesn't already have**
  (a game, a tab set, a pop-up, anything that moves or changes);
- you **aren't sure** whether something passes;
- you and your reviewer **disagree**;
- you **propose code for SALT** (she reviews every proposal).

Asking is never a bother. That's what her role is for now.

## The path a code change takes

```
1. Build it      in your Development folder (development/<name>/). It loads
                 only in your Development sub-account.
2. Check it      yourself, with the checklist below, in a Development course.
3. Pull request  Copy it into your program's program.css / program.js. Fill
                 in the template, with the Canvas link where a reviewer can
                 try it. Under "Reviewers", pick another designer.
4. Review        The other designer opens the link, tries it by keyboard and
                 on a phone, and approves or asks for changes.
5. Merge         After their approval the Team rules check passes. Merge it,
                 and it's live in your program's sub-account in about 10
                 minutes.
6. SALT? (opt.)  Check "Propose for SALT" if other programs could use it.
                 Jodie reviews it, then Trae and Wes decide.
```

Only a program's designer (or backup designer) can change its
`program.css` / `program.js`. The Team rules check blocks anyone else.

**Until people have GitHub usernames** in `.github/guard/people.json`, they
can't approve in GitHub. The reviewer checks the change and tells Trae or
Wes in Microsoft Teams, and Trae or Wes merge it.

## Tools (all free)

The Canvas accessibility checker and UDOIT only look at what's saved in the
page's HTML. They can't see what `program.js` adds after the page loads, like
a button made from a `<div>`. A browser extension checks the page as students
actually get it. Use **one** of these on the real Canvas page:

| Tool | What it's best at |
| --- | --- |
| **WAVE** (WebAIM; Chrome, Edge, Firefox) | The easiest to start with. Puts icons right on the page where each problem is. Good for missing alt text, headings out of order, and contrast. |
| **axe DevTools** (Deque; Chrome, Edge, Firefox) | Few false alarms. Opens inside the browser's developer tools (right-click → Inspect → "axe DevTools" tab) and explains how to fix each issue. Best for code-made controls. |
| **Accessibility Insights for Web** (Microsoft; Chrome, Edge) | **FastPass** runs an automatic check, and **Tab stops** draws the keyboard path on the page with numbered circles, so you can see whether focus skips or gets stuck. |

Also useful:

- **Screen readers:** NVDA (Windows), VoiceOver (built into Mac and iPhone),
  and TalkBack (built into Android).
- **Contrast:** the WebAIM Contrast Checker website, or the free Colour
  Contrast Analyser app, which has an eyedropper for any color on screen.
- **Lighthouse**, built into Chrome (right-click → Inspect → Lighthouse), runs
  a quick accessibility score. It uses the same rules as axe.

**Tip for Canvas:** these tools check the whole Canvas screen, including
Canvas's own menus. Only fix issues inside the page content. Report problems
in Canvas itself to Trae.

Automatic tools find only about a third of problems. The checks by hand
below find the rest.

## The designer's checks

**Automatic (a few minutes)**
- [ ] **Canvas accessibility checker** on every page that uses the code.
- [ ] **UDOIT** on the course.
- [ ] **WAVE, axe DevTools, or Accessibility Insights** on the Canvas page.

**By hand (about 10 minutes)**
- [ ] **Keyboard only.** Don't touch the mouse. Tab to every control, use it
      with Enter and Space, close pop-ups with Esc. You can always see where
      you are (a visible focus outline), and focus never gets stuck.
- [ ] **Screen reader.** Every control says what it is and what it does
      ("Reveal answer, button").
- [ ] **Zoom to 200%** and narrow the window to phone width. Nothing is cut
      off or overlaps, and there's no sideways scrolling.
- [ ] **Never color alone.** Right or wrong, required or optional: there's
      also a word, an icon, or a shape.
- [ ] **Contrast.** Only SALT's `var(--salt-...)` colors, which already pass.
      Anything else: 4.5:1 for text, 3:1 for large text and icons.
- [ ] **Motion.** Animations stop when "Reduce motion" is turned on.
- [ ] **Phone and Canvas app**, as the program's "Canvas mobile app" line in
      "Program at a glance" says: *critical* means test it in the app;
      *rarely* (a computer-lab program) means a quick phone check is enough.
- [ ] **SALT look and feel** (`docs/salt-look-and-feel.md`): buttons, hover
      and focus states, corners, and colors match SALT's, and it's clear how
      to use it without instructions.

## What the reviewing designer checks

Reviewing should take about 15 minutes. Don't just read the code: try it.

1. Open the **Canvas link** in the pull request.
2. Use it **by keyboard only**. Can you reach and use everything, and see
   where you are?
3. Open it **on your phone** (and in the Canvas app if the program says
   *critical*).
4. Run **one browser extension** (above) on the page.
5. Does it **look and act like SALT**? Would a student know what to do?
6. Are the template's checkboxes **really done**? Only the program's own
   files changed?

Then **Approve**, or **Request changes** with what you found. Unsure? Ask
Jodie before approving. Claude can make requested changes in a new session
("the reviewer asked for these changes in pull request #...").

## Tips that make every design more accessible

- **Start from a SALT component.** It's already keyboard-ready and tested.
  Change as little as possible.
- **Real controls.** Canvas strips `<button>` from pages, so the code must
  give every clickable `<div>` or `<span>` a button role, a name, and
  keyboard support. SALT's `salt.js` shows how.
- **Plain language** helps everyone: screen-reader users, English learners,
  and students reading on a phone in a shop.
- **Test with a real student** when you can. Ten minutes watching one
  student use the page shows more than any checker.
