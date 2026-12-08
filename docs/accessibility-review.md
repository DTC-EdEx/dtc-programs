# Accessibility review (Jodie)

Every change to a program's CSS or JavaScript (`program.css` / `program.js`)
gets an accessibility review from **Jodie Ward** before it reaches students.
Pages built only from SALT components don't need her review: SALT's
components were already checked, so the designer's own checks are enough.

Think of it like a building inspection: the designer builds, then the
inspector walks through before anyone moves in.

## The path a code change takes

```
1. Build it     in your Development folder (development/<name>/). Merge it
                yourself; it loads only in your Development sub-account.
2. Check it     yourself (checklist below), in a Development course.
3. Ask Jodie    Open a pull request that copies it into your program's
                program.css / program.js. The template asks for the Canvas
                link where Jodie can try it. GitHub notifies Jodie.
4. Jodie tests  She opens the link, tries it with a keyboard, a screen
                reader, and on a phone, then approves or asks for changes
                in the pull request.
5. Merge        After her approval the Team rules check passes. Merge it
                (your program) and it's live in that program's sub-account
                in about 10 minutes.
6. SALT? (opt.) Check "Propose for SALT" if other programs could use it.
                Trae and Wes decide whether to adopt it into DTC-Main-SALT.
                Otherwise it stays in your program only.
```

**Until Jodie has a GitHub username** in `.github/guard/people.json`, she
can't approve in GitHub. Send her the pull request link and the Canvas link
in Microsoft Teams. When she's happy, she tells Trae or Wes, and they merge.

## Checks the designer does first

Before asking Jodie, run these. Most problems are caught here.

**Automatic checkers (a few minutes)**
- [ ] **Canvas accessibility checker** on every page that uses the code.
- [ ] **UDOIT** on the course.
- [ ] A browser checker on the Canvas page: **WAVE** or **axe DevTools**
      (free browser extensions). They catch things the Canvas checker can't
      see, like buttons with no name or code-made controls.

**By hand (10 minutes; automatic checkers find only about a third of problems)**
- [ ] **Keyboard only.** Unplug the mouse (or don't touch it). Tab to every
      control, use it with Enter and Space, close pop-ups with Esc. You can
      always see where you are (a visible focus outline), and focus never
      gets stuck.
- [ ] **Screen reader.** Turn on VoiceOver (iPhone or Mac) or NVDA (free, on
      Windows). Every control says what it is and what it does ("Reveal
      answer, button").
- [ ] **Zoom to 200%** and narrow the window to phone width. Nothing is cut
      off or overlaps, and there's no sideways scrolling.
- [ ] **Never color alone.** Right or wrong, required or optional: there's
      also a word, an icon, or a shape.
- [ ] **Contrast.** Only SALT's `var(--salt-...)` colors, which already pass.
      Anything else, check with the WebAIM contrast checker (4.5:1 for text,
      3:1 for large text and icons).
- [ ] **Motion.** Animations stop when "Reduce motion" is turned on.
- [ ] **Phone and Canvas app**, as the program's "Canvas mobile app" line in
      "Program at a glance" says: *critical* means test it in the app;
      *rarely* (a computer-lab program) means a quick phone check is enough.

## What Jodie looks for

The same list, plus WCAG 2.2 AA (the accessibility standard the college
follows): headings in order, labels and instructions, error messages that
say how to fix the problem, enough time, and nothing that flashes. She may
ask for changes in the pull request; Claude can make them in a new session
("Jodie asked for these changes in pull request #...").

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
