/* =========================================================
   Stacie Gallagher's Development folder — JavaScript
   Loads ONLY in Stacie's Canvas Development sub-account (and its courses),
   in browsers and the Canvas app, after the main SALT theme. Free range.
   Never copy salt.js (or any part of it) into this file.
   See development/stacie/CLAUDE.md for the few rules.
   Holds the Faculty Development Program (FDP) code that was already in the
   Canvas sub-account theme, moved here on 2026-12-22 with no code changes.
   GitHub is now the source: change it here, not in the Canvas Theme Editor.
   ========================================================= */

/* ==========================================================================
   Faculty Development Program (FDP) — Canvas Interactions
   Upload via: Admin > Themes > (theme) > Upload > JavaScript file
   (Optional: also upload to the "Canvas Mobile App" JavaScript slot.)

   If your theme already has a custom JS file, paste this whole file at the
   END of that file instead (Canvas allows only one JS file per theme).

   Only content inside <div class="fdp"> ... </div> is touched.
   Canvas strips <script>, <button>, <input> and event attributes from page
   HTML, so authors write plain <div>/<p>/<h3> markup with fdp- classes and
   this file builds the accessible controls at runtime.

   Components: accordion, tabs, carousel, flip cards, knowledge check
   (single / multi-select), scenario, sorting / matching activity,
   click-to-reveal, continue gate.
   ========================================================================== */
(function () {
  'use strict';

  if (window.__fdpLoaded) { return; }
  window.__fdpLoaded = true;

  var uid = 0;
  function nextId(prefix) { uid += 1; return 'fdp-' + prefix + '-' + uid; }

  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function kids(el, cls) {
    return Array.prototype.filter.call(el.children, function (c) { return c.classList.contains(cls); });
  }

  function button(text, cls) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls || 'fdp-btn';
    b.textContent = text;
    return b;
  }

  function claim(el) {
    if (el.classList.contains('fdp-ready')) { return false; }
    el.classList.add('fdp-ready');
    return true;
  }

  function cleanText(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }

  /* ---------------- Accordion ----------------
     <div class="fdp-accordion [fdp-acc-single] [fdp-acc-expandall]">
       <div class="fdp-acc-item [fdp-open]">
         <h3 class="fdp-acc-header">Title</h3>
         <div class="fdp-acc-panel"> ...content... </div>
       </div>
     </div>                                                        */
  function initAccordion(acc) {
    if (!claim(acc)) { return; }
    var items = kids(acc, 'fdp-acc-item');
    var single = acc.classList.contains('fdp-acc-single');
    var api = [];

    items.forEach(function (item) {
      var header = item.querySelector('.fdp-acc-header');
      var panel = item.querySelector('.fdp-acc-panel');
      if (!header || !panel) { return; }

      var trigger = button('', 'fdp-acc-trigger');
      var label = document.createElement('span');
      while (header.firstChild) { label.appendChild(header.firstChild); }
      var icon = document.createElement('span');
      icon.className = 'fdp-acc-icon';
      icon.setAttribute('aria-hidden', 'true');
      trigger.appendChild(label);
      trigger.appendChild(icon);
      header.appendChild(trigger);

      var clip = document.createElement('div');
      clip.className = 'fdp-acc-clip';
      var body = document.createElement('div');
      body.className = 'fdp-acc-body';
      while (panel.firstChild) { body.appendChild(panel.firstChild); }
      clip.appendChild(body);
      panel.appendChild(clip);

      trigger.id = nextId('acc-btn');
      panel.id = nextId('acc-panel');
      trigger.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', trigger.id);

      function set(open) {
        item.classList.toggle('fdp-open', open);
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) { panel.removeAttribute('inert'); } else { panel.setAttribute('inert', ''); }
      }
      set(item.classList.contains('fdp-open'));

      trigger.addEventListener('click', function () {
        var willOpen = !item.classList.contains('fdp-open');
        if (willOpen && single) { api.forEach(function (o) { if (o.item !== item) { o.set(false); } }); }
        set(willOpen);
        updateToggleAll();
      });
      api.push({ item: item, set: set });
    });

    var toggleAll = null;
    function updateToggleAll() {
      if (!toggleAll) { return; }
      var allOpen = api.every(function (o) { return o.item.classList.contains('fdp-open'); });
      toggleAll.textContent = allOpen ? 'Collapse all' : 'Expand all';
    }
    if (acc.classList.contains('fdp-acc-expandall') && !single && api.length > 1) {
      var tools = document.createElement('div');
      tools.className = 'fdp-acc-tools';
      toggleAll = button('Expand all', 'fdp-btn fdp-btn-ghost');
      toggleAll.addEventListener('click', function () {
        var allOpen = api.every(function (o) { return o.item.classList.contains('fdp-open'); });
        api.forEach(function (o) { o.set(!allOpen); });
        updateToggleAll();
      });
      tools.appendChild(toggleAll);
      acc.insertBefore(tools, acc.firstChild);
      updateToggleAll();
    }
  }

  /* ---------------- Tabs ----------------
     <div class="fdp-tabs">
       <div class="fdp-tab">
         <h3 class="fdp-tab-title">Tab name</h3>
         ...content...
       </div>
     </div>                                                        */
  function initTabs(wrap) {
    if (!claim(wrap)) { return; }
    var panels = kids(wrap, 'fdp-tab');
    if (!panels.length) { return; }
    var list = document.createElement('div');
    list.className = 'fdp-tablist';
    list.setAttribute('role', 'tablist');
    var tabs = [];

    panels.forEach(function (panel, i) {
      var title = panel.querySelector('.fdp-tab-title');
      var tab = button(title ? cleanText(title) : 'Tab ' + (i + 1), 'fdp-tab-btn');
      tab.setAttribute('role', 'tab');
      tab.id = nextId('tab');
      panel.id = nextId('tabpanel');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.setAttribute('tabindex', '0');
      tab.addEventListener('click', function () { select(i, false); });
      tab.addEventListener('keydown', function (e) {
        var n = tabs.length, to = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { to = (i + 1) % n; }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { to = (i - 1 + n) % n; }
        else if (e.key === 'Home') { to = 0; }
        else if (e.key === 'End') { to = n - 1; }
        if (to !== null) { e.preventDefault(); select(to, true); }
      });
      list.appendChild(tab);
      tabs.push(tab);
    });
    wrap.insertBefore(list, wrap.firstChild);

    function select(idx, focus) {
      tabs.forEach(function (t, j) {
        var on = j === idx;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
        panels[j].hidden = !on;
      });
      if (focus) { tabs[idx].focus(); }
    }
    select(0, false);
  }

  /* ---------------- Carousel ----------------
     <div class="fdp-carousel">
       <div class="fdp-slide"> ...content... </div>
       <div class="fdp-slide"> ...content... </div>
     </div>                                                        */
  function initCarousel(car) {
    if (!claim(car)) { return; }
    var slides = kids(car, 'fdp-slide');
    if (slides.length < 2) { return; }
    var n = slides.length, current = 0;

    var heading = car.querySelector('.fdp-carousel-title');
    car.setAttribute('role', 'region');
    car.setAttribute('aria-roledescription', 'carousel');
    car.setAttribute('aria-label', heading ? cleanText(heading) : 'Slides');

    var track = document.createElement('div');
    track.className = 'fdp-carousel-track';
    slides.forEach(function (s, i) {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' of ' + n);
      track.appendChild(s);
    });

    var nav = document.createElement('div');
    nav.className = 'fdp-carousel-nav';
    var prev = button('\u2190 Back', 'fdp-btn fdp-btn-ghost');
    var next = button('Next \u2192', 'fdp-btn');
    prev.setAttribute('aria-label', 'Previous slide');
    next.setAttribute('aria-label', 'Next slide');
    var dots = document.createElement('div');
    dots.className = 'fdp-carousel-dots';
    var dotBtns = slides.map(function (s, i) {
      var d = button('', 'fdp-dot');
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', function () { go(i, true); });
      dots.appendChild(d);
      return d;
    });
    var count = document.createElement('div');
    count.className = 'fdp-carousel-count';
    count.setAttribute('aria-live', 'polite');
    count.setAttribute('aria-atomic', 'true');

    nav.appendChild(prev);
    nav.appendChild(dots);
    nav.appendChild(next);
    nav.appendChild(count);
    car.appendChild(track);
    car.appendChild(nav);

    prev.addEventListener('click', function () { go(current - 1, false); });
    next.addEventListener('click', function () { go(current + 1, false); });
    track.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input, textarea, select')) { return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1, true); }
    });

    // Swipe support on touch screens
    var startX = null;
    track.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (startX === null) { return; }
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) { go(current + (dx < 0 ? 1 : -1), false); }
      startX = null;
    });

    function go(i, focusSlide) {
      if (i < 0 || i >= n) { return; }
      current = i;
      slides.forEach(function (s, j) { s.hidden = j !== i; });
      dotBtns.forEach(function (d, j) {
        if (j === i) { d.setAttribute('aria-current', 'true'); } else { d.removeAttribute('aria-current'); }
      });
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
      count.textContent = 'Slide ' + (i + 1) + ' of ' + n;
      if (focusSlide) {
        slides[i].setAttribute('tabindex', '-1');
        slides[i].focus({ preventScroll: true });
      }
    }
    go(0, false);
  }

  /* ---------------- Flip cards ----------------
     <div class="fdp-flipcards">
       <div class="fdp-flipcard">
         <div class="fdp-flip-front"> ...front... </div>
         <div class="fdp-flip-back"> ...back... </div>
       </div>
     </div>                                                        */
  function initFlipcard(card) {
    if (!claim(card)) { return; }
    var front = card.querySelector('.fdp-flip-front');
    var back = card.querySelector('.fdp-flip-back');
    if (!front || !back) { return; }

    var inner = document.createElement('div');
    inner.className = 'fdp-flip-inner';
    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    var hintF = document.createElement('span');
    hintF.className = 'fdp-flip-hint';
    hintF.setAttribute('aria-hidden', 'true');
    hintF.textContent = '\u21BB Select to flip';
    front.appendChild(hintF);
    var hintB = hintF.cloneNode(true);
    hintB.textContent = '\u21BB Flip back';
    back.appendChild(hintB);

    var label = cleanText(front.querySelector('h3, h4, h5, strong') || front).replace(/\u21BB.*$/, '').trim();
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', label + ' \u2014 flip card');

    var live = document.createElement('div');
    live.className = 'fdp-sr-only';
    live.setAttribute('aria-live', 'polite');
    card.parentNode.insertBefore(live, card.nextSibling);

    function set(flipped) {
      card.classList.toggle('fdp-flipped', flipped);
      card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      front.setAttribute('aria-hidden', flipped ? 'true' : 'false');
      back.setAttribute('aria-hidden', flipped ? 'false' : 'true');
      live.textContent = flipped ? cleanText(back).replace(/\u21BB.*$/, '') : '';
    }
    set(false);

    function toggle(e) {
      if (e && e.target && e.target.closest && e.target.closest('a')) { return; }
      set(!card.classList.contains('fdp-flipped'));
    }
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  }

  /* ---------------- Knowledge check / Scenario ----------------
     <div class="fdp-kc [fdp-kc-multi] [fdp-scenario]">
       <p class="fdp-kc-question">Question?</p>
       <div class="fdp-kc-option fdp-correct">
         <p class="fdp-kc-choice">Answer text</p>
         <p class="fdp-kc-feedback">Why this is right/wrong</p>
       </div>
       ...more options...
       <div class="fdp-kc-explain">(optional) shown after a correct answer</div>
     </div>
     - Mark every right answer with fdp-correct. Two or more = multi-select.
     - fdp-scenario: softer wording; learner can explore every choice.     */
  function initKC(kc) {
    if (!claim(kc)) { return; }
    var options = kids(kc, 'fdp-kc-option');
    if (!options.length) { return; }
    var scenario = kc.classList.contains('fdp-scenario');
    var correctCount = options.filter(function (o) { return o.classList.contains('fdp-correct'); }).length;
    var multi = kc.classList.contains('fdp-kc-multi') || correctCount > 1;
    var explain = kids(kc, 'fdp-kc-explain')[0] || null;
    var question = kc.querySelector('.fdp-kc-question');

    if (!kc.querySelector('.fdp-kc-label')) {
      var tag = document.createElement('span');
      tag.className = 'fdp-kc-label';
      tag.textContent = scenario ? 'Scenario' : 'Knowledge Check';
      kc.insertBefore(tag, kc.firstChild);
    }
    if (question) { question.id = question.id || nextId('kc-q'); }
    if (multi && !scenario && !kc.querySelector('.fdp-kc-hint')) {
      var hint = document.createElement('p');
      hint.className = 'fdp-kc-hint';
      hint.textContent = 'Select all that apply.';
      if (question) { question.parentNode.insertBefore(hint, question.nextSibling); }
    }

    var group = document.createElement('div');
    group.className = 'fdp-kc-options';
    group.setAttribute('role', multi ? 'group' : 'radiogroup');
    if (question) { group.setAttribute('aria-labelledby', question.id); }
    options[0].parentNode.insertBefore(group, options[0]);
    options.forEach(function (o) { group.appendChild(o); });

    var actions = document.createElement('div');
    actions.className = 'fdp-kc-actions';
    var submit = button(scenario ? 'Choose this approach' : 'Check answer', 'fdp-btn');
    var retry = button(scenario ? 'Explore another choice' : 'Try again', 'fdp-btn fdp-btn-ghost');
    var show = button('Show answer', 'fdp-btn fdp-btn-ghost');
    retry.hidden = true; show.hidden = true;
    actions.appendChild(submit); actions.appendChild(retry); actions.appendChild(show);
    var result = document.createElement('div');
    result.className = 'fdp-kc-result';
    result.setAttribute('role', 'status');
    result.setAttribute('aria-live', 'polite');
    group.parentNode.insertBefore(actions, group.nextSibling);
    actions.parentNode.insertBefore(result, actions.nextSibling);

    var answered = false;

    function choiceText(o) {
      var clone = (o.querySelector('.fdp-kc-choice') || o).cloneNode(true);
      qsa('.fdp-kc-feedback, .fdp-kc-tag', clone).forEach(function (f) { f.remove(); });
      return cleanText(clone);
    }
    function feedbackNode(o) {
      var f = o.querySelector('.fdp-kc-feedback');
      if (!f) { return null; }
      var d = document.createElement('div');
      d.innerHTML = f.innerHTML;
      return d;
    }
    function selected() { return options.filter(function (o) { return o.getAttribute('aria-checked') === 'true'; }); }
    function syncSubmit() { submit.disabled = selected().length === 0; }

    function setChecked(o, on) { o.setAttribute('aria-checked', on ? 'true' : 'false'); }

    options.forEach(function (o, i) {
      o.setAttribute('role', multi ? 'checkbox' : 'radio');
      setChecked(o, false);
      o.setAttribute('tabindex', multi || i === 0 ? '0' : '-1');

      function pick() {
        if (answered) { return; }
        if (multi) {
          setChecked(o, o.getAttribute('aria-checked') !== 'true');
        } else {
          options.forEach(function (x) { setChecked(x, x === o); x.setAttribute('tabindex', x === o ? '0' : '-1'); });
        }
        syncSubmit();
      }
      o.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('a')) { return; }
        pick();
      });
      o.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pick(); return; }
        if (multi || answered) { return; }
        var to = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { to = (i + 1) % options.length; }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { to = (i - 1 + options.length) % options.length; }
        if (to !== null) { e.preventDefault(); options[to].focus(); options[to].click(); }
      });
    });
    syncSubmit();

    function tagOption(o, right) {
      o.classList.add(right ? 'fdp-is-right' : 'fdp-is-wrong');
      var t = document.createElement('span');
      t.className = 'fdp-kc-tag';
      t.textContent = scenario ? (right ? 'Strong choice' : 'Reconsider') : (right ? 'Correct' : 'Incorrect');
      var target = o.querySelector('.fdp-kc-choice') || o;
      target.appendChild(t);
    }

    function lock(on) {
      answered = on;
      kc.classList.toggle('fdp-answered', on);
      options.forEach(function (o) { o.setAttribute('aria-disabled', on ? 'true' : 'false'); });
    }

    function renderResult(kind, title, nodes) {
      result.className = 'fdp-kc-result fdp-result-' + kind;
      result.innerHTML = '';
      var h = document.createElement('span');
      h.className = 'fdp-kc-result-title';
      h.textContent = title;
      result.appendChild(h);
      nodes.forEach(function (n) { if (n) { result.appendChild(n); } });
    }

    submit.addEventListener('click', function () {
      var picks = selected();
      if (!picks.length) { return; }
      lock(true);
      var allRight;
      if (multi) {
        allRight = options.every(function (o) {
          return o.classList.contains('fdp-correct') === (o.getAttribute('aria-checked') === 'true');
        });
      } else {
        allRight = picks[0].classList.contains('fdp-correct');
      }

      var nodes = [];
      if (multi) {
        // Mark every option so learners see the full picture, with each option's feedback
        var ul = document.createElement('ul');
        options.forEach(function (o) {
          var isC = o.classList.contains('fdp-correct');
          var chosen = o.getAttribute('aria-checked') === 'true';
          if (allRight || chosen) { tagOption(o, isC); }
          var fb = feedbackNode(o);
          if (fb && (allRight || chosen)) {
            var li = document.createElement('li');
            var s = document.createElement('strong');
            s.textContent = choiceText(o) + ': ';
            li.appendChild(s);
            li.appendChild(document.createTextNode(cleanText(fb)));
            ul.appendChild(li);
          }
        });
        if (ul.children.length) { nodes.push(ul); }
      } else {
        tagOption(picks[0], allRight);
        nodes.push(feedbackNode(picks[0]));
      }
      if (allRight && explain) {
        var ex = document.createElement('div');
        ex.innerHTML = explain.innerHTML;
        nodes.push(ex);
      }

      var title;
      if (scenario) { title = allRight ? 'Strong approach' : 'Let\u2019s think about that'; }
      else if (allRight) { title = 'Correct!'; }
      else if (multi) {
        var partial = picks.some(function (o) { return o.classList.contains('fdp-correct'); });
        title = partial ? 'Partially correct' : 'Not quite';
      } else { title = 'Not quite'; }

      renderResult(scenario ? (allRight ? 'right' : 'neutral') : (allRight ? 'right' : 'wrong'), title, nodes);

      submit.hidden = true;
      retry.hidden = scenario ? false : allRight;
      show.hidden = scenario || allRight || correctCount === 0;
      if (!retry.hidden) { retry.focus(); }
    });

    retry.addEventListener('click', function () {
      lock(false);
      options.forEach(function (o, i) {
        setChecked(o, false);
        o.classList.remove('fdp-is-right', 'fdp-is-wrong');
        qsa('.fdp-kc-tag', o).forEach(function (t) { t.remove(); });
        o.setAttribute('tabindex', multi || i === 0 ? '0' : '-1');
      });
      result.innerHTML = '';
      result.className = 'fdp-kc-result';
      submit.hidden = false; retry.hidden = true; show.hidden = true;
      syncSubmit();
      options[0].focus();
    });

    show.addEventListener('click', function () {
      options.forEach(function (o) {
        qsa('.fdp-kc-tag', o).forEach(function (t) { t.remove(); });
        o.classList.remove('fdp-is-right', 'fdp-is-wrong');
        setChecked(o, o.classList.contains('fdp-correct'));
        if (o.classList.contains('fdp-correct')) { tagOption(o, true); }
      });
      var nodes = [];
      options.filter(function (o) { return o.classList.contains('fdp-correct'); }).forEach(function (o) {
        var p = document.createElement('p');
        var s = document.createElement('strong');
        s.textContent = choiceText(o);
        p.appendChild(s);
        var fb = feedbackNode(o);
        if (fb) { p.appendChild(document.createTextNode(' \u2014 ' + cleanText(fb))); }
        nodes.push(p);
      });
      if (explain) { var ex = document.createElement('div'); ex.innerHTML = explain.innerHTML; nodes.push(ex); }
      renderResult('right', correctCount > 1 ? 'The correct answers' : 'The correct answer', nodes);
      show.hidden = true;
    });
  }

  /* ---------------- Sorting / matching activity ----------------
     <div class="fdp-sort">
       <p class="fdp-sort-prompt">Instructions</p>
       <ul class="fdp-sort-categories"><li>Category A</li><li>Category B</li></ul>
       <div class="fdp-sort-item">
         <p class="fdp-sort-text">Item to sort</p>
         <p class="fdp-sort-answer">Category A</p>
         <p class="fdp-sort-feedback">Why it belongs there</p>
       </div>
     </div>
     Learners pick a category for each item, then check their answers.  */
  function initSort(sort) {
    if (!claim(sort)) { return; }
    var catList = sort.querySelector('.fdp-sort-categories');
    var cats = catList ? qsa('li', catList).map(cleanText) : [];
    var itemsEls = qsa('.fdp-sort-item', sort);
    if (!cats.length || !itemsEls.length) { return; }

    if (!sort.querySelector('.fdp-kc-label')) {
      var lab = document.createElement('span');
      lab.className = 'fdp-kc-label';
      lab.textContent = sort.classList.contains('fdp-match') ? 'Matching Activity' : 'Sorting Activity';
      sort.insertBefore(lab, sort.firstChild);
    }

    var items = itemsEls.map(function (item) {
      var textEl = item.querySelector('.fdp-sort-text') || item;
      var answerEl = item.querySelector('.fdp-sort-answer');
      var rec = { item: item, textEl: textEl, answer: cleanText(answerEl).toLowerCase(), chosen: null, btns: [] };
      textEl.id = textEl.id || nextId('sort-t');
      var group = document.createElement('div');
      group.className = 'fdp-sort-choices';
      group.setAttribute('role', 'group');
      group.setAttribute('aria-labelledby', textEl.id);
      cats.forEach(function (c) {
        var b = button(c, 'fdp-sort-choice');
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () {
          if (b.disabled) { return; }
          rec.chosen = c.toLowerCase();
          rec.btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          sync();
        });
        rec.btns.push(b);
        group.appendChild(b);
      });
      textEl.parentNode.insertBefore(group, textEl.nextSibling);
      return rec;
    });

    var actions = document.createElement('div');
    actions.className = 'fdp-kc-actions';
    var check = button('Check my answers', 'fdp-btn');
    var retry = button('Try the missed ones again', 'fdp-btn fdp-btn-ghost');
    var show = button('Show answers', 'fdp-btn fdp-btn-ghost');
    retry.hidden = true; show.hidden = true;
    actions.appendChild(check); actions.appendChild(retry); actions.appendChild(show);
    var result = document.createElement('div');
    result.className = 'fdp-kc-result';
    result.setAttribute('role', 'status');
    result.setAttribute('aria-live', 'polite');
    sort.appendChild(actions);
    sort.appendChild(result);

    function sync() {
      var open = items.filter(function (r) { return !r.locked; });
      check.disabled = open.some(function (r) { return r.chosen === null; });
    }
    function tag(rec, text) {
      qsa('.fdp-kc-tag', rec.textEl).forEach(function (t) { t.remove(); });
      var t = document.createElement('span');
      t.className = 'fdp-kc-tag';
      t.textContent = text;
      rec.textEl.appendChild(t);
    }
    function mark(rec) {
      var ok = rec.chosen === rec.answer;
      rec.item.classList.remove('fdp-is-right', 'fdp-is-wrong');
      rec.item.classList.add(ok ? 'fdp-is-right' : 'fdp-is-wrong', 'fdp-show');
      tag(rec, ok ? 'Correct' : 'Not quite');
      rec.btns.forEach(function (b) { b.disabled = true; });
      rec.locked = true;
      return ok;
    }
    function say(kind, title, msg) {
      result.className = 'fdp-kc-result fdp-result-' + kind;
      result.innerHTML = '';
      var h = document.createElement('span');
      h.className = 'fdp-kc-result-title';
      h.textContent = title;
      var p = document.createElement('p');
      p.textContent = msg;
      result.appendChild(h); result.appendChild(p);
    }

    check.addEventListener('click', function () {
      var right = 0;
      items.forEach(function (r) { if (mark(r)) { right += 1; } });
      var n = items.length;
      check.hidden = true;
      if (right === n) {
        say('right', 'All ' + n + ' correct!', 'Read the feedback under each item to confirm your reasoning.');
      } else {
        say('wrong', right + ' of ' + n + ' correct', 'Read the feedback under the items you missed, then try them again.');
        retry.hidden = false; show.hidden = false;
        retry.focus();
      }
    });
    retry.addEventListener('click', function () {
      items.forEach(function (r) {
        if (r.chosen === r.answer) { return; }
        r.locked = false; r.chosen = null;
        r.item.classList.remove('fdp-is-wrong', 'fdp-show');
        qsa('.fdp-kc-tag', r.textEl).forEach(function (t) { t.remove(); });
        r.btns.forEach(function (b) { b.disabled = false; b.setAttribute('aria-pressed', 'false'); });
      });
      result.innerHTML = ''; result.className = 'fdp-kc-result';
      retry.hidden = true; show.hidden = true; check.hidden = false;
      sync();
      var first = items.filter(function (r) { return !r.locked; })[0];
      if (first) { first.btns[0].focus(); }
    });
    show.addEventListener('click', function () {
      items.forEach(function (r) {
        r.btns.forEach(function (b) {
          b.setAttribute('aria-pressed', b.textContent.toLowerCase() === r.answer ? 'true' : 'false');
          b.disabled = true;
        });
        if (r.chosen !== r.answer) {
          r.item.classList.remove('fdp-is-wrong');
          r.item.classList.add('fdp-is-right', 'fdp-show');
          tag(r, 'Answer');
        }
      });
      say('right', 'Answers shown', 'Each item now shows where it belongs and why.');
      retry.hidden = true; show.hidden = true;
    });
    sync();
  }

  /* ---------------- Click to reveal ----------------
     <div class="fdp-reveal">
       <p class="fdp-reveal-button">Button label</p>
       <div class="fdp-reveal-content"> ...hidden content... </div>
     </div>                                                        */
  function initReveal(rev) {
    if (!claim(rev)) { return; }
    var content = rev.querySelector('.fdp-reveal-content');
    if (!content) { return; }
    var labelEl = rev.querySelector('.fdp-reveal-button');
    var label = labelEl ? cleanText(labelEl) : 'Reveal';
    var b = button(label, 'fdp-btn');
    content.id = content.id || nextId('reveal');
    b.setAttribute('aria-controls', content.id);
    b.setAttribute('aria-expanded', 'false');
    if (labelEl) { labelEl.parentNode.replaceChild(b, labelEl); }
    else { rev.insertBefore(b, content); }
    content.hidden = true;
    b.addEventListener('click', function () {
      var open = content.hidden;
      content.hidden = !open;
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.textContent = open ? 'Hide' : label;
      b.classList.toggle('fdp-btn-ghost', open);
    });
  }

  /* ---------------- Continue gate ----------------
     <div class="fdp-continue">Continue</div>
     Hides everything after it (in the same container) until the learner
     selects Continue. Use several to chunk a long page.            */
  function initGates(root) {
    var gates = qsa('.fdp-continue', root).filter(function (g) { return !g.classList.contains('fdp-ready'); });
    var parents = [];
    gates.forEach(function (g) { if (parents.indexOf(g.parentNode) < 0) { parents.push(g.parentNode); } });

    parents.forEach(function (parent) {
      var hiding = false;
      Array.prototype.forEach.call(parent.children, function (el) {
        if (el.classList.contains('fdp-continue') && !el.classList.contains('fdp-ready')) {
          el.classList.add('fdp-ready');
          var label = cleanText(el) || 'Continue';
          el.innerHTML = '';
          var b = button(label + ' \u2193', 'fdp-btn');
          b.addEventListener('click', function () { openGate(el); });
          el.appendChild(b);
          if (hiding) { el.hidden = true; }
          hiding = true;
        } else if (hiding) {
          el.hidden = true;
          el.classList.add('fdp-gated');
        }
      });
    });

    function openGate(gate) {
      var el = gate.nextElementSibling, first = null;
      while (el) {
        el.hidden = false;
        el.classList.add('fdp-gated-in');
        if (!first) { first = el; }
        if (el.classList.contains('fdp-continue')) { break; }
        el = el.nextElementSibling;
      }
      gate.remove();
      if (first) {
        var focusTarget = first.querySelector('h2, h3, h4') || first;
        focusTarget.setAttribute('tabindex', '-1');
        focusTarget.focus({ preventScroll: true });
        first.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }

  /* ---------------- Boot ---------------- */
  function init() {
    qsa('.fdp').forEach(function (root) {
      // Skip anything inside the rich content editor
      if (root.closest && root.closest('.mce-content-body, .tox-edit-area')) { return; }
      root.classList.add('fdp-js');
      qsa('.fdp-accordion', root).forEach(initAccordion);
      qsa('.fdp-tabs', root).forEach(initTabs);
      qsa('.fdp-carousel', root).forEach(initCarousel);
      qsa('.fdp-flipcard', root).forEach(initFlipcard);
      qsa('.fdp-kc', root).forEach(initKC);
      qsa('.fdp-sort', root).forEach(initSort);
      qsa('.fdp-reveal', root).forEach(initReveal);
      initGates(root);
    });
  }

  var timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(init, 150); }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
  else { init(); }

  // Canvas loads some content after page load (module navigation, page saves)
  if ('MutationObserver' in window) {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 1 && (n.classList.contains('fdp') || (n.querySelector && n.querySelector('.fdp:not(.fdp-js)')))) {
            schedule();
            return;
          }
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
