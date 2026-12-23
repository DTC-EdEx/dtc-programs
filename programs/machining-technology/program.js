/* Machining Technology (Canvas sub-account: CNC Machining): browser JavaScript.
   Moved from the Canvas sub-account theme on 2026-12-23 with no code changes: the
   DTC Canvas Theme v45 (same as UDC - TEMT), then a 14-point minimum text size.
   GitHub is now the source. Only Trae or Wes merge changes (HTML-only phase). */
(function () {
  var T = window.DTCSG_THEME = window.DTCSG_THEME || { evals: 0, done: {} };
  T.evals++;
  /* Which element actually scrolls? Canvas's newer layout puts the page
     inside an InstUI DrawerLayout pane — confirmed on a classroom machine
     as DIV.css-…-drawerLayout__content — and THAT scrolls, not the
     document. On such a page window fires no scroll event and
     window.pageYOffset is permanently 0, so anything that reads or writes
     the window's scroll position silently does nothing.
     Walks up from `el` for the nearest ancestor that both allows overflow
     and actually overflows. Returns null when the document is the scroller,
     which is the ordinary case. */
  T.scroller = T.scroller || function (el) {
    for (var n = el && el.parentElement; n && n !== document.body; n = n.parentElement) {
      var st;
      try { st = getComputedStyle(n); } catch (e) { continue; }
      if (/(auto|scroll|overlay)/.test(st.overflowY) &&
          n.scrollHeight > n.clientHeight + 1) return n;
    }
    return null;
  };
  T.scrollToTop = T.scrollToTop || function (el, smooth) {
    var sc = T.scroller(el);
    var opts = { top: 0, behavior: smooth ? 'smooth' : 'auto' };
    if (sc && sc.scrollTo) sc.scrollTo(opts);
    else if (sc) sc.scrollTop = 0;
    else window.scrollTo(opts);
  };
  /* Force a full decode AND RASTER of an image, by drawing it once into an
     offscreen canvas. decode() is not enough on its own: it promises bytes
     and pixels, not a rasterized compositor layer. Anything that has been
     display:none, visibility:hidden or clipped to zero height has never
     been rastered, so its first real paint happens at the worst possible
     moment -- the first frame of an animation -- and until that raster
     lands the layer paints its own background instead of the picture.
     We never read pixels back, so cross-origin Canvas files are fine.
     Used by the accordion/flip warmer AND by the lightbox reveal.       */
  T.paintWarm = T.paintWarm || (function () {
    var canvas, ctx;
    return function (img) {
      try {
        if (!img || !img.naturalWidth) return;
        if (!canvas) {
          canvas = document.createElement('canvas');
          ctx = canvas.getContext('2d');
        }
        if (!ctx) return;
        var w = Math.min(img.naturalWidth, 1600);   /* cap the raster */
        var h = Math.max(1, Math.round(w * img.naturalHeight /
                                           img.naturalWidth));
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(img, 0, 0, w, h);
      } catch (e) { /* tainted or failed draw is non-fatal */ }
    };
  })();
  T.once = T.once || function (key, fn) {
    if (T.done[key]) return false;
    T.done[key] = true;
    try { fn(); } catch (e) {
      if (window.console && console.warn) console.warn('dtcsg once(' + key + '):', e);
    }
    return true;
  };
})();

(function () {
  window.DTCSG_THEME_VERSION = 'v45';   /* shared by all three theme files */
  try { console.log('[DTCSG] theme JS ' + window.DTCSG_THEME_VERSION +
                    ' loaded'); } catch (e) {}
  'use strict';

  /* Rail width & gap are CSS parameters (--dtcsg-toc-width / --dtcsg-toc-gap
     in the desktop CSS, Layer 1b) so they're adjustable without touching JS. */
  function cssPx(name, fallback) {
    try {
      var v = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(name)
      );
      return isNaN(v) ? fallback : v;
    } catch (e) { return fallback; }
  }
  var RAIL_WIDTH = cssPx('--dtcsg-toc-width', 200);
  var RAIL_GAP   = cssPx('--dtcsg-toc-gap', 48);
  var TOP_LOCK = 84;              // px from viewport top where rail freezes
                                  // (clears Canvas's breadcrumb/header zone)
  var NAV_CLEARANCE = 16;         // min px between Canvas course menu & rail
  var MIN_CONTENT = 350;          // content never narrower than this (also
                                  // enforced by CSS min-width)
  var HIDE_AHEAD = 120;           // rail fades this many px BEFORE breakout
                                  // media reaches it (and stays hidden until
                                  // the media is this far past)
  var READ_LINE = 0.30;           // active section = last one whose top has
                                  // passed 30% down the viewport

  /* Hero load gate: the CSS pauses the page-reveal cascade on pages with
     a hero image; this releases it once the hero has loaded (or errored,
     or after a 5s safety timeout so the page can never stay stuck). */
  function releaseHeroGate(page) {
    try {
      var release = function () { page.classList.add('dtcsg-hero-ready'); };
      var img = page.querySelector('.dtcsg-page__hero img');
      if (!img) { release(); return; }
      /* Bytes in AND pixels ready. decode() rejects on a broken image, so
         release either way — never leave the cascade paused. */
      var ready = function () {
        if (img.decode) { img.decode().then(release).catch(release); }
        else { release(); }
      };
      if (img.complete && img.naturalWidth > 0) { ready(); return; }
      img.addEventListener('load', ready);
      img.addEventListener('error', release);
      setTimeout(release, 5000);
    } catch (err) {
      try { page.classList.add('dtcsg-hero-ready'); } catch (e) {}
    }
  }

  /* Image pop fix: mark each figure/hero image loaded so the CSS can fade
     it in individually. Images already complete are marked immediately; the
     rest fade in on their load event. Errors + a 4s timeout also unhide, so
     a broken src never leaves a hole. */
  function fadeInImages(page) {
    try {
      var imgs = page.querySelectorAll('figure img, .dtcsg-page__hero img');
      Array.prototype.forEach.call(imgs, function (img) {
        var show = function () {
          img.setAttribute('data-loaded', 'true');
          img.classList.add('dtcsg-img-in');
        };
        if (img.complete && img.naturalWidth > 0) { show(); return; }
        img.addEventListener('load', show);
        img.addEventListener('error', show);
        setTimeout(show, 4000);
      });
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg imgfade:', err);
    }
  }

  /* Return-to-top button, appended at the end of the page. Opt out with
     class dtcsg-notop on the wrapper: <div class="dtcsg-page dtcsg-notop"> */
  function buildReturnToTop(page) {
    try {
      if (page.classList.contains('dtcsg-notop')) return;
      if (page.querySelector('.dtcsg-totop')) return;
      var wrap = document.createElement('div');
      wrap.className = 'dtcsg-totop';
      var a = document.createElement('a');
      a.href = '#';
      a.textContent = '\u2191 Return to top';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        /* Not window.scrollTo — see DTCSG_THEME.scroller. Where Canvas puts
           the page in a scrolling pane, scrolling the window does nothing
           at all and this button appeared broken. */
        window.DTCSG_THEME.scrollToTop(page, true);
        if (history.replaceState) history.replaceState(null, '', ' ');
      });
      wrap.appendChild(a);
      page.appendChild(wrap);
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg totop:', err);
    }
  }

  /* Arms the rail button's glow the first time it's genuinely on screen.
     Two things can hide it that a plain scroll check misses:
       • hero/intro pages — the rail is anchored at the FIRST heading's
         document position, so at scroll 0 it can sit below the fold;
       • breakout media — the rail gets data-hidden="true" and fades out
         while wide images/video pass it, and opacity is invisible to an
         IntersectionObserver.
     So we watch both, require the button to hold still and visible for a
     short dwell (no glow burned on a fast scroll-by), then fire ONCE and
     disconnect everything. */
  function armRailGlow(nav, foot) {
    var DWELL = 450;              // ms of continuous visibility required
    try {
      var io = null, mo = null, timer = null, fired = false, inView = false;

      function shown() {
        return nav.getAttribute('data-hidden') !== 'true' &&
               nav.style.display !== 'none';
      }
      function disarm() {
        foot.classList.remove('dtcsg-pagenav__foot--glow');
      }
      function fire() {
        if (fired) return;
        fired = true;
        foot.classList.add('dtcsg-pagenav__foot--glow');
        if (io) io.disconnect();
        if (mo) mo.disconnect();

        /* Strip the class the moment the run is over, so nothing can ever
           re-trigger it — a CSS :hover { animation: none } can't do this,
           it only suspends the declaration and the browser restarts the
           animation from iteration 1 when the pointer leaves. */
        var btns = foot.querySelectorAll('.dtcsg-pagenav__btn');
        if (!btns.length) return;
        var ended = 0;
        var want = btns.length * 2;      /* two rings per button */

        /* Listen on the foot: pseudo-element animation events surface on
           their originating element and bubble from there, so one listener
           covers every button. Each pseudo fires once, after its FINAL
           iteration — so `want` events means the whole run is done. */
        foot.addEventListener('animationend', function (e) {
          if (e.animationName === 'dtcsg-raillink-ring' && ++ended >= want) {
            disarm();
          }
        });
        /* Found it early — stop nagging, for good. */
        Array.prototype.forEach.call(btns, function (b) {
          b.addEventListener('mouseenter', disarm);
          b.addEventListener('focus', disarm);
        });
        /* Backstop: 900ms max delay + 5 x 1.1s, plus slack. */
        setTimeout(disarm, 8000);
      }

      var entranceDone = false;

      function evaluate() {
        var ok = inView && shown() && entranceDone;
        if (!ok) { clearTimeout(timer); timer = null; return; }
        if (timer) return;            /* already counting down — leave it */
        timer = setTimeout(fire, DWELL);
      }

      /* The foot is the LAST row in the cascade (--i = sections + 1), so its
         reveal ending means the entire rail has landed. Name-check because
         the ring animations bubble up to this same listener. */
      foot.addEventListener('animationend', function (e) {
        if (e.animationName === 'dtcsg-reveal-in') {
          entranceDone = true;
          evaluate();
        }
      });
      /* Failsafe: if the cascade never runs (reduced motion, RCE preview,
         a kick that got swallowed), don't strand the glow forever. */
      setTimeout(function () { entranceDone = true; evaluate(); }, 6000);

      /* No IntersectionObserver (very old browser): just glow after a beat */
      if (!('IntersectionObserver' in window)) {
        inView = true;                        /* can't measure — assume yes */
        setTimeout(evaluate, 1500);
        return;
      }

      io = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        evaluate();
      }, { threshold: 0.9 });        /* nearly the whole button, not a sliver */
      io.observe(foot);

      /* data-hidden / display are attribute flips — IO can't see them. */
      if (window.MutationObserver) {
        mo = new MutationObserver(evaluate);
        mo.observe(nav, { attributes: true,
                          attributeFilter: ['data-hidden', 'style'] });
      }

      /* Failsafe: never leave a page where the glow can't ever fire. */
      setTimeout(function () { if (!fired && shown() && inView) fire(); }, 20000);
    } catch (err) {
      try { foot.classList.add('dtcsg-pagenav__foot--glow'); } catch (e) {}
    }
  }

  function buildPageNav(page) {
    try {
      var existingNav = document.querySelector('.dtcsg-pagenav');
      if (existingNav) {
        existingNav.parentNode.removeChild(existingNav);
      }
      /* Opt-out: <div class="dtcsg-page dtcsg-notoc"> suppresses the rail
         entirely (short pages, assignments, etc.). */
      if (page.classList.contains('dtcsg-notoc')) return;

      /* hidetoc opt-out: class dtcsg-hidetoc on the <section>, its h3, or
         an individual h4 removes that entry from the rail. */
      function hiddenFromToc(el) {
        return el.classList.contains('dtcsg-hidetoc');
      }

      var sections = Array.prototype.slice
        .call(page.querySelectorAll('section[id]'))
        .map(function (sec, si) {
          /* Section heading = first h3/h2 NOT inside a <details> drop-down,
             flip card, or similar wrapper (v24). */
          var heading = Array.prototype.filter.call(
            sec.querySelectorAll('.dtcsg-h3, h3, h2'),
            function (h) { return !h.closest('details, .dtcsg-flip, .dtcsg-vidcard, .dtcsg-note, .dtcsg-card'); }
          )[0];
          if (!heading) return null;
          if (hiddenFromToc(sec) || hiddenFromToc(heading)) return null;
          /* Sub-entries (v24): document-order mix of
               • h3/h4 headings NOT inside a <details> drop-down, a flip
                 card, a video card, or a note banner, and
               • top-level <details> drop-downs themselves, labelled by
                 their <summary> text only (hint spans stripped).
             NOTHING inside a drop-down or flip card is EVER listed — the
             drop-down summary represents its contents, and flip-card
             backs are decorative. Nested drop-downs collapse into their
             outermost parent. dtcsg-hidetoc still opts out. */
          var EXCLUDE_WRAP = 'details, .dtcsg-flip, .dtcsg-vidcard, .dtcsg-note, .dtcsg-card';
          var subs = Array.prototype.slice
            .call(sec.querySelectorAll('.dtcsg-h4, h4, details'))
            .filter(function (el) {
              if (el === heading) return false;
              if (el.tagName === 'DETAILS') {
                /* only outermost drop-downs */
                if (el.parentElement && el.parentElement.closest('details')) return false;
                var sm = el.querySelector('summary');
                if (!sm) return false;
                return !hiddenFromToc(el) && !hiddenFromToc(sm);
              }
              /* headings: skip any inside an excluded wrapper */
              if (el.closest(EXCLUDE_WRAP)) return false;
              return !hiddenFromToc(el);
            })
            .map(function (el, hi) {
              if (!el.id) el.id = sec.id + '--sub-' + (hi + 1);
              /* Label source = the heading itself, or the drop-down's
                 summary; strip hint spans AND any inline logo images so
                 only the plain title text remains. */
              var src = el.tagName === 'DETAILS'
                ? el.querySelector('summary') : el;
              var clone = src.cloneNode(true);
              Array.prototype.slice
                .call(clone.querySelectorAll('.dtcsg-hint, .dtcsg-accordion__hint, img'))
                .forEach(function (n) { n.parentNode.removeChild(n); });
              return { el: el, label: clone.textContent.trim() };
            });
          /* v26: strip hint spans and inline logos from the SECTION label
             too. Sub-entries already did this; without it a heading like
             "Clamping Methods <span class='dtcsg-hint'>Rigidity vs.
             Convenience</span>" pushed the whole qualifier into the rail,
             which is the opposite of what the hint is for. */
          var headClone = heading.cloneNode(true);
          Array.prototype.slice
            .call(headClone.querySelectorAll('.dtcsg-hint, .dtcsg-accordion__hint, img'))
            .forEach(function (n) { n.parentNode.removeChild(n); });
          return { el: sec, heading: heading,
                   label: headClone.textContent.trim(), subs: subs };
        })
        .filter(Boolean);

      if (sections.length < 2) return;

      var nav = document.createElement('nav');
      nav.className = 'dtcsg-pagenav';
      nav.setAttribute('aria-label', 'On this page');

      /* Pinned page title: mirrors the page's H2 so students always know
         where they are once the real title has scrolled away. CSS keeps it
         hidden until the rail freezes (data-frozen="true"). */
      var navPageTitle = null;
      var pageTitleEl = page.querySelector('.dtcsg-page__title');
      if (pageTitleEl) {
        navPageTitle = document.createElement('p');
        navPageTitle.className = 'dtcsg-pagenav__pagetitle';
        navPageTitle.textContent = pageTitleEl.textContent.trim();
        nav.appendChild(navPageTitle);
      }

      var navTitle = document.createElement('p');
      navTitle.className = 'dtcsg-pagenav__title';
      navTitle.textContent = 'On this page';
      navTitle.style.setProperty('--i', '0');
      nav.appendChild(navTitle);

      function makeLink(targetEl, text, isSub) {
        var a = document.createElement('a');
        a.href = '#' + targetEl.id;
        if (isSub) a.className = 'dtcsg-pagenav__subitem';
        var label = document.createElement('span');
        label.className = 'dtcsg-pagenav__label';
        label.appendChild(document.createTextNode(text));
        /* Hidden bold clone reserves the bold width so activating (bold)
           never re-wraps the label mid-transition. */
        var ghost = document.createElement('span');
        ghost.className = 'dtcsg-pagenav__ghost';
        ghost.setAttribute('aria-hidden', 'true');
        ghost.textContent = text;
        label.appendChild(ghost);
        a.appendChild(label);
        a.addEventListener('click', function (e) {
          e.preventDefault();
          /* Mouse clicks leave focus on the link, and :focus-within would
             hold the sub-menu open after the pointer leaves — blur so the
             group collapses on mouse-leave. Keyboard activation (detail=0)
             keeps focus, so keyboard users don't lose their place. */
          if (e.detail) a.blur();
          /* v24: rail entries can target <details> drop-downs — open them
             so the reader lands on visible content. */
          if (targetEl.tagName === 'DETAILS' && !targetEl.open) targetEl.open = true;
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (history.replaceState) history.replaceState(null, '', '#' + targetEl.id);
        });
        return a;
      }

      /* Scrolling group list: overflow lives here, not on the rail, so the
         foot button's halo can paint outside the rail's bounds. */
      var list = document.createElement('div');
      list.className = 'dtcsg-pagenav__list';

      /* Each entry lives in a __group; if the section has h4s a __sub list
         (grid 0fr→1fr, see CSS) nests beneath and opens on hover/focus. */
      var links = sections.map(function (s, idx) {
        var group = document.createElement('div');
        group.className = 'dtcsg-pagenav__group';
        group.style.setProperty('--i', String(idx + 1));   /* stagger order */
        var a = makeLink(s.el, s.label, false);
        group.appendChild(a);
        if (s.subs.length) {
          var sub = document.createElement('div');
          sub.className = 'dtcsg-pagenav__sub';
          var inner = document.createElement('div');   /* overflow clip */
          s.subs.forEach(function (h) {
            inner.appendChild(makeLink(h.el, h.label, true));
          });
          sub.appendChild(inner);
          group.appendChild(sub);
        }
        list.appendChild(group);        /* ← was nav.appendChild(group) */
        return a;
      });

      nav.appendChild(list);            /* ← new: list into the rail, once */

      /* ---- Optional rail button(s), opt-in per page (v25) ----------------
         Page markup:
           <div class="dtcsg-raillink">
             <a class="dtcsg-raillink--quizlet" href="…" target="_blank"
                rel="noopener">Quizlet Study Tools ↗</a>
           </div>
         CSS hides the source block; we CLONE (not move) its anchor so a
         re-run of buildPageNav still finds it. Real <a> on purpose: course
         copy rewrites hrefs, but never URLs stored in data attributes.
         Multiple blocks stack in document order.                          */
      var railSrc = Array.prototype.slice
        .call(page.querySelectorAll('.dtcsg-raillink'));
      if (railSrc.length) {
        var foot = document.createElement('div');
        foot.className = 'dtcsg-pagenav__foot';
        /* Lands one step after the last section in the entrance cascade. */
        foot.style.setProperty('--i', String(sections.length + 1));
        railSrc.forEach(function (block) {
          var src = block.querySelector('a[href]');
          if (!src) return;
          var a = src.cloneNode(true);
          a.classList.add('dtcsg-pagenav__btn');
          if (a.target === '_blank') a.rel = 'noopener';
          foot.appendChild(a);
        });
        if (foot.children.length) {
          nav.appendChild(foot);
          armRailGlow(nav, foot);
        }
      }

      document.body.appendChild(nav);

      /* Rail entrance sync (v2): re-armed, not latched. Canvas re-processes
         user_content after our boot, which RESTARTS the content's reveal
         animations — but the rail (on document.body) never resets, so a
         one-shot start left it ahead of the visible cascade. The page's
         first child has 0ms delay, so its animationstart marks the start of
         EVERY cascade run; re-kick the rail's fade on each one. */
      (function () {
      /* Debounce the kick to prevent rapid restarts (jitter) during layout shifts */
      var kickTimeout;
      function kick() {
        clearTimeout(kickTimeout);
        kickTimeout = setTimeout(function() {
          try { measureAnchor(); update(); } catch (e) {}
          nav.classList.remove('dtcsg-pagenav--in');
          void nav.offsetWidth; // Trigger reflow
          nav.classList.add('dtcsg-pagenav--in');
        }, 50);
      }
        /* Sync target: the rail is anchored beside the FIRST SECTION, so
           fade in exactly when that section's reveal starts — not when the
           page's first child (often the hero banner) does. */
        var syncEl = (sections && sections[0] && sections[0].el) || page.firstElementChild;
        page.addEventListener('animationstart', function (e) {
          if (e.target === syncEl) kick();
        });
        /* Cascade already underway (or done) before the rail was built —
           start now; a later restart will re-kick via the listener. */
        try {
          if (syncEl && parseFloat(getComputedStyle(syncEl).opacity) > 0) kick();
        } catch (e) {}
        /* Failsafe: never leave the rail stranded invisible. */
        setTimeout(function () {
          if (!nav.classList.contains('dtcsg-pagenav--in')) kick();
        }, 1500);
      })();

      /* Option A — collapse only when the pointer leaves the WHOLE rail.
         CSS opens a group while .dtcsg-pagenav is hovered AND the group is
         marked [data-open]. We set that marker on the group the pointer
         enters and clear all markers when the pointer leaves the rail, so
         you can travel from an H4 sub-list up/down to any H3 without the
         list snapping shut under you. Keyboard :focus-within still opens
         groups independently (see CSS). */
      (function () {
        var groups = Array.prototype.slice.call(
          nav.querySelectorAll('.dtcsg-pagenav__group')
        );
        groups.forEach(function (g) {
          if (!g.querySelector('.dtcsg-pagenav__sub')) return;   // no h4s → skip
          g.addEventListener('mouseenter', function () {
            /* We removed the line that clears 'data-open' on siblings. 
               Now, sections stay open as you traverse down the nav. */
            g.setAttribute('data-open', 'true');
          });
        });
        nav.addEventListener('mouseleave', function () {
          /* Everything collapses ONLY when the mouse leaves the entire rail */
          groups.forEach(function (o) { o.removeAttribute('data-open'); });
        });
      })();

      var breakouts = Array.prototype.slice.call(
        page.querySelectorAll('.dtcsg-breakout')
      );

      /* Size breakout media responsively. CSS alone can't see the Canvas
         content area (the course menu steals viewport width), so the JS
         computes each frame: up to 1100px or 78% of the viewport, but never
         wider than the content area. When the target is no wider than the
         column itself, the element collapses back to a normal in-column
         block (no longer "breaking out"). */
      function sizeBreakouts(parentRect) {
        try {
          if (!breakouts.length) return;
          var pageRect = page.getBoundingClientRect();
          var colW = pageRect.width;
          var colCenter = pageRect.left + colW / 2;
          var target = Math.min(
            1100,
            window.innerWidth * 0.78,
            parentRect.width - 24
          );
          breakouts.forEach(function (b) {
            if (target <= colW + 8) {
              b.style.width = '100%';
              b.style.position = '';
              b.style.left = '0';
              b.style.transform = 'none';
            } else {
              /* `left: 50%` + `translateX(-50%)` only centers correctly
                 when this element's containing block is exactly .dtcsg-page
                 at the width we expect — Canvas's editor can wrap pasted
                 content in extra elements that quietly break that
                 assumption, pushing the breakout off-center with no error.
                 Instead of trusting the CSS percentage math, measure where
                 the element actually rendered and correct it directly:
                 set width with no offset, read back its real center, then
                 nudge it by the exact pixel delta needed to match the
                 page column's center. This is correct regardless of what
                 wraps it. */
              b.style.width = target + 'px';
              b.style.position = 'relative';
              b.style.left = '0';
              b.style.transform = 'none';
              var r = b.getBoundingClientRect();
              var currentCenter = r.left + r.width / 2;
              var delta = colCenter - currentCenter;
              b.style.left = delta + 'px';
            }
          });
        } catch (e) { /* non-fatal */ }
      }

      function setActive(id) {
        links.forEach(function (a) {
          a.classList.toggle(
            'dtcsg-pagenav--active',
            a.getAttribute('href') === '#' + id
          );
        });
      }

      /* ---- Layout + scroll engine (rAF-throttled) ------------------------- */
      var anchorY = 0;   // document-Y where the rail's top starts (first heading)
      var ticking = false;
      var squeezed = false;   // are we currently in squeeze mode?
      var desiredW = 840;     // content's full preferred width (recomputed)

      /* The section's entrance animation translates it down ~10px during
         load. Measuring through that reports a falsely low position, so
         subtract whatever translateY is currently applied. Shared by
         measureAnchor() and the per-frame vertical maths below. */
      function correctedHeadingTop() {
        var firstHeading = sections[0].heading;
        var sec = sections[0].el;
        var rectTop = firstHeading.getBoundingClientRect().top;
        try {
          var matrix = window.getComputedStyle(sec).transform;
          if (matrix && matrix !== 'none') {
            var match = matrix.match(/matrix.*\((.+)\)/);
            if (match && match[1]) {
              var parts = match[1].split(',');
              var ty = parseFloat(parts.length === 16 ? parts[13] : parts[5]);
              if (!isNaN(ty)) rectTop -= ty;
            }
          }
        } catch (e) {}
        return rectTop;
      }

      function measureAnchor() {
        var firstHeading = sections[0].heading;
        var sec = sections[0].el;
        var rectTop = firstHeading.getBoundingClientRect().top;
        
        /* The CSS animation translates the section down by 10px during load.
           If we measure during this animation, the position is falsely lower,
           causing the rail to "snap up" when it settles. We extract the active 
           transform and subtract it so we always lock onto the final resting position. */
        try {
          var matrix = window.getComputedStyle(sec).transform;
          if (matrix && matrix !== 'none') {
            var match = matrix.match(/matrix.*\((.+)\)/);
            if (match && match[1]) {
              var parts = match[1].split(',');
              /* matrix3d uses index 13 for Y; standard 2D matrix uses index 5 */
              var translateY = parseFloat(parts.length === 16 ? parts[13] : parts[5]);
              if (!isNaN(translateY)) {
                rectTop -= translateY;
              }
            }
          }
        } catch(e) {}

        anchorY = rectTop + window.pageYOffset;
        
        /* Full preferred width = max-width + horizontal padding */
        var cs = window.getComputedStyle(page);
        var mw = parseFloat(cs.maxWidth);
        if (!isNaN(mw)) {
          desiredW = mw + (parseFloat(cs.paddingLeft) || 0) +
                          (parseFloat(cs.paddingRight) || 0);
        }
      }

      function update() {
        ticking = false;

        /* Horizontal layout — three modes, in priority order:
           1. CENTERED: content centered, rail beside it (default).
           2. SQUEEZE:  not enough room at the left? Lock rail + content
              against the left boundary (course menu / window edge) and let
              the RIGHT margin absorb the shrinking window — content is
              deliberately off-center so the rail can stay.
           3. HIDDEN:   content has hit the right edge too — drop the rail
              and re-center the content.                                     */
        var minLeft = 8;
        var courseMenu = document.getElementById('left-side') ||
                         document.getElementById('section-tabs');
        if (courseMenu && courseMenu.offsetWidth > 0 &&
            courseMenu.offsetHeight > 0) {
          var menuRect = courseMenu.getBoundingClientRect();
          if (menuRect.right > 0) {
            minLeft = Math.max(minLeft, menuRect.right + NAV_CLEARANCE);
          }
        }

        var parent = page.parentElement;

        /* GEOMETRY — computed mathematically, never by clearing the margin
           and re-measuring (that caused per-frame style thrash: a visible
           micro-shift at the lock point and jitter during squeeze).
           desiredW = the content's FULL preferred width (max-width +
           padding), cached in measureAnchor(); the mode test uses it, so
           the rail exits the moment full-width content would touch the
           right wall — content is never compressed by the rail.            */
        var parentRect = parent.getBoundingClientRect();
        var pcs = window.getComputedStyle(parent);
        var innerLeft = parentRect.left + (parseFloat(pcs.paddingLeft) || 0);
        var innerRight = parentRect.right - (parseFloat(pcs.paddingRight) || 0);
        var innerW = innerRight - innerLeft;
        var natW = Math.min(desiredW, innerW);       /* width if centered  */
        var centeredLeft = innerLeft + (innerW - natW) / 2;
        /* Where the content must sit for the rail to fit at minLeft: */
        var neededLeft = minLeft + RAIL_WIDTH + RAIL_GAP;

        if (centeredLeft >= neededLeft) {
          /* MODE 1 — centered, rail beside it */
          if (squeezed) { page.style.marginLeft = ''; squeezed = false; }
          nav.style.display = '';
          nav.style.left = (centeredLeft - RAIL_WIDTH - RAIL_GAP) + 'px';
        } else if (neededLeft + desiredW <= innerRight - 8) {
          /* MODE 2 — squeeze: pin FULL-WIDTH content right of the rail;
             the right whitespace absorbs the shrinking window */
          page.style.marginLeft = (neededLeft - innerLeft) + 'px';
          squeezed = true;
          nav.style.display = '';
          nav.style.left = minLeft + 'px';
        } else {
          /* MODE 3 — full-width content would hit the right wall:
             hide rail, re-center */
          if (squeezed) { page.style.marginLeft = ''; squeezed = false; }
          nav.style.display = 'none';
          sizeBreakouts(parentRect);
          return;
        }
        sizeBreakouts(parentRect);

        /* Vertical: FROZEN-PANE. Sit at the first heading's document
           position until scrolling would push it past TOP_LOCK, then
           freeze there. */
        /* The pinned title's space is ALWAYS reserved in the rail; while
           unfrozen the whole rail is offset upward by that height so
           "On this page" still aligns with the first heading. Geometry is
           therefore continuous at the lock point — the title just fades
           into space that was already sitting there. */
        /* Distance from the rail's top edge down to "On this page". Measured,
           not assumed: the old `offsetHeight + 10` hardcoded the pagetitle's
           margin and knew nothing about the rail's flex gap, so it drifted
           when the __list refactor changed the box structure. offsetTop
           accounts for margins, gaps, and borders automatically — nav is
           position:fixed, so it's the offset parent. */
        var titleH = (navTitle && navTitle.offsetTop)
          ? navTitle.offsetTop
          : (navPageTitle ? navPageTitle.offsetHeight + 10 : 0);
        /* ⚠  Do NOT compute this as `anchorY - window.pageYOffset`.
           Algebraically that is just the heading's current viewport-relative
           top, but it only holds when THE DOCUMENT is what scrolls. Where
           Canvas puts the page inside a scrolling container instead — which
           is what happens on the classroom machines — window never fires a
           scroll event and pageYOffset stays 0 forever, so naturalTop became
           a constant and the rail sat frozen: never locking, never changing
           section, no pinned title. Reading the rect directly is correct in
           both cases and needs no scroll offset at all. */
        var naturalTop = correctedHeadingTop() - titleH;
        nav.style.top = Math.max(TOP_LOCK, naturalTop) + 'px';
        nav.setAttribute('data-frozen',
          naturalTop <= TOP_LOCK ? 'true' : 'false');

        /* Active section: last section whose top has crossed the reading
           line — with a bottom-of-page override so a short final section
           still wins when you can't scroll it any higher. */
        var readLineY = window.innerHeight * READ_LINE;
        /* "Are we at the bottom" without asking the window how far it has
           scrolled — same reason as naturalTop above. The last section's
           own bottom edge sitting inside the viewport means we can no
           longer scroll it any higher, whatever element is doing the
           scrolling. */
        var lastRect = sections[sections.length - 1].el.getBoundingClientRect();
        var atBottom = lastRect.bottom <= window.innerHeight + 2;

        var activeId = sections[0].el.id;
        if (atBottom) {
          activeId = sections[sections.length - 1].el.id;
        } else {
          for (var i = 0; i < sections.length; i++) {
            if (sections[i].el.getBoundingClientRect().top <= readLineY) {
              activeId = sections[i].el.id;
            }
          }
        }
        setActive(activeId);

        /* Breakout media: fade the rail while any wide element vertically
           overlaps it (they share horizontal space by design). */
        var hidden = false;
        if (breakouts.length) {
          var navRect = nav.getBoundingClientRect();
          for (var b = 0; b < breakouts.length; b++) {
            var br = breakouts[b].getBoundingClientRect();
            var overlapsVertically =
              br.top < navRect.bottom + HIDE_AHEAD &&
              br.bottom > navRect.top - HIDE_AHEAD;
            var overlapsHorizontally = br.left < navRect.right + 8;
            if (overlapsVertically && overlapsHorizontally) {
              hidden = true;
              break;
            }
          }
        }
        nav.setAttribute('data-hidden', hidden ? 'true' : 'false');
      }

      function requestUpdate() {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      }

      measureAnchor();
      update();

      /* Publish this rail's handles, then bind the window listeners ONCE for
         the lifetime of the page. Re-evaluating the file rebuilds the rail
         (buildPageNav removes the old one first) but must not stack another
         three listeners on top — the previous set would go on firing against
         a rail that is no longer in the document. */
      var T = window.DTCSG_THEME;
      /* `update` is published as well as `request` so a diagnostic can force
         one synchronous recomputation. requestUpdate() is rAF-gated behind a
         `ticking` flag, so if rAF is throttled or never fires the request is
         a silent no-op — useless when you are trying to find out whether the
         rail responds at all. DTCSG_THEME.rail.update() always runs. */
      T.rail = { measure: measureAnchor, request: requestUpdate, update: update };
      T.once('pagenav-window-listeners', function () {
        /* Capture phase on DOCUMENT, not window: scroll events do not
           bubble, so a window listener only ever hears the document
           scrolling. Capturing at the document sees scrolls from any
           element on the way down, which covers the container case. */
        document.addEventListener('scroll', function () {
          if (T.rail) T.rail.request();
        }, { passive: true, capture: true });
        window.addEventListener('resize', function () {
          if (T.rail) { T.rail.measure(); T.rail.request(); }
        });
        /* Late-loading images shift the first heading's document position —
           re-measure once everything (images included) has finished. */
        window.addEventListener('load', function () {
          if (T.rail) { T.rail.measure(); T.rail.request(); }
        });

        /* v33: COURSE-NAV TOGGLE. Collapsing or expanding Canvas's course
           menu changes #left-side's width WITHOUT firing scroll or resize,
           so minLeft went stale and the rail stayed frozen — visibly
           overlapping the nav links — until the next scroll nudged it.
           A ResizeObserver on the menu (and on the content's own parent,
           which the toggle also resizes) catches it the moment it happens.
           Observing elements rather than listening for a click keeps this
           independent of whatever markup Canvas uses for the toggle. */
        if (window.ResizeObserver) {
          var ro = new ResizeObserver(function () {
            if (T.rail) { T.rail.measure(); T.rail.request(); }
          });
          var menu = document.getElementById('left-side') ||
                     document.getElementById('section-tabs');
          if (menu) ro.observe(menu);
          var host = document.querySelector('.dtcsg-page');
          if (host && host.parentElement) ro.observe(host.parentElement);
        }

        /* Belt-and-braces fallback for the same toggle. ResizeObserver is the
           precise mechanism, but it is not guaranteed everywhere (it is inert
           in at least one embedded webview we test in), and a rail frozen
           across the course nav is very visible. A delegated click costs
           nothing and is universally supported. The nav slides, so re-measure
           across the animation rather than once on the click. */
        document.addEventListener('click', function (e) {
          var t = e.target;
          if (!t || !t.closest) return;
          if (!t.closest('#courseMenuToggle, .course-menu-toggle, [data-testid="course-menu-toggle"]')) return;
          [0, 120, 260, 420].forEach(function (d) {
            setTimeout(function () {
              if (T.rail) { T.rail.measure(); T.rail.request(); }
            }, d);
          });
        }, true);
      });

      /* Webfont swap changes the pinned title's height and the heading's
         position — re-measure the moment fonts finish. */
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          measureAnchor(); requestUpdate();
        });
      }

      /* Canvas shifts layout after load — settle FAST for the first second
         (kills visible snap), then a few slow ticks, then stop. */
      var settles = 0;
      var settleTimer = setInterval(function () {
        measureAnchor();
        requestUpdate();
        if (++settles >= 8) clearInterval(settleTimer);
      }, 250);
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg pagenav:', err);
    }
  }

  /* Wait for the page wrapper — Canvas may render content after this
     script runs. Poll every 250ms for up to ~6s, then give up quietly. */
  function boot() {
    try {
      var tries = 0;
      var poll = setInterval(function () {
        var page = document.querySelector('.user_content .dtcsg-page') ||
                   document.querySelector('.dtcsg-page');
        if (page) {
          clearInterval(poll);
          releaseHeroGate(page);
          fadeInImages(page);
          buildPageNav(page);
          buildReturnToTop(page);
        } else if (++tries >= 24) {
          clearInterval(poll);
        }
      }, 250);
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg boot:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

(function () {
  'use strict';

  function initOne(root) {
    /* Guard: never initialize the same component twice. */
    if (root.className.indexOf('dtcsg-udcquizletcards--js') !== -1) return;

    var panels = root.querySelectorAll('.dtcsg-udcquizletcards__panel');
    if (!panels.length) return;

    var tabs = document.createElement('div');
    tabs.className = 'dtcsg-udcquizletcards__tabs';
    tabs.setAttribute('role', 'tablist');

    var entries = [];

    Array.prototype.forEach.call(panels, function (panel, i) {
      var modeEl = panel.querySelector('.dtcsg-udcquizletcards__mode');
      var linkEl = panel.querySelector('.dtcsg-udcquizletcards__link a');
      if (!linkEl) return; /* no link, nothing to embed — skip quietly */

      var name = modeEl
        ? modeEl.textContent.replace(/^\s+|\s+$/g, '')
        : 'Mode ' + (i + 1);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dtcsg-udcquizletcards__tab';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', 'false');
      btn.textContent = name;

      panel.setAttribute('role', 'tabpanel');
      panel.hidden = true;

      tabs.appendChild(btn);

      var entry = {
        btn: btn,
        panel: panel,
        href: linkEl.getAttribute('href'),
        title: linkEl.getAttribute('title') || (name + ' \u2014 Quizlet'),
        frame: null
      };
      btn.addEventListener('click', function () { activate(entry); });
      entries.push(entry);
    });

    if (!entries.length) return;

    function activate(target) {
      /* Tab switch = attribute/CSS toggles ONLY. Existing iframes are
         left completely untouched, so Quizlet never sees a reload. */
      for (var i = 0; i < entries.length; i++) {
        var e = entries[i];
        var on = (e === target);
        e.btn.setAttribute('aria-selected', on ? 'true' : 'false');
        e.panel.hidden = !on;
      }
      /* LAZY, ONE-TIME iframe creation on first open of this mode. */
      if (!target.frame) {
        var wrap = document.createElement('div');
        wrap.className = 'dtcsg-udcquizletcards__frame';
        var f = document.createElement('iframe');
        f.setAttribute('title', target.title);
        f.setAttribute('loading', 'lazy');
        f.setAttribute('sandbox', 'allow-scripts');
        f.setAttribute('src', target.href);
        wrap.appendChild(f);
        target.panel.appendChild(wrap);
        target.frame = wrap;
      }
    }

    /* Standard tab-pattern arrow keys (Left/Right cycle + activate). */
    tabs.addEventListener('keydown', function (ev) {
      var k = ev.key;
      if (k !== 'ArrowLeft' && k !== 'ArrowRight') return;
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].btn === document.activeElement) {
          var n = (k === 'ArrowRight')
            ? (i + 1) % entries.length
            : (i - 1 + entries.length) % entries.length;
          entries[n].btn.focus();
          activate(entries[n]);
          ev.preventDefault();
          return;
        }
      }
    });

    root.insertBefore(tabs, panels[0]);
    root.className += ' dtcsg-udcquizletcards--js';
    activate(entries[0]); /* first mode opens (and loads) once, like a
                             normal single-embed page */
  }

  function initAll() {
    var roots = document.querySelectorAll('.dtcsg-udcquizletcards');
    Array.prototype.forEach.call(roots, initOne);
    return roots.length;
  }

  /* Same boot pattern as the rest of the theme: Canvas may render the
     page content after this script runs — poll briefly, then stop. */
  function boot() {
    try {
      var tries = 0;
      var poll = setInterval(function () {
        if (initAll() || ++tries >= 24) clearInterval(poll);
      }, 250);
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg quizletcards:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ---- FLIP CARDS: focusability (v25) ---------------------------------
   Canvas's sanitizer strips tabindex from divs on save, which kills the
   keyboard and touch flip. Re-apply it at runtime so authors don't have
   to fight the RCE on every card. */
(function () {
  function initFlips() {
    var all = document.querySelectorAll('.dtcsg-flip');
    Array.prototype.forEach.call(all, function (c) {
      if (!c.hasAttribute('tabindex')) c.setAttribute('tabindex', '0');
    });
    return all.length;
  }
  function boot() {
    try {
      var tries = 0;
      var poll = setInterval(function () {
        if (initFlips() || ++tries >= 24) clearInterval(poll);
      }, 250);
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg flips:', err);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ==========================================================================
   DTCSG IMAGE ADDITIONS (v8.x) — append to dtcsg-theme.js
   --------------------------------------------------------------------------
   1. eagerDetailsImages : accordion images fetch at page load (not on
      click) and reserve their aspect ratio → opening a drop-down can
      never reflow the text beneath a still-loading image.
   2. lightbox           : DEFAULT-ON for content images INSIDE .dtcsg-page.
      Click GROWS the image out of its thumbnail to a large centered
      overlay with caption (FLIP zoom, same effect as Fancybox's
      animationEffect:"zoom"); closing shrinks it back into the exact spot
      it came from. Closes on a left-click ANYWHERE in the overlay —
      backdrop, the enlarged image itself, or the caption — plus the ✕
      button and Esc. Page scroll is locked while it is open, with the
      scrollbar's width handed back as padding so nothing shifts.
      Flip cards, logos, linked images and .dtcsg-video content are
      excluded (see isZoomable); hero banners ARE zoomable.
      class="dtcsg-nozoom" opts anything out; class="dtcsg-forcezoom" opts
      a logo back in. Duration/easing live in the CSS
      (--dtcsg-lb-anim / --dtcsg-lb-ease); prefers-reduced-motion skips the
      motion entirely and just fades.
   3. watchLateContent   : reveals + wires up content injected AFTER boot
      (New Quizzes embeds, deferred Canvas renders).
   ALSO: adds .dtcsg-js to <html> at parse time — REQUIRED by the
   fail-open reveal guard in section 0 of the CSS.
   Same boot pattern as the rest of the theme (Canvas may render content
   after this script runs — poll briefly, then stop).
   ========================================================================== */
(function () {
  'use strict';

  /* Mark the document as JS-capable IMMEDIATELY (not at boot) so the
     fail-open reveal guard in the CSS can distinguish "JS is running,
     let it drive the fade" from "no JS, just show the images". Runs at
     parse time, before first paint → no flash of unfaded content.      */
  document.documentElement.classList.add('dtcsg-js');

  /* BUILD MARKER for the image/lightbox block. Canvas serves the theme
     from whatever was last uploaded in the Theme Editor, NOT from any
     local folder — so editing a file on disk changes nothing on a real
     page until it is re-uploaded, and a stale CDN copy looks exactly
     like a broken feature. Type this in the console on any page:
         DTCSG_LIGHTBOX_BUILD
     'flip-zoom-2026-08-13l' → current build. Anything older, or
     undefined, means the page is running a stale upload.
  */
  var LB_BUILD = 'flip-zoom-2026-08-18c';
  window.DTCSG_LIGHTBOX_BUILD = LB_BUILD;

  /* ---- ELIGIBILITY: the single source of truth ------------------------
     Zoom is default-ON for content images. Everything below is excluded
     because a click there already means something else, or because
     enlarging it makes no sense.                                       */
  function isZoomable(img) {
    /* SCOPE — theme content only, and the FIRST thing checked.
       markZoomable() is called with `document` by the late-content watcher,
       and this function had no ancestor test, so every <img> Canvas puts on
       the screen was being marked zoomable: global-nav and course-nav
       icons, user avatars, the institution logo, discussion and rubric
       attachments, RCE chrome. Only images inside a .dtcsg-page are ours.
       This also excludes the overlay's OWN image, which lives on <body>. */
    if (!img.closest('.dtcsg-page')) return false;
    /* Manual opt-out, on the image or any ancestor. */
    if (img.closest('.dtcsg-nozoom')) return false;
    /* FLIP CARDS — the click must flip the card. Non-negotiable:
       .dtcsg-flip covers every variant (--xs, --red, --front-school,
       --force-og-sizing, …) and both faces (__front / __back).         */
    if (img.closest('.dtcsg-flip')) return false;
    /* LINKED images — the click must follow the link. */
    if (img.closest('a')) return false;
    /* Videos are <iframe>s (no <img>), but guard any future
       click-to-play poster image inside a video wrapper.               */
    if (img.closest('.dtcsg-video')) return false;
    /* MANUAL OPT-IN — overrides the branding/chrome exclusions below
       (logos, hero banners). Deliberately AFTER the flip/link/video
       checks, which stay absolute.                                     */
    if (img.closest('.dtcsg-forcezoom')) return true;
    /* Branding chrome: tiny logos and footer watermarks stay excluded
       (upscaling a 78px mark to 75vh is meaningless). Note the footer
       mark is sometimes wrapped in <a href="#"> as a return-to-top, in
       which case the link rule above already covers it — this handles
       the bare <p class="dtcsg-footer-mark"><img></p> form too.
       Hero banners ARE zoomable by default; use dtcsg-nozoom to exclude
       an individual one.                                               */
    if (img.classList.contains('dtcsg-logo')) return false;
    if (img.closest('.dtcsg-footer-mark')) return false;
    return true;
  }

  /* Mark eligible images so CSS (cursor) and the click handler agree. */
  function markZoomable(root) {
    Array.prototype.forEach.call(root.querySelectorAll('img'),
      function (img) {
        if (isZoomable(img)) img.setAttribute('data-dtcsg-zoom', '');
        else img.removeAttribute('data-dtcsg-zoom');
      });
  }

  /* Reveal a content image the theme's own boot pass never saw (late
     content: New Quizzes, deferred Canvas renders). Same contract the
     theme uses — data-loaded="true" satisfies the §4.11 opacity gate.  */
  function revealImages(root) {
    Array.prototype.forEach.call(
      root.querySelectorAll('.dtcsg-page figure img, .dtcsg-page .dtcsg-page__hero img'),
      function (img) {
        if (img.classList.contains('dtcsg-img-in') ||
            img.getAttribute('data-loaded') === 'true') return;
        if (img.complete && img.naturalWidth > 0) {
          img.setAttribute('data-loaded', 'true');
        } else {
          img.addEventListener('load', function () {
            img.setAttribute('data-loaded', 'true');
          });
          img.addEventListener('error', function () {
            img.setAttribute('data-loaded', 'true');  /* never leave hidden */
          });
        }
      });
  }

  /* ---- 1. EAGER ACCORDION IMAGES + DECODE WARMING ------------------------
     Two separate costs cause the click-time freeze:
       FETCH  — Canvas's loading="lazy" defers download inside a closed
                <details> (fixed by flipping to eager at boot), and
       DECODE — the browser rasterizes an image only when it must PAINT it,
                and Chrome PURGES decoded pixels when the tab is
                backgrounded. Both put a big synchronous decode on the main
                thread at click time, freezing the open animation.
     Countermeasures, in order of importance:
       a) decoding="async" on every image — the browser may paint a frame
          WITHOUT waiting for the decode, so the transition can never be
          blocked (image fades in a frame later instead).
       b) decode() at boot, on summary hover/focus (pre-warm ~200ms before
          the click), and again on every return to the tab
          (visibilitychange) to undo Chrome's background purge.            */
  function eagerDetailsImages(page) {
    try {
      var imgs = page.querySelectorAll('details img');

      /* PAINT WARMER — decode() alone isn't enough for heavy content:
         closed accordions are clipped (block-size:0), so the browser
         never RASTERIZES their images until the first open, and flip
         cards additionally build 3D compositor layers at that moment.
         The implementation moved to DTCSG_THEME.paintWarm so the lightbox
         reveal can use the same one — it has the identical problem.     */
      var paintWarm = window.DTCSG_THEME.paintWarm;
      function warm(img) {
        if (img.decode) {
          img.decode().then(function () { paintWarm(img); })
                      .catch(function () {});
        } else if (img.complete && img.naturalWidth > 0) {
          paintWarm(img);
        }
      }
      /* Warm the whole set ONE IMAGE PER IDLE SLICE so page load never
         pays for it in a single frame.                                   */
      var idle = window.requestIdleCallback ||
                 function (fn) { return setTimeout(fn, 200); };
      function warmAll() {
        var i = 0;
        (function next() {
          if (i >= imgs.length) return;
          warm(imgs[i++]);
          idle(next);
        })();
      }

      Array.prototype.forEach.call(imgs, function (img) {
        /* never let a pending decode block the frame */
        img.decoding = 'async';
        /* Canvas injects loading="lazy"; inside a CLOSED <details> a lazy
           image is never fetched until the click — force eager at boot.    */
        if (img.getAttribute('loading') === 'lazy') {
          img.setAttribute('loading', 'eager');
        }
        /* Once natural dimensions are known, pin the aspect ratio onto the
           element so its box is reserved through any later re-render (and
           immediately, if width/height attributes were stripped).          */
        function reserve() {
          if (img.naturalWidth > 0 && img.naturalHeight > 0 &&
              !img.style.aspectRatio) {
            img.style.aspectRatio =
              img.naturalWidth + ' / ' + img.naturalHeight;
          }
        }
        if (img.complete && img.naturalWidth > 0) { reserve(); return; }
        img.addEventListener('load', reserve);
      });

      /* Initial warm pass once the page (all images) has finished loading,
         at idle priority.                                                  */
      if (document.readyState === 'complete') { idle(warmAll); }
      else { window.addEventListener('load', function () { idle(warmAll); }); }

      /* Pre-warm THIS dropdown's images the moment the pointer reaches —
         or presses — its summary. pointerdown fires ~100ms before the
         click completes, so even a fast click gets free headroom.          */
      Array.prototype.forEach.call(
        page.querySelectorAll('details > summary'),
        function (sm) {
          var warmThis = function () {
            var d = sm.parentElement;
            if (!d) return;
            Array.prototype.forEach.call(d.querySelectorAll('img'), warm);
          };
          sm.addEventListener('pointerenter', warmThis, { passive: true });
          sm.addEventListener('pointerdown', warmThis, { passive: true });
          sm.addEventListener('focus', warmThis);
        }
      );

      /* Chrome discards decoded image data for BACKGROUND tabs; the first
         click after returning re-decoded synchronously → freeze. Re-warm
         everything (idle-chunked) on return.
         Bound ONCE and pointed at whichever page is current, so repeated
         evaluations of this file do not stack a listener per evaluation,
         each re-warming a page that has since been replaced.              */
      var T = window.DTCSG_THEME;
      T.warmAll = warmAll;
      T.once('eagerimg-visibilitychange', function () {
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'visible' && T.warmAll) T.warmAll();
        });
      });
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg eagerimg:', err);
    }
  }

  /* ---- 2. CLICK-TO-LIGHTBOX --------------------------------------------- */
  function initLightbox(page) {
    try {
      markZoomable(page);

      /* Build once — but only skip if the overlay in the DOM is OURS.
         The old guard was a bare "does a .dtcsg-lightbox exist", which
         silently loses to any EARLIER copy of this theme: Canvas can load
         a script from both the account and the sub-account theme, so an
         older upload can build its overlay first and this one then returns
         here — after markZoomable(), before a single handler is attached.
         The result is new scoping and new CSS with the OLD lightbox
         behaviour: no zoom, and clicking the image does nothing. Stamping
         our own overlay and replacing anyone else's makes the newest copy
         win regardless of load order.                                   */
      var existing = document.querySelector('.dtcsg-lightbox');
      if (existing) {
        if (existing.getAttribute('data-dtcsg-lb') === LB_BUILD) return;
        if (window.console && console.warn) {
          console.warn('[dtcsg] Replacing a lightbox overlay built by an ' +
            'older copy of the theme JS (' +
            (existing.getAttribute('data-dtcsg-lb') || 'unstamped') +
            '). Two theme scripts are loading on this page — check the ' +
            'account AND sub-account Theme Editor and remove the stale one.');
        }
        if (existing.parentNode) existing.parentNode.removeChild(existing);
        /* That older copy may already have left its scroll lock on <html>. */
        document.documentElement.classList.remove('dtcsg-lightbox-lock');
      }

      /* Build the overlay once; reuse it for every zoomable figure.        */
      var box = document.createElement('div');
      box.className = 'dtcsg-lightbox';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', 'Enlarged image');
      box.setAttribute('data-dtcsg-lb', LB_BUILD);   /* whose overlay is this */
      /* Inline, for the same reason the figure below is: v10 styles this
         element `opacity: 0` -> `[data-open] { opacity: 1 }` with a 0.35s
         transition, and THIS file never mentions opacity on the container,
         so when an older sheet is still uploaded that rule survives
         completely unopposed and fades the whole overlay in over 350ms
         underneath the FLIP. That is the micro-flash at the start of the
         zoom: the copy is transparent while it sits on the thumbnail we
         just hid, so the picture appears to blink. v25 fades ONLY the
         ::before dimmer -- the image is never transparent at any point --
         so pinning this to 1 is both the fix and the stated intent. */
      box.style.opacity = '1';

      var fig = document.createElement('figure');
      fig.className = 'dtcsg-lightbox__fig';
      /* Inline, so an OLDER dtcsg stylesheet loaded alongside this one
         cannot animate the figure underneath us. v10 styled this element
         `transform: scale(0.94)` with a 0.35s transition, and on equal
         specificity whichever file loads last wins — which dragged the
         image to 0.94x for 350ms after every close. Inline beats both. */
      fig.style.transform  = 'none';
      fig.style.transition = 'none';
      var big = document.createElement('img');
      big.alt = '';
      /* ⚠  This is the only image in the theme that is CREATED rather than
         authored, and it was the only one that never opted out of the
         browser's lazy-loading intervention. Edge reports it on Canvas
         pages as "Images loaded lazily and replaced with placeholders.
         Load events are deferred." A PLACEHOLDER is what paints — and
         behind an <img> whose CSS background is the white
         --dtcsg-lb-img-bg plate, a placeholder reads as a white flash the
         shape of the picture at the very start of the zoom.
         The theme already strips loading="lazy" from every page image for
         this reason (see the FETCH note in the accordion warmer); this one
         was missed because it is never in the markup.
         decoding="sync" rather than the "async" used on page images: for a
         page image a progressive paint is fine, but here we explicitly do
         not want a frame presented before the bitmap is ready. */
      big.loading = 'eager';
      big.decoding = 'sync';
      try { big.fetchPriority = 'high'; } catch (e) { /* not everywhere */ }
      /* Same reason again: v10 declares `transition: opacity 0.18s ease` on
         this selector, and if the stale sheet happens to load AFTER this
         one it wins on equal specificity. open() already resets this to
         'none' on every open, so pinning it here only closes the window
         between the overlay being built and the first open. */
      big.style.transition = 'none';
      var cap = document.createElement('figcaption');
      cap.className = 'dtcsg-lightbox__caption';
      fig.appendChild(big);
      fig.appendChild(cap);

      var x = document.createElement('button');
      x.type = 'button';
      x.className = 'dtcsg-lightbox__close';
      x.setAttribute('aria-label', 'Close enlarged image');
      /* Inline SVG ✕ — drawn about its exact center, so the button's
         rotate(90deg) hover spin pivots true (font glyphs sit slightly
         off-center in their em box and looked like they orbited). */
      x.innerHTML =
        '<svg viewBox="0 0 18 18" aria-hidden="true" focusable="false">' +
        '<path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" ' +
        'stroke-width="2.25" stroke-linecap="round" fill="none"/></svg>';

      box.appendChild(fig);
      box.appendChild(x);
      document.body.appendChild(box);

      var lastFocus = null;
      var openSeq = 0;          /* guards against out-of-order rapid clicks */
      var maxScale = null;      /* read once from the CSS, then cached      */
      var fromImg  = null;      /* the PAGE image this overlay grew out of  */
      var toRect   = null;      /* overlay image's final, UNtransformed box */
      var closing  = false;     /* exit animation in flight                 */
      var exitTimer = null;     /* transitionend fallback                   */

      /* ---- FLIP ZOOM (grow out of the thumbnail, shrink back into it) ----
         Same effect as Fancybox's animationEffect:"zoom". The overlay image
         is laid out at its FINAL size by the CSS; we then transform it back
         onto the page image's on-screen box and let it animate to identity.
         Closing runs the same transform in reverse.
         Duration/easing are read from the CSS so they stay tunable there. */
      function reduceMotion() {
        return !!(window.matchMedia &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      }
      function cssTime(prop, fallback) {
        var s = getComputedStyle(box).getPropertyValue(prop).trim();
        var v = parseFloat(s);
        if (!(v > 0)) return fallback;
        return /ms$/.test(s) ? v : (/s$/.test(s) ? v * 1000 : v);
      }
      /* Duration, with a live troubleshooting multiplier. In DevTools:
             DTCSG_LB_SLOWMO = 8        → next open/close runs 8x slower
             DTCSG_LB_SLOWMO = 1        → back to normal
         The multiplier is also written back onto the overlay as an inline
         --dtcsg-lb-anim so the CSS-driven backdrop fade stays in step with
         the JS-driven travel. The inline value is cleared before reading,
         so repeated calls scale the AUTHORED duration and never compound. */
      function animMs() {
        box.style.removeProperty('--dtcsg-lb-anim');
        var base = cssTime('--dtcsg-lb-anim', 480);
        var k = +window.DTCSG_LB_SLOWMO;
        if (!(k > 0) || k === 1) return base;
        var ms = base * k;
        box.style.setProperty('--dtcsg-lb-anim', ms + 'ms');
        return ms;
      }
      function animEase() {
        return getComputedStyle(box).getPropertyValue('--dtcsg-lb-ease').trim()
               || 'cubic-bezier(0.22, 1, 0.36, 1)';
      }

      /* Transform that maps the overlay image (rect `to`) onto the page
         image (rect `from`). UNIFORM scale — never distorts — chosen so the
         overlay image fits INSIDE the thumbnail's box, which matters for
         cover-cropped thumbnails (heroes, --ar* figures) whose aspect ratio
         differs from the full image's. transform-origin stays at the
         default 50% 50%, so translating by the difference of the two
         CENTRES lands it exactly.                                        */
      /* Geometry that maps the overlay image onto the page image EXACTLY as
         the page image is rendered — crop included.
         COVER, not contain. A thumbnail drawn with object-fit: cover (every
         hero, --ar* figure and --crop gallery tile) shows a CROP that fills
         its box. Fitting the whole picture inside that box instead handed
         back a letterboxed copy that did not match what was on the page, so
         at the start you saw the crop and the letterboxed copy at once —
         which reads as the image being half-transparent — and at the end of
         the exit the two swapped, which is the flash.
         Scaling to cover and clipping the overflow reproduces the crop. For
         an UNcropped thumbnail both ratios are equal, so this reduces to the
         old contain maths and the insets come out zero: one code path.  */
      /* WHICH PART OF THE SOURCE IS ACTUALLY ON SCREEN.
         Returns the visible sub-rectangle in the image's own natural pixels,
         honouring object-fit AND object-position. The position half is what
         the centred maths below could not express: a hero carrying
         --pos-y-10 shows a strip near the TOP of its image, so flying to the
         middle and snapping at the end is exactly what you see.
         Percentages only. object-position also accepts lengths, which have a
         different formula; those fall back to centred rather than being
         computed wrongly. The theme's --pos-* modifiers are all percentages. */
      function positionPct(token, fallback) {
        var m = token && /^(-?[\d.]+)%$/.exec(token.trim());
        return m ? parseFloat(m[1]) : fallback;
      }

      function sourceView(img, box) {
        var nw = img.naturalWidth, nh = img.naturalHeight;
        if (!nw || !nh || !box.width || !box.height) return null;
        var cs, fit, parts;
        try {
          cs = getComputedStyle(img);
          fit = cs.objectFit || 'fill';
          parts = (cs.objectPosition || '50% 50%').split(/\s+/);
        } catch (e) { return null; }
        var px = positionPct(parts[0], 50);
        var py = positionPct(parts[1], 50);
        var sw = nw, sh = nh, sx = 0, sy = 0;
        if (fit === 'cover' || fit === 'none' || fit === 'scale-down') {
          var k = fit === 'cover'
                ? Math.max(box.width / nw, box.height / nh)
                : fit === 'none'
                  ? 1
                  : Math.min(1, Math.min(box.width / nw, box.height / nh));
          sw = Math.min(nw, box.width / k);
          sh = Math.min(nh, box.height / k);
          sx = (nw - sw) * (px / 100);
          sy = (nh - sh) * (py / 100);
        }
        return { sx: sx, sy: sy, sw: sw, sh: sh, nw: nw, nh: nh };
      }

      function flipGeom(from, to, srcImg) {
        if (!from || !to) return null;
        if (!from.width || !from.height || !to.width || !to.height) return null;

        /* Preferred path: map the sub-rectangle the page image is ACTUALLY
           showing onto the overlay, which displays the whole image across
           `to`. Handles any crop and any object-position, and reduces to the
           centred case on its own when the position is 50% 50%. */
        var view = srcImg ? sourceView(srcImg, from) : null;
        if (view) {
          var kx = to.width / view.nw, ky = to.height / view.nh;
          var ox = view.sx * kx, oy = view.sy * ky;      /* sub-rect, in the  */
          var ow = view.sw * kx, oh = view.sh * ky;      /* overlay's own px  */
          var sx2 = ow > 0.5 ? from.width / ow : 0;
          var sy2 = oh > 0.5 ? from.height / oh : 0;
          /* The two scales agree whenever the thumbnail is not stretched.
             If they disagree the image is being distorted by object-fit:
             fill, and a uniform flight would look wrong either way — fall
             through to the old maths rather than guess. */
          if (sx2 > 0 && sy2 > 0 && Math.abs(sx2 - sy2) / Math.max(sx2, sy2) < 0.01) {
            var s2 = (sx2 + sy2) / 2;
            var cx = ox + ow / 2, cy = oy + oh / 2;
            var dx2 = (from.left + from.width / 2) - (to.left + to.width / 2)
                      - (cx - to.width / 2) * s2;
            var dy2 = (from.top + from.height / 2) - (to.top + to.height / 2)
                      - (cy - to.height / 2) * s2;
            var il = Math.max(0, ox);
            var it = Math.max(0, oy);
            var ir = Math.max(0, to.width - (ox + ow));
            var ib = Math.max(0, to.height - (oy + oh));
            return {
              transform: 'translate(' + dx2.toFixed(2) + 'px, ' + dy2.toFixed(2) +
                         'px) scale(' + s2.toFixed(5) + ')',
              clip: 'inset(' + it.toFixed(2) + 'px ' + ir.toFixed(2) + 'px ' +
                    ib.toFixed(2) + 'px ' + il.toFixed(2) + 'px)',
              clipped: (il > 0.5 || ir > 0.5 || it > 0.5 || ib > 0.5)
            };
          }
        }

        /* Fallback: centred cover. Correct whenever object-position is
           50% 50%, which it is unless a --pos-* modifier says otherwise. */
        var s  = Math.max(from.width / to.width, from.height / to.height);
        var dx = (from.left + from.width  / 2) - (to.left + to.width  / 2);
        var dy = (from.top  + from.height / 2) - (to.top  + to.height / 2);
        /* clip-path is applied BEFORE transform, so the insets are in the
           element's own untransformed pixels — divide the rendered overflow
           by the scale. */
        var ix = Math.max(0, (to.width  - from.width  / s) / 2);
        var iy = Math.max(0, (to.height - from.height / s) / 2);
        return {
          transform: 'translate(' + dx.toFixed(2) + 'px, ' + dy.toFixed(2) +
                     'px) scale(' + s.toFixed(5) + ')',
          clip: 'inset(' + iy.toFixed(2) + 'px ' + ix.toFixed(2) + 'px)',
          /* Is there actually anything to clip? An uncropped thumbnail has
             the same ratio as the full image, so both insets are ~0 and
             animating clip-path would buy nothing while forcing a paint on
             every frame — transform alone stays on the compositor. */
          clipped: (ix > 0.5 || iy > 0.5)
        };
      }

      /* Hide the PAGE image while its copy is flying. Two renderings of the
         same picture overlapping is what made the start look ghosted, and
         the handoff at the end of the exit visible. visibility keeps the
         layout box, so nothing reflows and the rect stays measurable.   */
      function hideSource() {
        if (!fromImg || fromImg.hasAttribute('data-dtcsg-lb-hid')) return;
        fromImg.setAttribute('data-dtcsg-lb-hid', fromImg.style.visibility || '');
        fromImg.style.visibility = 'hidden';
      }
      function showSource() {
        if (!fromImg || !fromImg.hasAttribute('data-dtcsg-lb-hid')) return;
        fromImg.style.visibility = fromImg.getAttribute('data-dtcsg-lb-hid');
        fromImg.removeAttribute('data-dtcsg-lb-hid');
      }

      /* Measure the overlay image's final box with NO transform applied.
         Cached at open time (and refreshed on resize) because during an
         animation getBoundingClientRect() reports the transformed box —
         reading it at close time would compute the shrink from the wrong
         geometry and the image would fly to the wrong place.            */
      function measureTarget() {
        big.style.transition = 'none';
        big.style.transform  = 'none';
        toRect = big.getBoundingClientRect();
        return toRect;
      }

      /* `reveal` is called at the ONE safe moment: after the start transform
         has been committed, before the release. It used to be called by the
         caller BEFORE this function ran, which left a window where the
         overlay was already visible while the image still carried
         `transform: none` from open() — and measureTarget() below sets that
         again and forces layout. On the main thread nothing paints inside a
         task, but this image carries `will-change: transform`, so it lives
         on its own compositor layer and the compositor can present a frame
         from the last commit independently. A frame presented in that window
         shows the copy at FULL size, and if its raster is not ready yet it
         shows as a rectangle of the image's own background. Revealing after
         the commit means the first frame that can possibly be composited
         already has the thumbnail-sized transform on it. */
      function growIn(reveal) {
        var to = measureTarget();
        if (reduceMotion() || !fromImg) { if (reveal) reveal(); return; }
        var g = flipGeom(fromImg.getBoundingClientRect(), to, fromImg);
        if (!g) { if (reveal) reveal(); return; }
        big.style.transform = g.transform;  /* transition already 'none'   */
        big.style.clipPath  = g.clipped ? g.clip : 'none';
        void big.offsetWidth;               /* commit them as the start    */

        /* ⚠  THE HANDOFF WINDOW. Measured from a DevTools trace of a real
           page: one frame ~24ms after the click in which the hero band is
           pure white (mean 255.0, stddev 0.0 — nothing drawn at all, while
           the nav, headings and body text in the SAME frame are fine),
           then 37ms in which the browser presents no frame, then the
           photo. elementtiming put 56-73ms between the reveal and the
           image's first real paint. That is the flash.

           The copy needs to be VISIBLE before the compositor will raster
           it, so it cannot be pre-painted. What we can do is make sure the
           reader is looking at the real thumbnail for the whole of that
           window: the copy is parked exactly on the thumbnail's rect, so
           while the plate is suppressed and the page image is still there,
           an unrastered copy is simply see-through and nothing changes on
           screen. Only once it has had frames to raster do we hide the
           page image and start the flight.

           Two frames, not one: the first rAF fires before the commit that
           carries the reveal, the second after the compositor has had it. */
        box.setAttribute('data-flight', 'true');   /* suppresses the plate */
        if (reveal) reveal();               /* ONLY now is it safe to show */

        var seqAtGrow = openSeq, launched = false;
        function launch() {
          /* Closed or reopened while we waited — that run owns the copy. */
          if (launched || seqAtGrow !== openSeq) return;
          launched = true;
          hideSource();
          box.removeAttribute('data-flight');
          var ms = animMs(), ez = animEase();
          big.style.transition = 'transform ' + ms + 'ms ' + ez +
                                 (g.clipped ? ', clip-path ' + ms + 'ms ' + ez : '');
          big.style.transform  = 'translate(0px, 0px) scale(1)';
          if (g.clipped) big.style.clipPath = 'inset(0px)';
        }
        requestAnimationFrame(function () { requestAnimationFrame(launch); });
        /* rAF is throttled in a background tab and does not fire at all in
           some automation contexts. A stranded copy would sit on the
           thumbnail forever with the page image hidden behind it, which is
           far worse than the flash — so the launch is also armed on a
           timer. Whichever gets there first wins; launch() is idempotent. */
        setTimeout(launch, 100);
      }

      function shrinkOut(done) {
        if (reduceMotion() || !fromImg || !toRect) { done(); return; }
        var g = flipGeom(fromImg.getBoundingClientRect(), toRect, fromImg);
        if (!g) { done(); return; }
        var ms = animMs();
        var fired = false;
        var finish = function () {
          if (fired) return;
          fired = true;
          big.removeEventListener('transitionend', onEnd);
          if (exitTimer) { clearTimeout(exitTimer); exitTimer = null; }
          done();
        };
        var onEnd = function (e) {
          if (e.target === big && e.propertyName === 'transform') finish();
        };
        big.addEventListener('transitionend', onEnd);
        exitTimer = setTimeout(finish, ms + 120);   /* transitionend can be
                                                       dropped if the tab is
                                                       backgrounded mid-flight */
        /* Settle the current transform as the transition's start value
           before writing the target — same two-recalc dance as growIn.
           Without the flush both writes collapse into one style pass and
           the shrink jumps instead of animating.
           Start from whatever is on screen RIGHT NOW, not from identity:
           closing part-way through the grow would otherwise snap the
           image out to full size for a frame before shrinking.        */
        var live = getComputedStyle(big);
        var cur  = live.transform;
        var curClip = live.clipPath;
        big.style.transition = 'none';
        big.style.transform  = (!cur || cur === 'none')
                               ? 'translate(0px, 0px) scale(1)' : cur;
        big.style.clipPath   = (!curClip || curClip === 'none')
                               ? 'inset(0px)' : curClip;
        void big.offsetWidth;
        var ez2 = animEase();
        big.style.transition = 'transform ' + ms + 'ms ' + ez2 +
                               (g.clipped ? ', clip-path ' + ms + 'ms ' + ez2 : '');
        big.style.transform  = g.transform;
        if (g.clipped) big.style.clipPath = g.clip;
      }

      /* ---- SCROLL LOCK ----------------------------------------------------
         Deliberately NOT `overflow: hidden` on the root, which is the usual
         way to do this. It has two side effects on a Canvas page that are
         worse than the problem:
           1. it removes the scrollbar, so the viewport gets ~15px wider and
              everything sized against the viewport — Canvas's own fixed
              chrome — shifts. Padding the root back only compensates
              in-flow content, not viewport-relative content.
           2. it changes the root scrollport, which un-sticks Canvas's left
              course navigation and drops it back to the top of the page.
         Both showed up as a jolt every time the overlay opened and closed.
         So the document is left completely alone and the scroll INPUTS are
         blocked instead: wheel, trackpad, touch and the scrolling keys.
         Dragging the scrollbar is caught by snapping the offset back. The
         page cannot move, and not one thing about its layout changes.    */
      /* Lock state lives on <html> as an attribute, NOT in this closure.
         Canvas evaluates the theme JS more than once per page (SPA-ish
         navigation), so several instances of this code can be live at
         once. Each keeps its own document-level click handler, so each
         one's open() runs and each one's lockScroll() attaches listeners
         — but only the instance that owns the overlay ever gets a close,
         so every other instance's listeners are orphaned. With the state
         held per-instance those orphans kept calling preventDefault()
         forever and the page could never scroll again. A shared DOM flag
         means whoever unlocks releases ALL of them at once.            */
      var LOCK_ATTR = 'data-dtcsg-lb-lock';
      var lockX = 0, lockY = 0, scrollLocked = false;
      function lockActive() {
        if (!document.documentElement.hasAttribute(LOCK_ATTR)) return false;
        /* SELF-HEAL. A scroll lock that outlives its overlay leaves the
           page permanently unscrollable, which is far worse than a lock
           that releases a moment early. If the flag is set but no overlay
           anywhere on the page is actually open, clear it and let the
           event through. Costs one selector check per wheel event. */
        if (!document.querySelector('.dtcsg-lightbox[data-open="true"]')) {
          document.documentElement.removeAttribute(LOCK_ATTR);
          return false;
        }
        return true;
      }
      /* space, page up/down, end, home, arrows */
      var SCROLL_KEYS = { 32:1, 33:1, 34:1, 35:1, 36:1, 37:1, 38:1, 39:1, 40:1 };

      /* Node guard is load-bearing: these listeners sit on window, and an
         event dispatched at window has target === window, which is not a
         Node. Node.contains() THROWS on a non-Node, and a listener that
         throws never reaches preventDefault() — so the scroll lock would
         silently do nothing for those events. */
      function capScrolls(node) {
        if (!node || typeof node.nodeType !== 'number') return false;
        return cap.contains(node) && cap.scrollHeight > cap.clientHeight;
      }
      function onWheelLock(e) {
        if (!lockActive()) return;          /* orphan from a dead instance  */
        if (capScrolls(e.target)) return;   /* a long caption scrolls itself */
        e.preventDefault();
      }
      function onKeyLock(e) {
        if (!lockActive()) return;
        if (!SCROLL_KEYS[e.keyCode]) return;
        var el = e.target;
        if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' ||
                   el.isContentEditable)) return;
        if (capScrolls(el)) return;
        e.preventDefault();
      }
      /* The lock's snap-back has the same window-scroll assumption as the
         rail did: where a container scrolls, window.scrollTo does nothing
         and pageYOffset reads 0, so a scrollbar drag inside that container
         went uncaught. Resolve the real scroller once per lock. */
      var lockEl = null;
      function scrollPos() {
        return lockEl ? lockEl.scrollTop : (window.pageYOffset || 0);
      }
      function scrollBack() {
        if (lockEl) lockEl.scrollTop = lockY;
        else window.scrollTo(lockX, lockY);
      }
      function onScrollSnap() {
        if (!lockActive()) return;
        scrollBack();
      }

      /* ---- NEUTRALISE THE OLD LOCK CLASS ---------------------------------
         An older copy of this theme (still uploaded alongside the current
         one) locks scroll by putting .dtcsg-lightbox-lock on <html>, and
         its stylesheet turns that into `overflow: hidden !important` on
         BOTH <html> and <body>. Its open() still runs on every image click
         because its document-level handler is still attached — but its
         close() never runs, because this build replaced its overlay. So the
         class goes on and never comes off, which is what un-sticks Canvas's
         left course nav, drops it to the top of the page, reflows the body,
         and kills page scrolling for good.
         This build does not use that class for anything, so stripping it
         unconditionally is safe. Measured on a real page with the nav probe:
         `html.dtcsg-js.dtcsg-lightbox-lock` + `overflow:hidden`, still set
         after the overlay had closed. */
      function stripLegacyLock() {
        document.documentElement.classList.remove('dtcsg-lightbox-lock');
      }

      /* Applying overflow:hidden to the root also RESETS the document
         scroll to 0. The older copy does that on mousedown-to-click, before
         our own handler ever runs, so by the time we strip its class the
         scroll position is already gone — which is precisely the reported
         "the nav unfreezes and returns to the top of the page": the whole
         page went to the top.
         A CAPTURE-phase listener runs before EVERY bubble-phase handler,
         including theirs, whatever order they registered in. So record the
         offset there and put it back after stripping. */
      var preClickX = 0, preClickY = 0;
      document.addEventListener('click', function () {
        var sc = window.DTCSG_THEME.scroller(
          document.querySelector('.dtcsg-page') || document.body);
        preClickX = window.pageXOffset || 0;
        preClickY = sc ? sc.scrollTop : (window.pageYOffset || 0);
      }, true);

      /* Strip the legacy class and put back whatever its momentary
         overflow:hidden ate. Runs twice: once now, and once after this
         click has finished dispatching — because the older script's
         handler may be registered either BEFORE ours (so the damage is
         already done) or AFTER (so it has not happened yet). The deferred
         pass still lands before growIn(), which waits on an image decode,
         so the zoom always measures the thumbnail at the restored scroll
         position rather than flying from the wrong place. */
      function healLegacyLock() {
        stripLegacyLock();
        if (Math.abs(scrollPos() - preClickY) > 1) {
          if (lockEl) lockEl.scrollTop = preClickY;
          else window.scrollTo(preClickX, preClickY);
        }
        lockX = window.pageXOffset || 0;
        lockY = scrollPos();
      }

      function lockScroll() {
        lockEl = window.DTCSG_THEME.scroller(
          document.querySelector('.dtcsg-page') || document.body);
        healLegacyLock();
        setTimeout(healLegacyLock, 0);
        document.documentElement.setAttribute(LOCK_ATTR, '');
        if (scrollLocked) return;          /* this instance already attached */
        scrollLocked = true;
        window.addEventListener('wheel', onWheelLock, { passive: false });
        window.addEventListener('touchmove', onWheelLock, { passive: false });
        window.addEventListener('keydown', onKeyLock, false);
        window.addEventListener('scroll', onScrollSnap, false);
      }
      function unlockScroll() {
        stripLegacyLock();
        /* Clear the SHARED flag first and unconditionally — that is what
           actually releases the page, including any orphaned listener held
           by another instance of this script. Detaching our own listeners
           afterwards is just tidiness. */
        document.documentElement.removeAttribute(LOCK_ATTR);
        if (!scrollLocked) return;
        scrollLocked = false;
        window.removeEventListener('wheel', onWheelLock, { passive: false });
        window.removeEventListener('touchmove', onWheelLock, { passive: false });
        window.removeEventListener('keydown', onKeyLock, false);
        window.removeEventListener('scroll', onScrollSnap, false);
      }

      function scaleCap() {
        if (maxScale === null) {
          var v = parseFloat(getComputedStyle(box)
                    .getPropertyValue('--dtcsg-lb-max-scale'));
          maxScale = (v > 0) ? v : 2;
        }
        return maxScale;
      }

      /* Decide which axis constrains THIS image at THIS viewport, and let
         the CSS lock that one axis (the other stays auto → exact ratio).
         Image proportionally wider than the viewport → width-constrained;
         otherwise height-constrained. Since both targets are the same
         percentage (75%), comparing raw aspect ratios is sufficient.
         ALSO publishes a ceiling of scaleCap()× natural size on both axes.
         Capping either axis yields the same result (the other is auto),
         and the cap can only ever SHRINK the image — so it can never
         break the viewport fit, it just stops a 120px source from being
         blown up to 75vh of mush.                                       */
      function applyFit(w, h) {
        if (!w || !h) {
          big.removeAttribute('data-fit');
          big.style.removeProperty('aspect-ratio');
          big.style.removeProperty('--dtcsg-lb-cap-w');
          big.style.removeProperty('--dtcsg-lb-cap-h');
          return;
        }
        /* Pin the ratio from the PAGE image's natural size. One axis is
           given a length below and the other stays auto — and `auto` can
           only resolve from an intrinsic ratio, which the overlay image
           does not have until its own src decodes. On a first open there
           is no src yet, so without this the box measures N x 0, the FLIP
           reads a zero-height target and skips the animation entirely.
           (Also removes the reflow when the overlay image does decode.) */
        big.style.aspectRatio = w + ' / ' + h;
        var k = scaleCap();
        big.style.setProperty('--dtcsg-lb-cap-w', (w * k) + 'px');
        big.style.setProperty('--dtcsg-lb-cap-h', (h * k) + 'px');
        var viewportRatio = window.innerWidth / window.innerHeight;
        big.setAttribute('data-fit',
                         (w / h) > viewportRatio ? 'width' : 'height');
      }

      function open(srcImg, captionHTML) {
        var seq = ++openSeq;
        var url = srcImg.currentSrc || srcImg.src;
        cap.innerHTML = captionHTML || '';

        /* Reopening while a close is still animating: cancel it outright,
           otherwise the pending finish() would tear down the overlay we
           are in the middle of opening.                                  */
        if (exitTimer) { clearTimeout(exitTimer); exitTimer = null; }
        closing = false;
        box.removeAttribute('data-closing');

        /* Remember which page image to grow out of / shrink back into, and
           clear any transform left over from the previous close so the
           first measurement is of the real layout box.                   */
        showSource();          /* un-hide whatever the last open hid */
        fromImg = srcImg;
        /* Release the inline hide from the last close so the CSS drives
           visibility again, and clear the parked transform before we
           measure the untransformed target box. */
        box.style.removeProperty('transition');
        box.style.removeProperty('visibility');
        big.style.transition = 'none';
        big.style.transform  = 'none';
        big.style.clipPath   = 'none';

        /* The page image is already loaded, so its natural size is known
           immediately — the frame is correctly sized from the first frame. */
        applyFit(srcImg.naturalWidth, srcImg.naturalHeight);

        lastFocus = document.activeElement;
        /* Lock BEFORE measuring anything: removing the scrollbar reflows
           the page, which moves the thumbnail we are about to measure.
           Invisible on its own, so it is safe to do before the reveal. */
        lockScroll();

        /* ⚠  data-open is NOT set here. It used to be, and on the first click
           of any image that produced a visible flicker: the attribute makes
           the overlay visible and starts the backdrop's 480ms fade, but on a
           cold open the image is still decoding, so the page dimmed with
           NOTHING in it and only then did the picture appear and start
           flying. Revealing the overlay and starting the flight in the same
           frame removes the gap. The warm path never showed it, because
           there show() runs synchronously — which is why it only ever
           happened on the first click.
           Measuring still works before the reveal: a visibility:hidden
           element keeps its layout box. */
        var show = function () {
          big.removeAttribute('data-loading');
          /* The reveal is handed to growIn so it can fire it after the start
             transform is committed rather than before it is computed. */
          growIn(function () { box.setAttribute('data-open', 'true'); });
          /* Focus after the reveal — focusing a hidden element does nothing.
             preventScroll: it must not scroll the locked page. */
          try { x.focus({ preventScroll: true }); } catch (e) { x.focus(); }
        };

        if (big.getAttribute('src') === url) {
          /* Same image reopened — already decoded, show it straight away. */
          show();
        } else {
          /* An <img> keeps painting its PREVIOUS frame until the new src
             finishes decoding, so hide it while the swap happens.
             ⚠  Decode on THIS element, not a detached one. A detached
             `new Image()` only warms the HTTP cache and its own bitmap —
             assigning big.src still starts a fresh load+decode for the
             overlay element, at the much larger display size. Revealing
             and growing straight after that assignment meant the FLIP ran
             on an element with nothing painted in it: on a small data URI
             that is invisible, on a real 1600px Canvas JPEG scaled to
             960px it swallowed the animation, which is exactly the
             "it just fades in at the centre" report. big.decode() resolves
             only when THIS element can actually paint.                  */
          big.setAttribute('data-loading', 'true');
          big.src = url;
          big.alt = srcImg.alt || '';
          applyFit(srcImg.naturalWidth || big.naturalWidth,
                   srcImg.naturalHeight || big.naturalHeight);
          var reveal = function () {
            if (seq !== openSeq) return;   /* a newer click already won */
            /* ⚠  decode() promises bytes and pixels. It does NOT promise a
               rasterized compositor layer, and that is a different thing.
               This element has been visibility:hidden its whole life and
               carries will-change:transform, so the compositor builds and
               rasters its layer at the moment of the reveal — i.e. during
               the first frame of the grow. Until that raster lands the
               layer paints its own background, which is the white plate
               from --dtcsg-lb-img-bg: a white flash the shape of the
               picture, on the FIRST open of each image only, only where
               there is GPU compositing. Warming here costs a few ms while
               the overlay is still hidden and makes the first frame a
               cache hit. Same remedy the accordion/flip images use.
               Reproduce and confirm with tools/lightbox-flash-probe.js. */
            if (window.DTCSG_THEME && window.DTCSG_THEME.paintWarm)
              window.DTCSG_THEME.paintWarm(big);
            show();
          };
          if (big.decode) { big.decode().then(reveal).catch(reveal); }
          else if (big.complete) { reveal(); }
          else { big.onload = reveal; big.onerror = reveal; }
        }
      }
      function close() {
        if (closing) return;
        if (box.getAttribute('data-open') !== 'true') {
          /* Not open yet — but a cold open may still be decoding, because
             the overlay is now revealed only once the image can paint.
             Cancel that pending open rather than letting it pop the overlay
             up after the reader has already dismissed it, and give back the
             scroll lock that was taken when the click was handled. */
          openSeq++;
          unlockScroll();
          showSource();
          return;
        }
        closing = true;
        /* Backdrop fades on data-closing; the overlay stays VISIBLE until
           the shrink finishes, then data-open="false" hides it.          */
        box.setAttribute('data-closing', 'true');
        var seqAtClose = openSeq;
        shrinkOut(function () {
          /* THE HANDOFF. The flying copy is now sitting exactly on the page
             image. Reveal the page image FIRST and drop the copy on the
             NEXT frame, so for one frame both are on screen, aligned and
             indistinguishable.
             Swapping them in a single style pass — which is what this used
             to do — paints any sub-pixel or sub-frame discrepancy between
             the two as a blink. Dropping the copy first instead would flash
             the empty page in the gap. An overlap can show neither, because
             it is the same picture in the same place twice.            */
          showSource();
          var drop = function () {
            /* Reopened during the handoff frame — that open owns the
               overlay now, and tearing it down here would kill it. */
            if (seqAtClose !== openSeq) { closing = false; return; }
            /* Hide INLINE as well as via the attribute. An older stylesheet
               loaded beside this one had `transition: visibility 0.35s` on
               the overlay, so data-open="false" left it on screen for
               another 350ms. Killing the transition inline (which beats any
               author rule without !important) makes the hide immediate. */
            box.style.transition = 'none';
            box.style.visibility = 'hidden';
            box.setAttribute('data-open', 'false');
            box.removeAttribute('data-closing');
            unlockScroll();
            /* Deliberately NOT resetting transform/clipPath here. The copy
               is parked exactly on the page image; leaving it there is
               invisible even if something keeps the overlay on screen a
               moment longer, whereas resetting snaps it to full size at the
               centre — which is precisely the flash this used to produce.
               open() clears both before the next measurement anyway. */
            fromImg = null;
            toRect  = null;
            closing = false;
            if (lastFocus && lastFocus.focus) {
              try { lastFocus.focus({ preventScroll: true }); }
              catch (e) { lastFocus.focus(); }
            }
          };
          /* rAF gives us the next painted frame, which is what the overlap
             is for — but it is throttled to nothing in a background tab,
             and a teardown that never runs leaves the overlay stuck open
             and the page scroll-locked. Whichever fires first wins. */
          var dropped = false;
          var once = function () { if (dropped) return; dropped = true; drop(); };
          if (window.requestAnimationFrame) requestAnimationFrame(once);
          setTimeout(once, 32);
        });
      }

      /* Window resize / phone rotation can flip which axis constrains. */
      window.addEventListener('resize', function () {
        if (box.getAttribute('data-open') !== 'true') return;
        applyFit(big.naturalWidth, big.naturalHeight);
        /* The final box just changed — re-measure, or a later close would
           shrink toward stale geometry and the image would fly off-target. */
        if (!closing) measureTarget();
      });

      /* Open: delegated + attribute-gated, so it can never fire on an
         excluded image, and figures Canvas renders late still work.       */
      document.addEventListener('click', function (e) {
        if (!e.target.closest) return;
        var img = e.target.closest('img[data-dtcsg-zoom]');
        if (!img) return;
        /* Re-check live: guards against an image that gained an excluded
           ancestor after the marking pass (e.g. late Canvas rewrite).     */
        if (!isZoomable(img)) { img.removeAttribute('data-dtcsg-zoom'); return; }
        var f = img.closest('figure');
        var c = f ? f.querySelector('figcaption') : null;
        /* Caption: the figure's <figcaption> if there is one; otherwise
           fall back to meaningful alt text (many content images aren't
           wrapped in a <figure>). Decorative alt="" stays blank.          */
        var text = c ? c.innerHTML
                     : (img.alt ? img.alt.replace(/[<&>]/g, '') : '');
        /* Transparent PNGs drawn as light-on-dark need a dark matte
           instead of the default light grey — opt in per figure. */
        big.setAttribute('data-lb-bg',
                         img.closest('.dtcsg-darkmatte') ? 'dark' : 'light');
        open(img, text);
      });

      /* Close: ✕ button, Esc, or a LEFT-CLICK ANYWHERE in the overlay —
         backdrop, the enlarged image itself, or the caption.
         The image used to be exempt (cursor:default, clicks swallowed), so
         the most natural dismiss gesture — click the picture you just
         opened — did nothing and the reader had to hunt for the edge.
         ONE exemption remains: a click that finishes a text selection in
         the caption, so a long caption stays selectable.                 */
      x.addEventListener('click', function (e) { e.stopPropagation(); close(); });
      box.addEventListener('click', function (e) {
        if (e.button) return;                          /* left button only  */
        if (cap.contains(e.target)) {
          var sel = window.getSelection && window.getSelection();
          if (sel && !sel.isCollapsed) return;         /* selecting caption */
        }
        close();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' &&
            box.getAttribute('data-open') === 'true') close();
      });

      /* (Scroll containment now lives in lockScroll() above, at window level,
         so it covers the page as well as the overlay.) */
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg lightbox:', err);
    }
  }

  /* ---- 3. LATE CONTENT WATCHER --------------------------------------------
     New Quizzes (now embedded inline) and some Canvas views inject their
     content AFTER our boot poll has finished. Those images were never
     revealed (so they sat invisible at opacity:0) and never marked
     zoomable. Watch for them and treat them like any other content.
     childList/subtree only — our own attribute writes can't retrigger it. */
  function watchLateContent() {
    try {
      if (!window.MutationObserver) return;
      var pending = false;
      var obs = new MutationObserver(function (records) {
        /* Cheap pre-filter: only care if an <img> actually appeared. */
        var sawImg = false;
        for (var i = 0; i < records.length && !sawImg; i++) {
          var added = records[i].addedNodes;
          for (var j = 0; j < added.length; j++) {
            var n = added[j];
            if (n.nodeType !== 1) continue;
            /* Our own overlay must not retrigger the watcher. */
            if (n.closest && n.closest('.dtcsg-lightbox')) continue;
            if (n.tagName === 'IMG' ||
                (n.querySelector && n.querySelector('img'))) { sawImg = true; break; }
          }
        }
        if (!sawImg || pending) return;
        pending = true;
        /* Coalesce bursts — quiz content lands in many small mutations. */
        requestAnimationFrame(function () {
          pending = false;
          revealImages(document);
          initProgressiveLoad(document);
          /* initLightbox both marks images AND guarantees the overlay +
             click handler exist — otherwise late images could get a zoom
             cursor with nothing wired up behind it. Idempotent. */
          initLightbox(document);
        });
      });
      obs.observe(document.body, { childList: true, subtree: true });
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg latewatch:', err);
    }
  }

  /* ---- 4. PROGRESSIVE PRELOAD (anti scroll-pop) ---------------------------
     Canvas marks images loading="lazy". Native lazy loading starts the
     fetch only a few hundred px before the image enters view, so on a
     long page the download + the 0.45s reveal fade both happen while
     you're looking at it — the "popping in as I scroll" effect.
     Fix: keep images lazy (so page load stays fast) but widen the
     trigger margin to ~1.5 screens. By the time an image is actually
     on screen it has already loaded, decoded, and finished fading.
     Also writes aspect-ratio from natural size so a late arrival can't
     shift the text beneath it on any subsequent render.                 */
  function initProgressiveLoad(page) {
    try {
      var imgs = Array.prototype.slice.call(page.querySelectorAll('img'))
        .filter(function (img) {
          /* Never process twice (the late-content watcher re-runs this),
             and never touch the lightbox's own overlay image. */
          if (img.hasAttribute('data-dtcsg-pl')) return false;
          if (img.closest('.dtcsg-lightbox')) return false;
          img.setAttribute('data-dtcsg-pl', '');
          return true;
        });
      if (!imgs.length) return;

      function reserve(img) {
        if (img.naturalWidth > 0 && img.naturalHeight > 0 &&
            !img.style.aspectRatio && !img.getAttribute('width')) {
          img.style.aspectRatio = img.naturalWidth + ' / ' + img.naturalHeight;
        }
      }
      function pull(img) {
        /* Dropping loading="lazy" starts the fetch immediately. */
        if (img.getAttribute('loading') === 'lazy') {
          img.setAttribute('loading', 'eager');
        }
        img.decoding = 'async';
        if (img.complete && img.naturalWidth > 0) { reserve(img); return; }
        img.addEventListener('load', function () { reserve(img); });
      }

      /* First screenful: pull immediately, they're needed now. */
      var immediate = Math.min(imgs.length, 4);
      for (var i = 0; i < immediate; i++) pull(imgs[i]);

      var rest = imgs.slice(immediate);
      if (!rest.length) return;

      if (!('IntersectionObserver' in window)) {
        rest.forEach(pull);           /* old browser: just load them all */
        return;
      }
      /* ~1.5 viewport heights of lead time. Generous enough to finish
         loading AND fading before the image scrolls into view, without
         fetching the whole page's images up front. */
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          pull(e.target);
          io.unobserve(e.target);
        });
      }, { rootMargin: '150% 0px 150% 0px' });
      rest.forEach(function (img) { io.observe(img); });
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg preload:', err);
    }
  }

  /* ---- BOOT -------------------------------------------------------------- */
  function boot() {
    try {
      /* The watcher must run even if .dtcsg-page never appears in time —
         that's exactly the case it exists to cover. */
      watchLateContent();
      revealImages(document);

      var tries = 0;
      var poll = setInterval(function () {
        var page = document.querySelector('.user_content .dtcsg-page') ||
                   document.querySelector('.dtcsg-page');
        if (page) {
          clearInterval(poll);
          eagerDetailsImages(page);
          initProgressiveLoad(page);
          initLightbox(page);
        } else if (++tries >= 24) {
          clearInterval(poll);
        }
      }, 250);
    } catch (err) {
      if (window.console && console.warn) console.warn('dtcsg imgboot:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ==========================================================================
   INTERACTIVE INSPECTION (.dtcsg-insp) — v45
   --------------------------------------------------------------------------
   The measuring-tool inspector — dial caliper, vernier micrometer, depth
   micrometer — rendered into a sanitizer-safe placeholder div. Canvas strips
   data-* attributes but never classes, so the configuration rides in class
   tokens, value in ten-thousandths:

     <div class="dtcsg-insp dtcsg-insp--micrometer dtcsg-insp--val-10840
                 dtcsg-insp--acc4">
       <p>Open this page in a web browser to see the measuring tool.</p>
     </div>

   tool:   --caliper | --micrometer | --depthmic          (required)
   value:  --val-NNNNN  ten-thousandths, 10840 = 1.0840   (required)
   mods:   --acc4         vernier .0001 mic (micrometer only)
           --nowindow     hide the magnified reading window
           --readout      static: append the SVG digital-readout panel
                          (ANSWER KEY — never on a quiz question)
           --nolens       static: no hover magnifier
           --interactive  THE WHOLE APP: tool dropdown, readout, controls,
                          magnifier toggle (scroll to zoom), anatomy — the
                          value token is only the starting position. No
                          practice, no export: page instances are for
                          instruction, not for students.
           --breakout     with --interactive: an UNRESTRICTED breakout that
                          spans the whole Canvas content area, readout and
                          controls as tiles on the right. Pair the page
                          with dtcsg-notoc so the rail stays out of the way.
           --selector     with --interactive: show the tool dropdown. Without
                          it the instance is pinned to its tool token.

   Static markers are a fixed tool with a magnifier that follows the mouse.

   GENERATED by interactive_inspection/make-theme-port.py from that folder's
   index.html — the component below is that file's script, verbatim. Edit
   THERE and re-run the script; do not hand-edit this section. The fallback
   content inside the div is what mobile-app users keep (the apps load no
   theme JS).
   ========================================================================== */
(function () {
  'use strict';

/* ---- BEGIN component (interactive_inspection/index.html) --------------- */
/* ==========================================================================
   THE INSPECTOR IS A COMPONENT: createInspector(root, opts) builds the whole
   UI inside `root` and owns its own state, so this file, the artifact, and
   the Canvas theme (which extracts everything below) run ONE source.
     opts.tool / opts.value   starting tool and reading
     opts.static              bare tool at a fixed value, hover lens, no UI
                              (quiz graphics); with opts.readout the SVG
                              answer-key panel; opts.window, opts.acc4,
                              opts.lens
     opts.canvas              full UI in a Canvas page: single column, large
                              readout, compact depth-mic layout
     opts.theme === false     hide the light/dark switch (Canvas is light)
     opts.export === false    hide the export card (the artifact sandbox
                              cannot hand a viewer a file)
     opts.practice === false  hide the practice card (Canvas pages: not for
                              students)
     opts.selector === false  hide the tool dropdown, pinning the instance
                              to opts.tool
   ========================================================================== */
const II_TEMPLATE = `
<div class="ii-layout">

  <!-- ============================== THE TOOL ============================= -->
  <div class="ii-main">
    <div class="ii-stage" data-ii="stage">
      <div class="ii-picker">
        <button class="ii-btn" data-ii="magBtn" aria-pressed="false">
          <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.6"/><path d="M15.4 15.4 21 21"/></svg>
          Magnifier
        </button>
        <button class="ii-btn" data-ii="anatBtn" aria-pressed="false">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16.4v-4.8M12 8.1h.01"/></svg>
          Anatomy
        </button>
        <button class="ii-btn" data-ii="themeBtn" title="Switch theme">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M4.3 4.3l1.6 1.6M18.1 18.1l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.3 19.7l1.6-1.6M18.1 5.9l1.6-1.6"/></svg>
          <span data-ii="themeLbl">Light</span>
        </button>
        <select data-ii="toolSel" aria-label="Which tool">
          <option value="caliper">Dial Caliper</option>
          <option value="micrometer">Vernier Micrometer</option>
          <option value="depthmic">Depth Micrometer</option>
        </select>
      </div>
      <div class="ii-anat-list" data-ii="anatList" aria-label="Parts"></div>
      <svg data-ii="tool" class="ii-tool" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="measuring tool"></svg>
      <div class="ii-anat" data-ii="anat"><svg class="ii-anat-fig" data-ii="anatFig" aria-hidden="true"></svg><div class="ii-anat-txt"><b></b><span></span><i></i></div></div>
    </div>
  </div>

  <!-- ============================ THE CONTROLS =========================== -->
  <div class="ii-side">

    <div class="ii-card" data-ii="readCard">
      <div class="ii-card-hd"><h3>Digital Readout</h3>
        <div class="ii-hd-tools">
          <button class="ii-btn ii-sm" data-ii="readToggle" aria-pressed="true" style="min-width:96px">Hide DRO</button>
          <button class="ii-help" data-ii="readHelp" type="button" aria-label="How the reading adds up">?</button>
        </div>
      </div>
      <div class="ii-card-bd">
        <div class="ii-lcd" data-ii="lcd">
          <span class="ii-lockchip">Locked</span>
          <span class="ii-big" data-ii="lcdValue">0.0000</span><span class="ii-unit">in</span>
        </div>
      </div>
      <div class="ii-pop" data-ii="readPop" role="tooltip">
        <p class="ii-pop-title">How the reading adds up</p>
        <table class="ii-bd" data-ii="breakdown"></table>
        <div class="ii-readform" data-ii="readForm"></div>
        <p class="ii-hint" data-ii="readHint"></p>
      </div>
    </div>

    <div class="ii-card">
      <div class="ii-card-hd"><h3>Controls</h3></div>
      <div class="ii-card-bd">

        <div class="ii-row" data-ii="rangeRow">
          <label>Micrometer</label>
          <select data-ii="micRange">
            <option value="0">0 &ndash; 1 in</option>
            <option value="1">1 &ndash; 2 in</option>
            <option value="2">2 &ndash; 3 in</option>
            <option value="3">3 &ndash; 4 in</option>
          </select>
        </div>

        <div class="ii-row" data-ii="accRow">
          <label>Accuracy</label>
          <select data-ii="accSel">
            <option value="0.0001">0.0001 in</option>
            <option value="0.001">0.001 in</option>
          </select>
        </div>

        <div class="ii-row">
          <label>Set value</label>
          <input type="text" data-ii="setValue" inputmode="decimal" placeholder="0.0000" />
          <button class="ii-btn ii-sm" data-ii="goBtn">Go</button>
          <button class="ii-btn ii-sm" data-ii="randBtn">Random</button>
        </div>
        <div class="ii-row" data-ii="sameSizeRow">
          <label></label>
          <label class="ii-chk" title="Random stays within the size selected above"><input type="checkbox" data-ii="sameSizeChk" /> Random keeps size</label>
        </div>

        <div class="ii-row">
          <label>Increment</label>
          <div class="ii-ticks" data-ii="ticks">
            <button data-inc="0.0001">.0001</button>
            <button data-inc="0.001" aria-pressed="true">.001</button>
            <button data-inc="0.010">.010</button>
            <button data-inc="0.100">.100</button>
          </div>
        </div>

        <div class="ii-row">
          <label>Jog</label>
          <div class="ii-jog">
            <button data-ii="jogMinus" aria-label="jog down">&minus;</button>
            <div class="ii-amt" data-ii="jogAmt">0.0010</div>
            <button data-ii="jogPlus" aria-label="jog up">+</button>
          </div>
        </div>

        <div class="ii-row">
          <label>Hold</label>
          <button class="ii-btn ii-is-lock" data-ii="lockBtn" aria-pressed="false">
            <svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V7.6a4 4 0 0 1 8 0v2.9"/></svg>
            <span data-ii="lockLbl">Lock</span>
          </button>
          <label class="ii-chk" data-ii="winWrap"><input type="checkbox" data-ii="winChk" checked /> Reading window</label>
        </div>

        <p class="ii-hint" style="margin-top:var(--sp-2)">Jog moves the tool by one increment.
          <kbd>&larr;</kbd><kbd>&rarr;</kbd> do the same, <kbd>Shift</kbd> for &times;10.
          Typing a value in <b>Set value</b> goes there exactly, whatever the increment is.</p>
      </div>
    </div>

    <div class="ii-card" data-ii="practiceCard">
      <div class="ii-card-hd"><h3>Practice</h3>
        <button class="ii-btn ii-sm" data-ii="practiceBtn" aria-pressed="false">Start</button></div>
      <div class="ii-card-bd" data-ii="practiceBody">
        <p class="ii-hint" style="margin:0" data-ii="practiceIdle">Starts a blind reading: the readout
          hides, the tool jumps to a random setting, and you read it off the graduations.</p>
        <div data-ii="practiceLive" style="display:none">
          <div class="ii-row">
            <input type="text" data-ii="answer" placeholder="your reading" style="flex:1" />
            <button class="ii-btn ii-sm" data-ii="checkBtn">Check</button>
          </div>
          <div class="ii-row" style="margin-bottom:0">
            <button class="ii-btn ii-sm" data-ii="revealBtn">Reveal</button>
            <button class="ii-btn ii-sm" data-ii="nextBtn">Next question</button>
            <span style="flex:1"></span>
            <span class="ii-hint" style="margin:0" data-ii="score"></span>
          </div>
          <div class="ii-verdict" data-ii="verdict"></div>
        </div>
      </div>
    </div>

    <div class="ii-card" data-ii="exportCard">
      <div class="ii-card-hd"><h3>Export</h3></div>
      <div class="ii-card-bd" data-ii="exportBody">
        <div class="ii-row">
          <label>Background</label>
          <select data-ii="bgSel">
            <option value="transparent">Transparent</option>
            <option value="#FFFFFF">White</option>
            <option value="#000000">Black</option>
            <option value="custom">Custom&hellip;</option>
          </select>
          <input type="color" data-ii="bgColor" value="#B32839" style="display:none" />
        </div>
        <div class="ii-row">
          <label>Contents</label>
          <label class="ii-chk"><input type="checkbox" data-ii="withReadout" /> Include readout &amp; values</label>
        </div>
        <div class="ii-row" style="margin-bottom:var(--sp-2)">
          <button class="ii-btn ii-sm" data-ii="svgBtn">Save SVG</button>
          <button class="ii-btn ii-sm" data-ii="pngBtn">Save PNG</button>
        </div>
        <p class="ii-hint" style="margin:0">Unchecked, the export is the bare tool &mdash; a
          question. Checked, it carries the digital readout and the full breakdown &mdash; an
          answer key. The filename always has the value in it.</p>
      </div>
    </div>

  </div>

`;
const II_STATIC = '<div class="ii-stage ii-stage--static" data-ii="stage"><svg data-ii="tool" class="ii-tool" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="measuring tool"></svg></div>';

function createInspector(root, opts){
opts = opts || {};
const uid = "ii" + (createInspector.n = (createInspector.n || 0) + 1);
const compact = !!(opts.canvas || opts.static);
root.innerHTML = opts.static ? II_STATIC : II_TEMPLATE;
if (opts.canvas) root.classList.add("ii--canvas");
const NS = "http://www.w3.org/2000/svg";
const XL = "http://www.w3.org/1999/xlink";

/* ---------------------------------------------------------------- helpers */
function e(name, attrs, text){
  const n = document.createElementNS(NS, name);
  if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (text !== undefined && text !== null) n.textContent = text;
  return n;
}
function g(attrs){ return e("g", attrs); }
function part(id, attrs){
  const n = e("g", attrs || {});
  n.setAttribute("data-part", id);
  return n;
}
const clamp = (v,a,b)=> v<a?a:(v>b?b:v);
const fmt = (v,d)=> v.toFixed(d);
/* mix a hex colour toward white (f>0) or black (f<0) */
function shade(hex, f){
  const n = parseInt(hex.slice(1), 16);
  const ch = (s)=>{ const c = (n >> s) & 255;
    const t = f > 0 ? c + (255 - c) * f : c * (1 + f);
    return Math.round(clamp(t, 0, 255)); };
  return "#" + [16,8,0].map(s => ch(s).toString(16).padStart(2,"0")).join("");
}
/* every control is looked up inside THIS instance; in static mode the
   controls do not exist, so a detached element absorbs the wiring */
const DUMMY = document.createElement("div");
const EXT = {};   /* elements this instance owns OUTSIDE its root (the pop-up) */
const $ = (id)=> EXT[id] || root.querySelector('[data-ii="' + id + '"]') || DUMMY;
const DISP = "Bahnschrift,DIN Alternate,Segoe UI,sans-serif";
/* the SVG numerals follow the readout's face, so the zero is unmarked there too */
function MONOF(){ return S.numFont + ",Cascadia Mono,Consolas,ui-monospace,monospace"; }

/* the Davis Tech mark, on the caliper's dial face where Mitutoyo puts its own */
const LOGO = "data:image/png;base64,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AAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAAAAAEI/oBAAAAQDCiHwAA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";

/* ------------------------------------------------------------------ state */
const S = {
  tool: "caliper",
  inc: 0.001,
  acc: 0.0001,            /* micrometer resolution: 0.0001 (vernier) or 0.001 */
  numFont: "Roboto Mono",
  hideReadout: false,
  magnifier: false, lensK: 3.0, lens: null,
  anatomy: false,
  window: true,
  locked: false, lockT: 0, lockAnim: null, lockSnap: null,
  /* ⛔ fixed colours — the Appearance card is gone (Carter, 2026-08-31):
     the caliper dial accent is red, the micrometer frame light grey */
  frameColor: "#AEB6BF", calAccent: "#B32839",
  practice: false, right: 0, asked: 0,
  exportMode: null,       /* null | {readout:bool} while serialising */
  caliper: { value: 0.000 },
  mic: { base: 0, value: 0.0000 },
  anim: null,
  lastH: 0,
  frame: null, view: null, viewAnim: null, viewSnap: null, anatSel: null
};

const svg   = $("tool");
const stage = $("stage");
const anat  = $("anat");

/* ============================================================ PART GLOSSARY */
const PARTS = {
  beam:      ["Beam", "The hardened stainless bar the whole tool is built on — and the fixed head at its left end is the SAME piece of steel, not a bolt-on. The main scale reads every 0.100 in at the index line.", "Main scale · one piece with the head"],
  rack:      ["Rack", "Gear teeth cut along the underside of the beam. The pinion inside the dial rides this rack; that is how linear travel becomes a rotating hand.", "Drives the dial"],
  fixedjaw:  ["Fixed jaw — outside", "The reference blade below the beam: measuring face dead vertical with a small relief at its root, outer edge parallel, and a steep ~60° cut forming the point. Every outside reading is taken from this face.", "Outside measurement"],
  fixedinside: ["Fixed jaw — inside", "The outward-facing knife edge above the beam, with a relief below its tip so only the tip touches the bore. At zero its knife edge and the floating nib's are COLINEAR — the two knives kiss at one plane, floating on the left, fixed on the right — and they part by exactly the reading.", "Inside measurement"],
  movejaw:   ["Movable jaw — outside", "Rides with the slider, an exact mirror of the fixed blade. The gap between the two vertical faces is the reading — nothing else on the tool touches the part.", "Outside measurement"],
  insidejaw: ["Movable jaw — inside", "The mirror of the fixed inside nib, knife edge facing outward with the same tip relief. Bores are measured across the two OUTER edges, so the reading needs nothing added.", "Inside measurement"],
  slider:    ["Slider", "The casting that carries the movable jaw, the dial and the index line. Move it with the thumb roller, never by shoving on the dial.", "Carries the dial"],
  index:     ["Index line", "The slider's reference edge, on the collar that wraps the beam. Read the beam here — the last 0.100 line the index has fully passed — then add the dial.", "Read the beam here"],
  dialface:  ["Dial face", "100 divisions of 0.001 in. One full revolution of the hand is 0.100 in, which is exactly one beam division, so the two scales can never disagree.", "0.001 in per division"],
  pointer:   ["Pointer", "Driven by the rack and pinion. Where it stops between two graduations is real information — a caliper hand does rest between lines.", "Reads thousandths"],
  bezelrim:  ["Bezel", "The rotating rim around the dial face. With the bezel lock slack, twist it to set the dial's zero under the pointer before you measure.", "Zero adjustment"],
  bezellock: ["Bezel lock", "The knurled screw hanging under the bezel rim. Slacken it to rotate the bezel to zero, nip it up before you measure.", "Locks the zero"],
  roller:    ["Thumb roller", "The fine feed. Roll it to close the jaws with a light, repeatable touch — shoving the slider by hand is how students pick up 0.003 of feel error.", "Fine feed"],
  callock:   ["Slider lock", "A thumb screw through the top of the slider that clamps it to the beam. Click it: it seats down and the tool stops moving.", "Click to lock · holds the reading"],
  depthcap:  ["Depth bar cover", "The end cap on the tail of the beam. The depth bar runs out through it as the slider opens, and it is the face you rest on the rim of a blind hole.", "Depth measurement"],
  depthrod:  ["Depth bar", "Runs out of the beam's tail by exactly what the jaws are open. Measures blind-hole and step depths against the end cap.", "Depth measurement"],

  frame:     ["Frame", "The cast horseshoe. It sets the size class — a 2–3 in mic has a deeper throat than a 0–1, which is why each size is a separate tool and none reads below its own range.", "Sets the size class"],
  anvil:     ["Anvil", "The fixed carbide face, standing proud of the frame on its own short post. Like the caliper's fixed jaw, it is the reference the whole reading is taken from.", "Fixed reference face"],
  spindle:   ["Spindle", "The moving measuring face, carried on a precision screw of 40 threads per inch. It runs back through the frame, so one turn advances it exactly 0.025 in.", "40 threads per inch"],
  sleeve:    ["Sleeve", "The barrel. Graduated every 0.025 in — the screw's pitch — with a longer line at each 0.050 and a number every 0.100. Its datum line is what the thimble and vernier are both read against.", "0.025 in per division"],
  vernier:   ["Vernier scale", "Ten lines engraved the length of the sleeve, spanning nine thimble divisions. Whichever one lines up with a thimble line is the 0.0001 digit. More of them show as the thimble backs off.", "Reads tenths (0.0001)"],
  thimble:   ["Thimble", "25 divisions of 0.001 in around the bevel. One full turn is 0.025 in — one sleeve division — the same self-checking pairing the caliper has.", "0.001 in per division"],
  ratchet:   ["Ratchet stop", "Slips at a set torque so every operator closes on the part with the same force. Use it for the last turn and a half, every time.", "Repeatable feel"],
  spinlock:  ["Spindle lock", "The lever on the frame where the spindle passes through. Click it: it turns down and clamps the spindle so the reading survives taking the mic off the part.", "Click to lock · holds the reading"],
  sizetag:   ["Size tag", "The plate on the frame stating this micrometer's range and resolution. A mic only measures within its own inch, so checking this tag is the FIRST step of any reading.", "Read this first"],

  dmbase:    ["Base", "The hardened, ground reference bar. It sits flat across the mouth of the hole or slot, and every reading is the distance from its bottom face down to the rod's tip.", "The reference face"],
  dmrod:     ["Measuring rod", "Runs down through the base as the thimble turns. Rods swap out to change range — a depth mic only reads within the inch of the rod fitted — and the tip is the moving measuring face.", "Interchangeable · sets the range"],
  dmsleeve:  ["Sleeve", "Graduated every 0.025 in like an outside mic — but numbered in REVERSE: the scale counts up as the thimble travels down and covers it. Read the line at the thimble's edge.", "Reversed scale"],
  dmthimble: ["Thimble", "One turn = 0.025 in of rod travel, and its numbers run backwards too, so the reading still adds up the same way: sleeve value at the edge plus the thimble line at the datum.", "0.001 in per line"],
  dmratchet: ["Ratchet stop", "Spin the top cap to run the rod down until it clicks — the same light, repeatable pressure every time, which matters even more when the tool hangs off one flat face.", "Repeatable feel"],
  dmlock:    ["Lock", "The black knurled screw clamps the rod so the reading survives the trip out of the hole. Click it: a quarter turn seats it and the tool stops moving.", "Click to lock · holds the reading"],
  dmtag:     ["Size tag", "States the rod fitted and the resolution. A depth micrometer only reads within the inch of its installed rod, so check this before trusting a number.", "Read this first"]
};

/* ------------------------------------------------------------- value math */
function curValue(){ return S.tool === "caliper" ? S.caliper.value : S.mic.value; }
function curMin(){ return S.tool === "caliper" ? 0 : S.mic.base; }
function curMax(){ return S.tool === "caliper" ? 6 : S.mic.base + 1; }
/* the caliper is always thousandths; the outside micrometer follows the
   accuracy setting; the depth mic is .001 only (no vernier drawn yet) */
function resolution(){ return S.tool === "micrometer" ? S.acc : 0.001; }
function snap(v, exact){
  const q = exact ? resolution() : Math.max(S.inc, resolution());
  return Math.round(v / q) * q;
}
function decimals(v){
  /* ⛔ a fourth decimal appears ONLY on a .0001 micrometer. The caliper is
     three places ALWAYS — controlling, jogging, exact-typed values included
     (Carter, 2026-09-01) — and a .001 micrometer likewise. */
  return (S.tool === "micrometer" && S.acc === 0.0001) ? 4 : 3;
}
/* readout values are the answer — they hide in practice, and in any export
   that was asked for without the readout */
function valuesVisible(){
  if (S.exportMode) return S.exportMode.readout;
  return !S.practice;
}
function setValue(v, animate, exact){
  if (S.locked){ flashLock(); return; }
  v = snap(v, exact);
  if (S.tool !== "caliper" && (v < S.mic.base || v > S.mic.base + 1)){
    const nb = clamp(v >= 4 ? 3 : Math.floor(v), 0, 3);
    S.mic.base = nb;
    S.mic.value = clamp(S.mic.value, nb, nb + 1);
    const sel = $("micRange");
    if (sel) sel.value = String(nb);
  }
  v = clamp(v, curMin(), curMax());
  const from = curValue();
  if (S.anim){ cancelAnimationFrame(S.anim); S.anim = null; }
  if (!animate || Math.abs(v - from) < 1e-9){ commit(v); return; }
  const dur = clamp(260 + Math.abs(v - from) * 200, 260, 900);
  const t0 = performance.now();
  const tick = (t)=>{
    const p = clamp((t - t0) / dur, 0, 1);
    const k = p < 0.5 ? 4*p*p*p : 1 - Math.pow(-2*p + 2, 3)/2;
    commit(from + (v - from) * k, true);
    if (p < 1) S.anim = requestAnimationFrame(tick); else { S.anim = null; commit(v); }
  };
  S.anim = requestAnimationFrame(tick);
}
function commit(v, midFlight){
  if (S.tool === "caliper") S.caliper.value = v; else S.mic.value = v;
  render();
  if (!midFlight) syncInput();
}
function syncInput(){ $("setValue").value = S.hideReadout ? "" : fmt(curValue(), decimals(curValue())); }

/* ============================================================== SVG DEFS == */
function buildDefs(){
  const d = e("defs");
  const stops = (grad, list)=>{ list.forEach(s=> grad.appendChild(
    e("stop",{offset:s[0],"stop-color":s[1]}))); return grad; };
  d.appendChild(stops(e("linearGradient",{id:"brush",x1:0,y1:0,x2:0,y2:1}),
    [["0","var(--steel-hi)"],[".34","var(--steel)"],[".64","var(--steel-lo)"],["1","var(--steel)"]]));
  d.appendChild(stops(e("linearGradient",{id:"cyl",x1:0,y1:0,x2:0,y2:1}),
    [["0","var(--steel-lo)"],[".26","var(--steel-hi)"],[".62","var(--steel)"],["1","var(--steel-lo)"]]));
  /* same shading for VERTICAL cylinders — the depth mic's column */
  d.appendChild(stops(e("linearGradient",{id:"cylV",x1:0,y1:0,x2:1,y2:0}),
    [["0","var(--steel-lo)"],[".26","var(--steel-hi)"],[".62","var(--steel)"],["1","var(--steel-lo)"]]));
  d.appendChild(stops(e("linearGradient",{id:"cast",x1:0,y1:0,x2:0,y2:1}),
    [["0","var(--cast-hi)"],[".55","var(--cast)"],["1","var(--cast-lo)"]]));
  /* ⭐ the tinted casting: the micrometer frame's colour, DTC red by default,
     chosen from a fixed palette in the Appearance card. Only the frame reads
     this — the label pill and every other part keep their own colours. */
  d.appendChild(stops(e("linearGradient",{id:"castTint",x1:0,y1:0,x2:0,y2:1}),
    [["0",shade(S.frameColor,.28)],[".55",S.frameColor],["1",shade(S.frameColor,-.16)]]));
  const kn = e("pattern",{id:"knurl",width:7,height:7,patternUnits:"userSpaceOnUse",
    patternTransform:"rotate(28)"});
  kn.appendChild(e("rect",{width:7,height:7,fill:"var(--steel)"}));
  kn.appendChild(e("line",{x1:0,y1:0,x2:0,y2:7,stroke:"rgba(0,0,0,.30)","stroke-width":1.5}));
  d.appendChild(kn);
  return d;
}

/* a knurled thumb screw. Calipers clamp with these, not with a lever: loose
   sits proud with daylight under the head, locked seats down and the slot
   turns a quarter (Carter, 2026-08-31). */
/* ⭐ A LOCK SCREW SEEN FROM THE SIDE (Carter, 2026-08-31). We are looking at
   the tool edge-on, so a screw is a knurled cylinder standing on a boss, not a
   disc seen down its own axis. Slack it stands proud with daylight under the
   head; clamped it pulls down onto the boss and a red halo pulses. `dir` is +1
   for a screw entering from below (the bezel's) and -1 from above (the
   slider's). */
/* ⭐ A LOCK SCREW SEEN FROM THE SIDE (Carter, 2026-08-31). We are looking at
   the tool edge-on, so a screw is a knurled cylinder standing on a boss, not a
   disc seen down its own axis. Slack it stands proud with daylight under the
   head; clamped it pulls down onto the boss and a red halo pulses.
   ⚠  dir is +1 for a screw whose head stands ABOVE its boss (the slider lock,
   screwing down through the plate) and -1 for one hanging BELOW (the bezel
   clamp, screwing up into the rim). The first cut had these inverted and it
   read instantly wrong (thread 3508e620). */
/* ⭐ A LOCK SCREW SEEN FROM THE SIDE. Slack it stands proud with daylight
   under the head; clamped it pulls down onto the boss. The seat ride follows
   S.lockT, the shared lock-animation progress, so it eases home rather than
   snapping (Carter, 2026-08-31). dir +1 = head standing ABOVE its boss (the
   slider lock), -1 = hanging BELOW (the bezel clamp).
   ⚠  Only `active` locks get a data-lock attribute AT ALL — an inactive screw
   must not even carry the attribute, because setAttribute("data-lock", null)
   writes the string "null", which is truthy to closest('[data-lock]') and made
   the bezel clamp lock the caliper (thread 99d33d1a). */
function lockScrew(id, cx, yBase, w, dir, active){
  const p = part(id, active ? {"data-lock":"1", style:"cursor:pointer"} : {});
  const t = active ? S.lockT : 0;
  const lift = 6 * (1 - t);
  const hh = w * 0.62, nh = w * 0.30;
  const yNeck = yBase - dir * (nh + lift);
  const yHead = yNeck - dir * hh;
  p.appendChild(e("rect",{x:cx-w*0.46,y:Math.min(yBase, yBase - dir*nh*0.9),
    width:w*0.92,height:nh*0.9,fill:"var(--cast-lo)"}));
  p.appendChild(e("rect",{x:cx-w*0.24,y:Math.min(yNeck,yBase),width:w*0.48,
    height:Math.abs(yBase-yNeck),fill:"var(--steel-lo)",
    stroke:"var(--edge)","stroke-width":1}));
  const top = Math.min(yNeck, yHead), h = Math.abs(yHead - yNeck);
  const flangeY = dir > 0 ? top + h - 3 : top;
  p.appendChild(e("rect",{x:cx-w*0.60,y:flangeY,width:w*1.20,height:3,
    fill:"var(--steel-lo)",stroke:"var(--edge)","stroke-width":.8}));
  p.appendChild(e("rect",{x:cx-w/2,y:top,width:w,height:h,rx:2.5,
    fill:"url(#knurl)"}));
  p.appendChild(e("rect",{x:cx-w/2,y:top,width:w,height:h,rx:2.5,
    fill:"url(#cyl)",opacity:.42,stroke:"var(--edge)","stroke-width":1.3}));
  /* ⭐ when locked, the screw's OWN body pulses red — no halo ring
     (Carter, 2026-09-01): a red overlay of the head itself */
  if (active && t > 0.55)
    p.appendChild(e("rect",{x:cx-w/2,y:top,width:w,height:h,rx:2.5,
      fill:"var(--needle)",class:"ii-lockpulse","pointer-events":"none"}));
  return p;
}

/* the micrometer's lock is a LEVER on a screw boss, seen edge-on — that is what
   micrometer.jpg shows. ⭐ It SWINGS smoothly: the rotation follows S.lockT,
   eased by setLock's animation, a quarter turn clockwise to clamp. */
function lockLever(id, cx, cy, r){
  const p = part(id, {"data-lock":"1", style:"cursor:pointer"});
  const paddle = "M " + (cx-r*0.80) + " " + (cy-r*0.34) +
    " L " + (cx-r*2.50) + " " + (cy-r*0.66) +
    " Q " + (cx-r*3.15) + " " + cy + " " + (cx-r*2.50) + " " + (cy+r*0.66) +
    " L " + (cx-r*0.80) + " " + (cy+r*0.34) + " Z";
  const lever = g({transform:"rotate(" + (90 * S.lockT).toFixed(2) + " " + cx + " " + cy + ")"});
  lever.appendChild(e("path",{d:paddle,
    fill:"url(#brush)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  lever.appendChild(e("circle",{cx:cx,cy:cy,r:r,fill:"url(#cyl)",
    stroke:"var(--edge)","stroke-width":1.4}));
  lever.appendChild(e("circle",{cx:cx,cy:cy,r:r*0.5,fill:"var(--steel-lo)",
    stroke:"var(--edge)","stroke-width":1}));
  lever.appendChild(e("line",{x1:cx-r*0.4,y1:cy,x2:cx+r*0.4,y2:cy,
    stroke:"var(--edge)","stroke-width":1.6}));
  /* ⭐ when locked, the LEVER ITSELF pulses red — a red overlay of the
     paddle and boss riding inside the rotated group, no halo ring
     (Carter, 2026-09-01) */
  if (S.lockT > 0.55){
    lever.appendChild(e("path",{d:paddle,fill:"var(--needle)",
      class:"ii-lockpulse","pointer-events":"none"}));
    lever.appendChild(e("circle",{cx:cx,cy:cy,r:r,fill:"var(--needle)",
      class:"ii-lockpulse","pointer-events":"none"}));
  }
  p.appendChild(lever);
  return p;
}

/* ==========================================================================
   DIAL CALIPER — 6 in, 0.001
   ⭐ THE OUTLINE IS THE DXF (calipers.dxf, traced segment by segment), with
   the dial and screw stations from caliper.webp. A 6-in caliper is ~9.39 in
   long, so every DXF dimension × 9.39 gives inches, × P gives px.
   ⭐ THE JAW PAIRS ARE EXACT MIRRORS of each other (thread 1e473b40): both
   outside chisels share the same tip chamfer and taper; both inside blades
   share one widened stepped profile, flipped, so their tips lean toward each
   other like the crossed knife edges of the real tool — and at zero the
   movable pair nests exactly behind the fixed head.
   ⚠  THE DEPTH BAR SHOWS AT MOST 1 INCH OF TRAVEL (thread 9b822434) — it moves
   1:1 with the reading until 1.000 and then holds, which buys back the canvas
   so the whole tool renders large and centred.
   ========================================================================== */
const C = (function(){
  const P = 145, beamTop = 175, beamH = Math.round(.75*P);
  return {
    W:1504, H:560, P:P, x0:105, range:6,
    beamTop:beamTop, beamH:beamH, beamBot:beamTop+beamH,
    axis:beamTop + Math.round(beamH/2),
    beamL:24, beamR:1335,
    jawW:Math.round(.56*P),
    jawDepth:Math.round(1.67*P),   /* shortened ~15% — 2026-08-31 */
    upJaw:Math.round(.92*P),
    plateRise:Math.round(.28*P),
    flangeDrop:Math.round(.19*P),
    sliderLen:Math.round(2.07*P),
    dialOff:Math.round(1.00*P), bezelR:Math.round(.78*P), faceR:Math.round(.665*P)
  };
})();

function drawCaliper(root, v){
  const thou = v * 1000;
  const p    = C.P;
  const idx  = C.x0 + v * p;
  const cx = idx + C.dialOff, cy = C.axis, R = C.faceR, BR = C.bezelR;
  const jb = C.beamBot + C.jawDepth;
  const plateTop = C.beamTop - C.plateRise;
  const flangeY  = C.beamBot + C.flangeDrop;
  const sliderR  = idx + C.sliderLen;
  const rd = Math.round(.025*p), rl = Math.round(.20*C.jawDepth);

  /* ---- OD jaws FIRST, roots running BEHIND the beam — connected, one
     piece with it, but still their own anatomy targets. The tip is
     "tip geometry.dxf": ~55° included angle at the point; the face runs
     clean from the root relief to the point (the tip-base grooves came
     back out — Carter, 2026-08-31). Jaws shortened ~15%. */
  const fj = part("fixedjaw");
  fj.appendChild(e("path",{d:"M " + (C.x0-rd) + " " + C.beamTop +
    " L " + (C.x0-rd) + " " + (C.beamBot+rl) +
    " L " + C.x0 + " " + (C.beamBot+rl) +
    " L " + C.x0 + " " + jb +
    " L " + (C.x0-.26*p) + " " + (jb-.18*p) +
    " L " + (C.x0-.56*p) + " " + C.beamBot +
    " L " + (C.x0-.56*p) + " " + C.beamTop + " Z",
    fill:"url(#brush)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  root.appendChild(fj);

  const mj = part("movejaw");
  mj.appendChild(e("path",{d:"M " + (idx+rd) + " " + C.beamTop +
    " L " + (idx+rd) + " " + (C.beamBot+rl) +
    " L " + idx + " " + (C.beamBot+rl) +
    " L " + idx + " " + jb +
    " L " + (idx+.26*p) + " " + (jb-.18*p) +
    " L " + (idx+.56*p) + " " + C.beamBot +
    " L " + (idx+.56*p) + " " + C.beamTop + " Z",
    fill:"url(#brush)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  root.appendChild(mj);

  /* ---- ID nibs, also BEFORE the beam so their shanks run into it -----
     POINTY tips (Carter, 2026-08-31): the knife edge rises to a sharp
     apex. The FIXED nib is taller and drawn AFTER the floating one, so it
     stands above it — knife edges still colinear at zero. */
  /* nibs 33% narrower (fe80597c): 0.25 P wide, knives colinear at zero at
     −0.31 P, and the floating nib's LEFT edge stays pinned to the beam's
     left end when the tool reads 0.000. Apexes aligned (127de4de). */
  const ij2 = part("insidejaw");
  ij2.appendChild(e("path",{d:"M " + (idx-.34*p) + " " + (C.beamTop+12) +
    " L " + (idx-.34*p) + " " + (C.beamTop-.32*p) +
    " L " + (idx-.31*p) + " " + (C.beamTop-.35*p) +
    " L " + (idx-.31*p) + " " + (C.beamTop-.74*p) +   /* nibs 20% shorter — 2026-09-01 */
    " L " + (idx-.56*p) + " " + (C.beamTop-.32*p) +
    " L " + (idx-.56*p) + " " + (C.beamTop+12) + " Z",
    fill:"url(#brush)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  root.appendChild(ij2);

  const fi = part("fixedinside");
  fi.appendChild(e("path",{d:"M " + (C.x0-.28*p) + " " + (C.beamTop+12) +
    " L " + (C.x0-.28*p) + " " + (C.beamTop-.32*p) +
    " L " + (C.x0-.31*p) + " " + (C.beamTop-.35*p) +
    " L " + (C.x0-.31*p) + " " + (C.beamTop-.74*p) +
    " L " + (C.x0-.06*p) + " " + (C.beamTop-.32*p) +
    " L " + (C.x0-.06*p) + " " + (C.beamTop+12) + " Z",
    fill:"url(#brush)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  root.appendChild(fi);

  /* ---- beam: drawn over every fixed root — they read as one piece.
     ⛔ a TRUE RECTANGLE, no cutoffs (Carter, 2026-09-01, reverting the
     earlier top-20% cutout for good — do not bring it back). */
  const beam = part("beam");
  beam.appendChild(e("rect",{x:C.beamL,y:C.beamTop,width:C.beamR-C.beamL,height:C.beamH,
    rx:3, fill:"url(#brush)", stroke:"var(--edge)","stroke-width":1.5}));
  const numY = C.beamTop + Math.round(.93*C.beamH);
  for (let i = 0; i <= C.range*10; i++){
    const x = C.x0 + i * 0.1 * p;
    const whole = (i % 10 === 0);
    beam.appendChild(e("line",{x1:x,
      y1:C.beamTop + Math.round((whole ? .64 : .76)*C.beamH),
      x2:x, y2:C.beamTop + Math.round(.95*C.beamH),
      stroke:"var(--tmark)","stroke-width": whole ? 2 : 1}));
    beam.appendChild(e("text",{x:x-4,y:numY,"text-anchor":"end",
      "font-size": whole ? 15 : 9, "font-weight": whole ? 700 : 400,
      "font-family":MONOF(), fill:"var(--tmark)", opacity: whole ? 1 : .82},
      whole ? String(i/10) : String(i % 10)));
  }
  beam.appendChild(e("text",{x:C.x0 + C.range*p + 34,y:numY,"font-size":12,
    "font-family":MONOF(),fill:"var(--tmark)",opacity:.8}, "in."));
  beam.appendChild(e("text",{x:C.beamR-46,y:C.beamBot-10,"text-anchor":"end",
    "font-size":9,"letter-spacing":"0.16em","font-family":DISP,
    fill:"var(--tmark)",opacity:.5}, "STAINLESS HARDENED"));   /* bottom right — f973216c */
  root.appendChild(beam);

  /* the gear rack: a recessed toothed slot centred on the beam's height */
  const rack = part("rack");
  const rkH = Math.round(.20*C.beamH);
  const rkY = C.beamTop + Math.round(.50*C.beamH) - Math.round(rkH/2);
  rack.appendChild(e("rect",{x:C.beamL+26,y:rkY,width:C.beamR-C.beamL-60,height:rkH,
    rx:2, fill:"var(--steel-lo)",stroke:"var(--edge)","stroke-width":1,opacity:.9}));
  for (let x = C.beamL + 30; x < C.beamR - 40; x += 6){
    rack.appendChild(e("line",{x1:x,y1:rkY+1.5,x2:x,y2:rkY+rkH-1.5,
      stroke:"var(--edge)","stroke-width":.9,opacity:.55}));
  }
  root.appendChild(rack);

  /* ---- depth bar: flush with the cover's right edge at zero, L tip ---- */
  /* 2b50 the bar is NOT capped: past ~1.1 in its cut-in tip slides off the
     canvas edge and keeps going 2014 the viewBox clips it, which reads as the
     bar still travelling (thread f262e552). */
  const rodLen = v * p;
  const dr = part("depthrod");
  const ry0 = C.axis - Math.round(.095*p), ry1 = C.axis + Math.round(.095*p);
  const rtip = C.beamR + rodLen;
  const ext = Math.round(.10*p), fr2 = 4;
  dr.appendChild(e("path",{d:"M " + (C.beamR-28) + " " + ry0 +   /* starts inside the cover (5e3576a3) */
    " L " + (rtip-ext) + " " + ry0 +
    " L " + (rtip-ext) + " " + (C.axis - fr2) +
    " Q " + (rtip-ext) + " " + C.axis + " " + (rtip-ext+fr2) + " " + C.axis +
    " L " + rtip + " " + C.axis +
    " L " + rtip + " " + ry1 +
    " L " + (C.beamR-28) + " " + ry1 + " Z",
    fill:"url(#cyl)",stroke:"var(--edge)","stroke-width":1.2}));
  root.appendChild(dr);
  const dc = part("depthcap");
  /* the end block stays FULL beam height — it is a separate cap standing
     proud of the recessed track (Carter, 2026-09-01: "put the beam cutoff
     back") */
  dc.appendChild(e("rect",{x:C.beamR-34,y:C.beamTop-3,width:34,height:C.beamH+6,rx:3,
    fill:"var(--cast-lo)",stroke:"var(--edge)","stroke-width":1.4}));
  root.appendChild(dc);

  /* ---- thumb roller: BEHIND the slider, poking out bottom-right ------- */
  const rl2 = part("roller");
  const rx = idx + 2.00*p, rly = C.beamBot + Math.round(.12*p), rr = Math.round(.30*p);
  rl2.appendChild(e("circle",{cx:rx,cy:rly,r:rr,fill:"url(#knurl)"}));
  rl2.appendChild(e("circle",{cx:rx,cy:rly,r:rr,fill:"url(#cyl)",opacity:.45,
    stroke:"var(--edge)","stroke-width":1.3}));
  root.appendChild(rl2);

  /* ---- slider casting: one DXF profile — plate, beam wrap, flange ----- */
  /* left edge is one straight line at the index — the little top-left
     overhang notch is gone (d0629e93) */
  const sl = part("slider");
  sl.appendChild(e("path",{d:"M " + idx + " " + (plateTop+10) +
    " Q " + idx + " " + plateTop + " " + (idx+10) + " " + plateTop +
    " L " + (sliderR-12) + " " + plateTop +
    " Q " + sliderR + " " + plateTop + " " + sliderR + " " + (plateTop+12) +
    " L " + sliderR + " " + C.beamBot +
    " Q " + (sliderR-26) + " " + flangeY + " " + (idx+1.69*p) + " " + flangeY +
    " L " + idx + " " + flangeY + " Z",
    fill:"url(#brush)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  root.appendChild(sl);

  /* ---- index: the slider's own left edge, marked red ------------------ */
  const ix = part("index");
  ix.appendChild(e("line",{x1:idx,y1:C.beamTop-6,x2:idx,y2:flangeY,
    stroke:S.calAccent,"stroke-width":3}));   /* accent-coloured, Appearance card */
  root.appendChild(ix);

  /* ---- dial ----------------------------------------------------------- */
  const bez = part("bezelrim");
  bez.appendChild(e("circle",{cx:cx,cy:cy,r:BR,fill:"url(#cyl)",
    stroke:"var(--edge)","stroke-width":1.5}));
  bez.appendChild(e("circle",{cx:cx,cy:cy,r:BR-6,fill:"var(--steel-lo)"}));
  root.appendChild(bez);
  root.appendChild(lockScrew("bezellock", cx, cy + BR - 2, 24, -1, false));

  const df = part("dialface");
  df.appendChild(e("circle",{cx:cx,cy:cy,r:R,fill:"var(--dialface)",
    stroke:"var(--edge)","stroke-width":1}));
  for (let i = 0; i < 100; i++){
    const a = (i / 100) * Math.PI * 2 - Math.PI / 2;
    const maj = (i % 5 === 0), big = (i % 10 === 0);
    const r1 = R - (big ? 17 : maj ? 13 : 8);
    df.appendChild(e("line",{
      x1: cx + Math.cos(a)*r1,    y1: cy + Math.sin(a)*r1,
      x2: cx + Math.cos(a)*(R-2), y2: cy + Math.sin(a)*(R-2),
      stroke:"var(--tmark)","stroke-width": big ? 1.9 : maj ? 1.2 : .75}));
    if (big){
      const rr2 = R - 31;
      df.appendChild(e("text",{x:cx+Math.cos(a)*rr2, y:cy+Math.sin(a)*rr2+6,
        "text-anchor":"middle","font-size":15,"font-weight":700,
        "font-family":MONOF(),fill:"var(--tmark)"}, String(i)));
    }
  }
  const lg = e("image",{x:cx-17,y:cy-R*0.50,width:34,height:34,
    preserveAspectRatio:"xMidYMid meet"});
  lg.setAttribute("href", LOGO);
  lg.setAttributeNS(XL, "xlink:href", LOGO);
  df.appendChild(lg);
  df.appendChild(e("text",{x:cx,y:cy+R*0.46,"text-anchor":"middle","font-size":13,
    "font-family":MONOF(),fill:"var(--tmark)"}, ".001 in"));
  root.appendChild(df);

  const ptr = part("pointer");
  const ang = (((thou % 100) + 100) % 100) / 100 * Math.PI * 2 - Math.PI / 2;
  ptr.appendChild(e("line",{x1:cx-Math.cos(ang)*22, y1:cy-Math.sin(ang)*22,
    x2:cx+Math.cos(ang)*(R-13), y2:cy+Math.sin(ang)*(R-13),
    stroke:S.calAccent,"stroke-width":3.2,"stroke-linecap":"round"}));
  ptr.appendChild(e("circle",{cx:cx,cy:cy,r:7,fill:S.calAccent}));
  root.appendChild(ptr);

  /* slider lock: ON the plate, head UP — the one screw that actually locks */
  root.appendChild(lockScrew("callock", idx + 1.58*p, plateTop, 26, 1, true));

  return { thou };
}
/* ==========================================================================
   VERNIER MICROMETER
   Every ratio measured off micrometer.jpg (Mitutoyo 0–1 in, .0001 vernier).
     sleeve 1.09 P long · thimble 1.09 P, a straight cylinder with an equal
     small chamfer at BOTH ends · ratchet 0.44 P
   ⭐ The spindle and the anvil are both drawn BEFORE the frame, so their roots
   run behind the casting — which is where they actually go. No boss is drawn
   behind the anvil; the frame's own left column is the boss.
   ⭐ The frame's corners are radiused and its throat is one continuous sweep,
   tangent to the bottom ledge at the midpoint (Carter, 2026-08-31).
   ========================================================================== */
const M = (function(){
  const P = 155, axis = 180, xShoulder = 790;
  return {
    W:1510, P:P, axis:axis, xShoulder:xShoulder,   /* wide enough for the 3–4 frame at true-scale travel */
    /* ⭐ the sleeve's zero sits well right of the shoulder so the vernier has
       a strip of sleeve that the thimble can NEVER cover — the lines have to
       be readable at 0.000, not just past 0.05 (Carter, 2026-08-31). */
    xz: xShoulder + 50, L: P,
    sleeveEnd: xShoulder + Math.round(1.40*P),
    sleeveR: Math.round(.43*P), thR: Math.round(.48*P),
    spinR: Math.round(.14*P),   /* one diameter for anvil AND spindle — dc796adc */
    anvilLen: Math.round(.23*P),   /* anvil pushed ~1/3 deeper into the frame (e91a9a9f) */
    thLen: Math.round(1.74*P), ratLen: Math.round(.44*P), ratR: Math.round(.19*P),
    /* ⛔ TRUE-SCALE TRAVEL (Carter, 2026-09-01): the gap opens P px per
       inch — the SAME rate the thimble edge moves along the sleeve — so the
       throat must physically contain a full-scale opening plus the column
       and a face margin. 0–1 keeps its familiar 1.80P; the bigger frames
       deepen to 1.62P + 1.00P·b so the spindle face never hides inside the
       casting at the top of the range. */
    throat: b => Math.round(Math.max(1.80 + 0.55*b, 1.62 + 1.00*b) * P),
    /* ⚠  the bottom arc is half what it was — the casting does not need to hang
       that far below the throat to read as a horseshoe */
    /* frame depth follows the DXF mapping, tied to the SAME factor as the
       throat (depthFactor = throatFactor - 0.32) so the canvas height and
       reading window stay in step with the deeper true-scale castings */
    depth:  b => Math.round(((Math.max(1.80 + 0.55*b, 1.62 + 1.00*b) - 0.32) * P / 0.208) * 0.62 * 0.345) - 4,
    /* ⛔ the gap is TRUE SCALE and a function of the VALUE ALONE: P px per
       inch, exactly the thimble's travel along the sleeve, and 1.000 opens
       the same distance on every frame (Carter, 2026-09-01) */
    gap:    (b, frac) => (b + frac) * P,
    winX: 630, winW: 860, winHalf: 180, wx: 1048, TS: 21, WPPI: 1900   /* larger, flush right (Carter, 2026-09-01) */
  };
})();
/* ⛔ PARKED LEFT (Carter, 2026-09-01, superseding centring): every size
   puts its casting flank at the same 40px left margin (113 is the casting
   overhang left of the anvil face) and grows rightward, which leaves the
   bottom-right corner free for the reading window at a FIXED position and
   therefore a FIXED size. */
M.anvilX = (b)=> 40 + 113;
/* ⛔ the window's position is FIXED — it no longer rides the casting
   depth, so the canvas height (and with it the on-screen scale under the
   stage's max-height clamp) stays ~constant across sizes and the window
   never shrinks (Carter, 2026-09-01). It overlaps the 3–4 casting's right
   web slightly; the panel is opaque and drawn last, so it reads as a card
   sitting over the bench. */
M.winTop = () => 460;
M.boxH   = () => M.winHalf*2 + 88;
M.H      = () => Math.max(M.axis + M.depth(S.mic.base) + 48,
                          S.window ? M.winTop() + M.boxH() + 30 : 0);
M.winY   = () => M.winTop() + 50 + M.winHalf;

function micParts(v){
  const tt   = Math.round(v * 10000);
  const base = S.mic.base;
  const frac = tt - base * 10000;
  const sleeveTT  = Math.floor(frac / 250) * 250;
  const thimbleF  = (frac - sleeveTT) / 10;
  const thimbleN  = Math.floor(thimbleF + 1e-9);
  const vern      = Math.round((thimbleF - thimbleN) * 10);
  return { tt, base, frac, sleeveTT, thimbleF, thimbleN, vern };
}

function drawMicrometer(root, v){
  const p  = micParts(v);
  const ay = M.axis, b = p.base;
  const throat = M.throat(b), depth = M.depth(b);
  const xAnvil = M.anvilX(b);                        /* the anvil FACE — fully-extended tool centred */
  const xSh = xAnvil + throat;
  const xz = xSh + 50, sleeveEnd = xSh + (M.sleeveEnd - M.xShoulder);
  const fw  = Math.round(.55 * M.P);
  const xLi = xAnvil - M.anvilLen;                   /* frame column inner face */
  const xLeft = xLi - fw;
  const frameBot = ay + depth;
  const gapPx = M.gap(b, p.frac / 10000);
  const xS  = xAnvil + gapPx;
  /* ⭐ the thimble edge parks 8 px RIGHT of the current sleeve station, so
     the station being read — the ZERO included — is always visible instead
     of being swallowed at the edge (Carter, 2026-09-01) */
  const thX = xz + (p.frac / 10000) * M.L;   /* EXACT: the thimble edge IS the reading pointer — never offset this */
  const vernOn = (S.acc === 0.0001);

  /* ---- anvil and spindle FIRST, so both roots vanish into the casting -- */
  const an = part("anvil");
  an.appendChild(e("rect",{x:xLi-26,y:ay-M.spinR,width:M.anvilLen+26,height:M.spinR*2,
    rx:3, fill:"url(#cyl)",stroke:"var(--edge)","stroke-width":1.4}));
  /* brazed carbide measuring tip — the dark grey face (thread dc796adc) */
  an.appendChild(e("rect",{x:xAnvil-8,y:ay-M.spinR,width:8,height:M.spinR*2,
    fill:"var(--edge)",stroke:"var(--tmark)","stroke-width":1}));
  root.appendChild(an);

  const sp = part("spindle");
  sp.appendChild(e("rect",{x:xS,y:ay-M.spinR,width:xSh-xS+14,height:M.spinR*2,rx:4,
    fill:"url(#cyl)",stroke:"var(--edge)","stroke-width":1.5}));
  /* brazed carbide measuring tip, matching the anvil's (thread dc796adc) */
  sp.appendChild(e("rect",{x:xS,y:ay-M.spinR,width:8,height:M.spinR*2,
    fill:"var(--edge)",stroke:"var(--tmark)","stroke-width":1}));
  root.appendChild(sp);

  /* ---- frame: "micrometer frame.dxf" mapped onto the throat ------------
     ⭐ The DXF outline is traced entity by entity — curved outer walls, the
     asymmetric bottom sweep, the anvil column, the sleeve boss and the lock
     web are all its geometry, not invented. The mapping is affine: FX pins
     the DXF's inner throat walls (u 0.134 and 0.342) to this tool's xLi and
     xRi, FY hangs the DXF's top bar just under the spindle; the vertical
     scale is 0.62 of the horizontal so the frame keeps our throat/depth
     proportions while keeping the DXF's arcs. Every size shares the shape —
     bigger micrometers just get a bigger throat, so the whole casting grows. */
  const xRi = xSh - fw;
  const sX = (xRi - xLi) / 0.208;
  /* the LEFT overhang and frame top always use the 0–1 scale, so the
     casting's left flank and crown are the same SIZE on every frame — only
     the throat and depth grow */
  const sXL = (M.throat(0) - fw + M.anvilLen) / 0.208;
  const sY = 0.62 * sX;
  /* ⭐ the throat maps 1:1 onto xLi..xRi, but the OVERHANGS beyond it are
     compressed to 0.85 — the casting read slightly too wide (811aa937) */
  const FX = (u)=>{
    if (u < 0.134) return Math.round(xLi + (u - 0.134) * sXL * 0.85);
    if (u > 0.342) return Math.round(xRi + (u - 0.342) * sX * 0.85);
    return Math.round(xLi + (u - 0.134) * sX);
  };
  /* 2b50 the frame rides HIGH: its column tops sit above the spindle centreline,
     so the anvil and spindle (drawn first) tuck BEHIND the casting and emerge
     from it (Carter, 2026-09-01). */
  /* ⛔ above the hang line the 0–1 scale is used for EVERY size, so the
     frame TOP never rises — only the throat deepens downward. This was the
     last motion left after anchoring the anvil and the left flank
     (Carter, 2026-08-31). */
  const sY0 = 0.62 * sXL;
  const FY = (w)=>{ const d = (-w - 0.042); return Math.round((ay - 8) + d * (d < 0 ? sY0 : sY)); };
  /* ⚠  The DXF's INTERIOR tabs — the stepped left-column top and the web
     hanging under the spindle line — were LOCATORS marking where the anvil
     and spindle sit, not frame features (Carter, 2026-08-31). The outline
     here drops them: the inner walls rise clean to the anvil/spindle line
     and the drawn anvil and spindle occupy those spots. The far-left flank
     is also stood up ~twice as vertical as the DXF drew it. */
  const fr = part("frame");
  fr.appendChild(e("path",{d:
    "M " + FX(.470) + " " + FY(-.024) +
    " L " + FX(.468) + " " + FY(-.014) +
    " L " + FX(.345) + " " + FY(-.015) +
    " L " + FX(.341) + " " + FY(-.042) +
    " L " + FX(.342) + " " + FY(-.117) +
    " Q " + FX(.358) + " " + FY(-.246) + " " + FX(.229) + " " + FY(-.254) +
    " Q " + FX(.118) + " " + FY(-.251) + " " + FX(.134) + " " + FY(-.090) +
    /* ⭐ the left column rises to the SAME height as the sleeve boss — tops
       colinear, so the anvil sits fully behind the casting (53c8886a) */
    " L " + FX(.134) + " " + FY(-.015) +
    " L " + FX(.084) + " " + FY(-.015) +
    " Q " + FX(.081) + " " + FY(-.020) + " " + FX(.081) + " " + FY(-.024) +
    " C " + FX(.081) + " " + FY(-.027) + " " + FX(.077) + " " + FY(-.098) + " " + FX(.077) + " " + FY(-.098) +
    " C " + FX(.076) + " " + FY(-.099) + " " + FX(.056) + " " + FY(-.208) + " " + FX(.055) + " " + FY(-.213) +
    " C " + FX(.052) + " " + FY(-.218) + " " + FX(.060) + " " + FY(-.281) + " " + FX(.070) + " " + FY(-.303) +
    " C " + FX(.088) + " " + FY(-.325) + " " + FX(.134) + " " + FY(-.402) + " " + FX(.278) + " " + FY(-.373) +
    " Q " + FX(.420) + " " + FY(-.336) + " " + FX(.432) + " " + FY(-.194) +
    " Q " + FX(.434) + " " + FY(-.159) + " " + FX(.462) + " " + FY(-.141) +
    " L " + FX(.469) + " " + FY(-.123) + " Z",
    fill:"url(#castTint)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  root.appendChild(fr);

  /* the size tag: its OWN anatomy part (052bf01d), slightly smaller and up-left
     of the band centre (edb15670), logo on its right like the dial face —
     ⛔ its colour is FIXED and never follows the frame tint (Carter). */
  const tag = part("sizetag");
  const padW = Math.min(270, (xRi-xLi)*.90), padH = 48;
  /* the pill never slides under the reading window: on the wide frames it
     is held left of the window's edge (Carter, 2026-09-01) */
  const padCx = Math.min((FX(.070)+FX(.420))/2 - 12, M.winX - 40 - padW/2);
  const padCy = (FY(-.254) + FY(-.373))/2 - 4;
  /* ⭐ extruded bezel (Carter, 2026-09-01): a shadow pill offset below,
     a thick rim, and a light inner ring catching the top edge */
  tag.appendChild(e("rect",{x:padCx-padW/2,y:padCy-padH/2+3,width:padW,height:padH,rx:padH/2,
    fill:"var(--edge)",opacity:.6}));
  tag.appendChild(e("rect",{x:padCx-padW/2,y:padCy-padH/2,width:padW,height:padH,rx:padH/2,
    fill:"var(--cast-lo)",stroke:"var(--edge)","stroke-width":3}));
  tag.appendChild(e("rect",{x:padCx-padW/2+3,y:padCy-padH/2+3,width:padW-6,height:padH-6,rx:(padH-6)/2,
    fill:"none",stroke:"var(--steel-hi)","stroke-width":1.2,opacity:.3}));
  tag.appendChild(e("text",{x:padCx-16,y:padCy+7,"text-anchor":"middle","font-size":21,
    "font-weight":700,"font-family":DISP,"letter-spacing":"0.05em",
    fill:"var(--dialface)"}, b + "–" + (b+1) + '"  ' + (vernOn ? ".0001" : ".001") + '"'));
  const plg = e("image",{x:padCx+padW/2-40,y:padCy-15,width:30,height:30,
    preserveAspectRatio:"xMidYMid meet"});
  plg.setAttribute("href", LOGO);
  plg.setAttributeNS(XL, "xlink:href", LOGO);
  tag.appendChild(plg);
  root.appendChild(tag);
  /* ---- sleeve -------------------------------------------------------- */
  const sv = part("sleeve");
  /* (the fluted shoulder ridges were removed — thread 2d7a17f3) */
  sv.appendChild(e("rect",{x:xSh,y:ay-M.sleeveR,width:sleeveEnd-xSh,
    height:M.sleeveR*2,rx:10,fill:"url(#cyl)",stroke:"var(--edge)","stroke-width":1.5}));
  sv.appendChild(e("line",{x1:xSh+40,y1:ay,x2:Math.min(S.anatomy ? sleeveEnd - 20 : thX, sleeveEnd),y2:ay,
    stroke:"var(--tmark)","stroke-width":1.6}));
  /* ⭐ the zero station is a full MAJOR graduation — line and "0" numeral —
     exactly like 1, 2, 3 (Carter, 2026-09-01, superseding 5129b8a0) */
  for (let i = 0; i <= 40; i++){
    const x = xz + (i / 40) * M.L;
    /* the station AT the edge is part of the reading — draw it. In ANATOMY
       mode draw ALL of them: the thimble still covers them on the tool, but
       the isolated part thumbnail then shows the whole scale (Carter). */
    if (x > thX + 1 && !S.anatomy) break;
    const big = (i % 4 === 0), mid = (i % 2 === 0);
    sv.appendChild(e("line",{x1:x,y1:ay,x2:x,y2:ay + (big ? 26 : mid ? 19 : 12),
      stroke:"var(--tmark)","stroke-width": big ? 1.7 : mid ? 1.2 : .9}));
    if (big) sv.appendChild(e("text",{x:x-4,y:ay+41,"text-anchor":"middle","font-size":11,
      "font-weight":700,"font-family":MONOF(),fill:"var(--tmark)"}, String((i/4) % 10)));   /* inch end reads 0, not 10 */
  }
  root.appendChild(sv);

  /* ⭐ THE VERNIER IS ENGRAVED ON THE SLEEVE AND IS ALWAYS READABLE. Its lines
     start hard against the shoulder, left of the sleeve's zero, so the thimble
     can never cover all of them — at 0.000 there is still a clear strip. They
     simply lengthen as the thimble backs off. */
  if (vernOn){
    const vn = part("vernier");
    const vx0 = xSh + 30;   /* nudged right — thread 98a4cfe1 */
    const vx1 = S.anatomy ? sleeveEnd - 24 : Math.min(thX - 2, sleeveEnd - 4);   /* full-length + bolder in anatomy mode */
    for (let j = 0; j <= 9; j++){
      const a = (2*Math.PI/25) * 0.9 * j;
      if (Math.cos(a) <= 0.05) continue;
      const y = ay - M.sleeveR * Math.sin(a);
      const op = Math.min(1, Math.cos(a)*1.4);
      if (vx1 > vx0 + 4)
        vn.appendChild(e("line",{x1:vx0,y1:y,x2:vx1,y2:y,
          stroke: j === p.vern ? "var(--needle)" : "var(--tmark)",
          "stroke-width": j === p.vern ? 2.2 : (S.anatomy ? 1.7 : 1), opacity: op}));
      if (Math.cos(a) > .3)
        vn.appendChild(e("text",{x:vx0-5,y:y+4,"text-anchor":"end","font-size":11,
          "font-weight": j === p.vern ? 700 : 400,"font-family":MONOF(),
          fill: j === p.vern ? "var(--needle)" : "var(--tmark)", opacity:op},
          String(j)));
    }
    root.appendChild(vn);
  }

  /* ---- thimble: straight cylinder, equal small chamfer at both ends --- */
  const ch = 5;
  /* ⭐ the drawn edge sits EXACTLY on the logical edge: at 0.0000 the
     thimble's left edge lands on the centre of the zero graduation line —
     no gap (Carter, 2026-09-01). The station at the edge is still drawn, so
     its left half peeks out from under the edge, the way the real bevel
     splits the line it is sitting on. */
  /* the drawn edge sits at the RIGHT edge of the graduation line at zero —
     flush with the stroke, not its centre (Carter, 2026-09-01) */
  const thV = thX + 1;
  const th = part("thimble");
  th.appendChild(e("path",{d:"M " + thV + " " + (ay-M.thR+ch) +
    " L " + (thV+ch) + " " + (ay-M.thR) +
    " L " + (thX+M.thLen-ch) + " " + (ay-M.thR) +
    " L " + (thX+M.thLen) + " " + (ay-M.thR+ch) +
    " L " + (thX+M.thLen) + " " + (ay+M.thR-ch) +
    " L " + (thX+M.thLen-ch) + " " + (ay+M.thR) +
    " L " + (thV+ch) + " " + (ay+M.thR) +
    " L " + thV + " " + (ay+M.thR-ch) + " Z",
    fill:"url(#cyl)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  th.appendChild(e("rect",{x:thX+M.thLen-104,y:ay-M.thR,width:100,height:M.thR*2,
    fill:"url(#knurl)"}));
  th.appendChild(e("rect",{x:thX+M.thLen-104,y:ay-M.thR,width:100,height:M.thR*2,
    fill:"url(#cyl)",opacity:.5}));
  for (let k = -14; k <= 14; k++){
    const kn = p.thimbleN + k, kk = ((kn % 25) + 25) % 25;
    const a  = (2*Math.PI/25) * (kn - p.thimbleF);
    if (Math.cos(a) <= 0.02) continue;
    const y  = ay - M.thR * Math.sin(a);
    const op = Math.min(1, Math.cos(a) * 1.35);
    const long = (kk % 5 === 0);
    th.appendChild(e("line",{x1:thX+5,y1:y,x2:thX + (long ? 40 : 26),y2:y,
      stroke:"var(--tmark)","stroke-width": long ? 1.7 : .9, opacity:op}));
    if (long) th.appendChild(e("text",{x:thX+48,y:y+5,"font-size":14,"font-weight":700,
      "font-family":MONOF(),fill:"var(--tmark)",opacity:op}, String(kk)));
  }
  root.appendChild(th);

  const rt = part("ratchet");
  rt.appendChild(e("rect",{x:thX+M.thLen,y:ay-M.ratR,width:M.ratLen,height:M.ratR*2,rx:8,
    fill:"url(#knurl)"}));
  rt.appendChild(e("rect",{x:thX+M.thLen,y:ay-M.ratR,width:M.ratLen,height:M.ratR*2,rx:8,
    fill:"url(#cyl)",opacity:.55,stroke:"var(--edge)","stroke-width":1.4}));
  root.appendChild(rt);

  root.appendChild(lockLever("spinlock", xSh - fw/2, ay, 17));

  if (S.window) drawReadingWindow(root, p, vernOn);
  return p;
}

/* the magnified, unrolled reading window */
function drawReadingWindow(root, p, vernOn){
  const wy = M.winY(), wx = M.wx, half = M.winHalf, VS = M.TS * 0.9;
  const x0 = M.winX, x1 = M.winX + M.winW, wTop = M.winTop();
  const win = g({});
  win.appendChild(e("rect",{x:x0,y:wTop,width:M.winW,height:M.boxH(),rx:10,
    fill:"var(--win-bg)",stroke:"var(--line)","stroke-width":1.5}));
  win.appendChild(e("text",{x:x0+20,y:wTop+30,"font-size":13,"font-weight":600,
    "letter-spacing":"0.16em","font-family":DISP,fill:"var(--win-ink)",opacity:.75},
    "READING WINDOW"));
  win.appendChild(e("text",{x:wx+14,y:wTop+30,"font-size":12,
    "font-family":DISP,"letter-spacing":"0.12em",fill:"var(--win-ink)",opacity:.5},
    "THIMBLE"));

  win.appendChild(e("line",{x1:x0+34,y1:wy,x2:wx,y2:wy,
    stroke:"var(--win-ink)","stroke-width":2}));
  /* ⭐ sleeve and thimble numerals at double size; the vernier's stay small on
     purpose — they are the one column that has to fit ten of them (Carter). */
  /* the zero station is a full major graduation here too (2026-09-01) */
  for (let i = 0; i <= 40; i++){
    const x = wx - ((p.frac - i*250) / 10000) * M.WPPI;
    if (x < x0 + 38 || x > wx + 1) continue;
    const big = (i % 4 === 0), mid = (i % 2 === 0);
    win.appendChild(e("line",{x1:x,y1:wy,x2:x,y2:wy + (big ? 34 : mid ? 25 : 17),
      stroke:"var(--win-ink)","stroke-width": big ? 2.2 : mid ? 1.7 : 1.2}));
    if (big) win.appendChild(e("text",{x:x,y:wy+66,"text-anchor":"middle","font-size":32,
      "font-weight":700,"font-family":MONOF(),fill:"var(--win-ink)"}, String((i/4) % 10)));
  }
  if (vernOn) for (let j = 0; j <= 9; j++){
    const y = wy - j * VS, hit = (j === p.vern);
    win.appendChild(e("line",{x1:wx-150,y1:y,x2:wx-3,y2:y,
      stroke: hit ? "var(--needle)" : "var(--win-ink)","stroke-width": hit ? 2.8 : 1.3}));
    win.appendChild(e("text",{x:wx-160,y:y+5,"text-anchor":"end","font-size":14,
      "font-weight": hit ? 700 : 400,"font-family":MONOF(),
      fill: hit ? "var(--needle)" : "var(--win-ink)"}, String(j)));
  }
  win.appendChild(e("rect",{x:wx+1.5,y:wy-half,width:x1-wx-17.5,height:half*2,
    fill:"var(--win-ink)",opacity:.05}));
  win.appendChild(e("line",{x1:wx+1.5,y1:wy-half,x2:wx+1.5,y2:wy+half,   /* edge at the station line's right edge */
    stroke:"var(--win-ink)","stroke-width":3,opacity:.55}));
  for (let k = -14; k <= 14; k++){
    const kn = p.thimbleN + k;
    const y = wy - M.TS * (kn - p.thimbleF);
    if (y < wy - half + 6 || y > wy + half - 6) continue;
    const kk = ((kn % 25) + 25) % 25, long = (kk % 5 === 0);
    win.appendChild(e("line",{x1:wx+3,y1:y,x2:wx + (long ? 140 : 100),y2:y,
      stroke:"var(--win-ink)","stroke-width": long ? 2.2 : 1.3}));
    if (long) win.appendChild(e("text",{x:wx+152,y:y+10,"font-size":30,"font-weight":700,
      "font-family":MONOF(),fill:"var(--win-ink)"}, String(kk)));
  }
  root.appendChild(win);
}

/* the depth mic's lock — a BLACK KNURLED SCREW HEAD per Carter's reference
   crop (2026-08-31), not the paddle the outside mic wears. The slot turns
   90° with the lock; the head pulses red when locked. */
function lockKnob(id, cx, cy, r){
  const p = part(id, {"data-lock":"1", style:"cursor:pointer"});
  p.appendChild(e("circle",{cx:cx,cy:cy,r:r+3.5,fill:"var(--steel-lo)",
    stroke:"var(--edge)","stroke-width":1.2}));
  p.appendChild(e("circle",{cx:cx,cy:cy,r:r,fill:"var(--tmark)",
    stroke:"var(--edge)","stroke-width":1.2}));
  p.appendChild(e("circle",{cx:cx,cy:cy,r:r-2.5,fill:"none",opacity:.5,
    stroke:"var(--steel-lo)","stroke-width":2.2,"stroke-dasharray":"2 2.8"}));
  const rot = g({transform:"rotate(" + (90 * S.lockT).toFixed(2) + " " + cx + " " + cy + ")"});
  rot.appendChild(e("line",{x1:cx-r*0.58,y1:cy,x2:cx+r*0.58,y2:cy,
    stroke:"var(--steel-lo)","stroke-width":3,"stroke-linecap":"round",opacity:.85}));
  p.appendChild(rot);
  if (S.lockT > 0.55){
    p.appendChild(e("circle",{cx:cx,cy:cy,r:r+3.5,fill:"var(--needle)",
      class:"ii-lockpulse","pointer-events":"none"}));
  }
  return p;
}

/* ============================================================ DEPTH MIC ==
   ⭐ FIRST PASS (Carter asked to "begin creation", 2026-08-31). A vertical
   column: ratchet cap on top, thimble descending over a vertical sleeve, a
   hardened base bar at the bottom, and the measuring rod running down out of
   the base by the reading. THE SCALES ARE REVERSED — the teaching point of a
   depth mic: the thimble COVERS the sleeve as the reading grows, the sleeve
   counts up toward the base, the visible numbers are the ones NOT yet
   reached, and the thimble numbers run backwards too. .001 only for now —
   vernier depth mics exist but are not drawn yet. Rods swap 0–1 … 3–4
   through the same Range control, sharing S.mic state and micParts(). */
const DM = (()=>{
  const P = 155;
  return {
    W:1980, P:P, cx:555, L:P,   /* canvas at the desktop tile's aspect (~1.52) so the tool fills the tile; column centred in the band left of the window (Carter, 2026-09-01) */
    /* zero station: leaves room for the drum + cap standing at 0.000 */
    yz: 40 + Math.round(.44*P) + Math.round(1.60*P),
    /* thimble a touch wider than the tube it covers, nowhere near the old
       drum — the reference photo's proportions (Carter, 2026-08-31) */
    sleeveR: Math.round(.30*P), thR: Math.round(.34*P),
    thLen: Math.round(1.60*P), ratLen: Math.round(.44*P), ratR: Math.round(.19*P),
    baseHalf: Math.round(1.70*P), baseH: Math.round(.432*P),
    /* neck trimmed 60px from the tangency-width round (Carter, 2026-08-31) */
    bossW: 82, bossH: Math.round(.20*P),
    rodR: 9,
    /* ⛔ protrusion is TRUE SCALE and a function of the VALUE ALONE: P px
       per inch, exactly the thimble's travel down the sleeve, and the same
       length on every rod at the same reading (Carter, 2026-09-01) */
    prot: (b, frac) => Math.round((b + frac) * P),
    winX: 0, winK: 1   /* the reading window is the MIC'S, placed and scaled below */
  };
})();
DM.bossTop = DM.yz + DM.L + 30;
DM.baseTop = DM.bossTop + DM.bossH;
DM.baseBot = DM.baseTop + DM.baseH;
/* ⛔ the canvas is as tall as the FITTED rod needs at full extension, and
   the reading window sits at the BOTTOM RIGHT of it — the same size as the
   outside mic's — so the picker buttons at the top never cover it
   (Carter, 2026-09-01). Under the app's height clamp the 3–4 canvas lands
   right at the clamp, so the on-screen scale stays width-governed. */
/* ⛔ THE DEPTH WINDOW IS THE MIC WINDOW, SCALED (Carter, 2026-09-01): it is
   drawn with M's constants in local coordinates and the whole group is
   scaled by k so it renders the SAME on-screen size as the outside mic's.
   App: k = DM.W / M.W (the depth canvas is wider). Compact (Canvas): the
   canvas is cropped to content, so k solves cropW = leftPart + k·winW with
   k = cropW / M.W. */
if (compact){
  DM.winX = DM.cx + DM.baseHalf + 30;
  DM.winK = (DM.winX - (DM.cx - DM.baseHalf - 24) + 10) / (M.W - M.winW);
  DM.W    = DM.winX + Math.round(M.winW * DM.winK) + 10;
} else {
  DM.winK = DM.W / M.W;
  DM.winX = DM.W - Math.round(M.winW * DM.winK) - 10;
}
DM.boxH = () => (M.winHalf*2 + 88) * DM.winK;
DM.H    = () => DM.baseBot + DM.prot(S.mic.base, 1) + 44;
/* ⛔ TOP RIGHT, just under the picker (Carter, 2026-09-01): the window's top
   sits the same distance below the picker as the picker sits below the
   frame's top line, so the buttons read as centred between the two. The
   picker is HTML, so its bottom is measured and converted into viewBox
   units through the svg's live scale; 90 is the fallback when the stage
   has no layout yet (hidden tab, export). */
DM.wTop = () => {
  try {
    const r = svg.getBoundingClientRect();
    const pk = stage.querySelector(".ii-picker");
    if (r.width > 0 && r.height > 0 && pk) {
      const fw = S.frame ? S.frame.w : DM.W, fh = S.lastH || DM.H();
      const scale = Math.min(r.width / fw, r.height / fh);
      const gapPx = pk.getBoundingClientRect().top - stage.getBoundingClientRect().top;
      const top = Math.round((pk.getBoundingClientRect().bottom - r.top + gapPx) / scale);
      if (isFinite(top) && top > 0 && top < 400) return top;
    }
  } catch (_) {}
  return 90;
};

function drawDepthMic(root, v){
  const p = micParts(v);
  const b = p.base, cx = DM.cx;
  const frac = p.frac / 10000;
  /* EXACT: the thimble's bottom edge IS the reading pointer — never offset */
  const edgeY = DM.yz + frac * DM.L;
  const edgeV = edgeY + 1;   /* drawn edge at the graduation stroke's lower edge, like the outside mic */
  const drumTop = edgeV - DM.thLen;

  /* ---- rod first, so it vanishes into the base ------------------------ */
  const rod = part("dmrod");
  const prot = DM.prot(b, frac);
  rod.appendChild(e("rect",{x:cx-DM.rodR,y:DM.baseTop-6,width:DM.rodR*2,height:DM.baseH+6+prot,rx:3,
    fill:"url(#cylV)",stroke:"var(--edge)","stroke-width":1.4}));
  rod.appendChild(e("rect",{x:cx-DM.rodR,y:DM.baseBot+prot-6,width:DM.rodR*2,height:6,
    fill:"var(--edge)",stroke:"var(--tmark)","stroke-width":1}));
  root.appendChild(rod);

  /* ---- base bar: reference face is the BOTTOM. Radiused ends and a
     fillet sweeping up into the centre hub, base and hub one casting —
     matching depthmic.png (Carter, 2026-08-31) ------------------------- */
  const ba = part("dmbase");
  const BH = DM.baseHalf, bt = DM.baseTop, bb = DM.baseBot;
  /* generous radii — 3x the first pass (Carter, 2026-08-31): big rounds on
     the ends, a wide low fillet sweeping up into the hub */
  const bw = Math.round(DM.bossW/2), yb = DM.bossTop - 14, fh = 58, fv = 36, er = 47;
  ba.appendChild(e("path",{d:
    "M " + (cx-BH) + " " + (bb-5) +
    " Q " + (cx-BH) + " " + bb + " " + (cx-BH+8) + " " + bb +
    " L " + (cx+BH-8) + " " + bb +
    " Q " + (cx+BH) + " " + bb + " " + (cx+BH) + " " + (bb-5) +
    " L " + (cx+BH) + " " + (bt+er) +
    " Q " + (cx+BH) + " " + bt + " " + (cx+BH-er) + " " + bt +
    " L " + (cx+bw+fh) + " " + bt +
    " Q " + (cx+bw) + " " + bt + " " + (cx+bw) + " " + (bt-fv) +
    " L " + (cx+bw) + " " + (yb+6) +
    " Q " + (cx+bw) + " " + yb + " " + (cx+bw-6) + " " + yb +
    " L " + (cx-bw+6) + " " + yb +
    " Q " + (cx-bw) + " " + yb + " " + (cx-bw) + " " + (yb+6) +
    " L " + (cx-bw) + " " + (bt-fv) +
    " Q " + (cx-bw) + " " + bt + " " + (cx-bw-fh) + " " + bt +
    " L " + (cx-BH+er) + " " + bt +
    " Q " + (cx-BH) + " " + bt + " " + (cx-BH) + " " + (bt+er) + " Z",
    fill:"url(#brush)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  /* the maker's mark rides the left side of the base */
  const blg = e("image",{x:cx-200,y:DM.baseTop + Math.round((DM.baseH-30)/2),width:30,height:30,
    preserveAspectRatio:"xMidYMid meet"});
  blg.setAttribute("href", LOGO);
  blg.setAttributeNS(XL, "xlink:href", LOGO);
  ba.appendChild(blg);
  root.appendChild(ba);

  /* size + increment ETCHED straight on the base — no pill, dark grey,
     increment on the centre of the base with the range above it, matching
     depthmic.png (Carter, 2026-08-31) */
  const tag = part("dmtag");
  tag.appendChild(e("text",{x:cx-140,y:DM.baseTop+30,"text-anchor":"middle","font-size":14,
    "font-weight":700,"font-family":DISP,"letter-spacing":"0.05em",
    fill:"var(--edge)"}, b + "–" + (b+1) + '"'));
  tag.appendChild(e("text",{x:cx-140,y:DM.baseTop+47,"text-anchor":"middle","font-size":12,
    "font-weight":600,"font-family":DISP,"letter-spacing":"0.05em",
    fill:"var(--edge)"}, '.001"'));
  root.appendChild(tag);

  /* ---- sleeve: vertical tube, REVERSED scale -------------------------- */
  const sv = part("dmsleeve");
  sv.appendChild(e("rect",{x:cx-DM.sleeveR,y:DM.yz-60,width:DM.sleeveR*2,height:DM.bossTop-(DM.yz-60)+2,rx:8,
    fill:"url(#cylV)",stroke:"var(--edge)","stroke-width":1.5}));
  sv.appendChild(e("line",{x1:cx,y1:S.anatomy ? DM.yz : edgeY,x2:cx,y2:DM.bossTop-10,
    stroke:"var(--tmark)","stroke-width":1.6}));
  /* ⭐ REVERSED: station i sits (i/40) in BELOW the zero line, so numbers
     count UP toward the base and the thimble covers them as the reading
     grows. Only the revealed side is drawn — the station AT the edge
     included, exactly like the outside mic. */
  for (let i = 0; i <= 40; i++){
    const y = DM.yz + (i / 40) * DM.L;
    if (y < edgeY - 1 && !S.anatomy) continue;   /* anatomy: full scale for the thumbnail */
    const big = (i % 4 === 0), mid = (i % 2 === 0);
    sv.appendChild(e("line",{x1:cx,y1:y,x2:cx + (big ? 26 : mid ? 19 : 12),y2:y,
      stroke:"var(--tmark)","stroke-width": big ? 1.7 : mid ? 1.2 : .9}));
    if (big) sv.appendChild(e("text",{x:cx+36,y:y+4,"text-anchor":"middle","font-size":11,
      "font-weight":700,"font-family":MONOF(),fill:"var(--tmark)"}, String((i/4) % 10)));
  }
  root.appendChild(sv);

  /* ---- thimble: descends over the sleeve, marks in reverse ------------ */
  const ch = 5;
  const th = part("dmthimble");
  th.appendChild(e("path",{d:"M " + (cx-DM.thR) + " " + (edgeV-ch) +
    " L " + (cx-DM.thR+ch) + " " + edgeV +
    " L " + (cx+DM.thR-ch) + " " + edgeV +
    " L " + (cx+DM.thR) + " " + (edgeV-ch) +
    " L " + (cx+DM.thR) + " " + (drumTop+ch) +
    " L " + (cx+DM.thR-ch) + " " + drumTop +
    " L " + (cx-DM.thR+ch) + " " + drumTop +
    " L " + (cx-DM.thR) + " " + (drumTop+ch) + " Z",
    fill:"url(#cylV)",stroke:"var(--edge)","stroke-width":1.5,"stroke-linejoin":"round"}));
  th.appendChild(e("rect",{x:cx-DM.thR,y:drumTop+4,width:DM.thR*2,height:100,fill:"url(#knurl)"}));
  th.appendChild(e("rect",{x:cx-DM.thR,y:drumTop+4,width:DM.thR*2,height:100,
    fill:"url(#cylV)",opacity:.5}));
  /* ⛔ RIGHTY TIGHTY (Carter, 2026-08-31): a right-hand screw advancing
     DOWN turns clockwise seen from above, so the drum's front face sweeps
     LEFT as the reading grows — marks drift left past the datum and the
     next-higher number enters from the RIGHT. The mark at the datum is
     still exactly the thousandths count. */
  for (let k = -14; k <= 14; k++){
    const kn = p.thimbleN + k, kk = ((kn % 25) + 25) % 25;
    const a  = (2*Math.PI/25) * (kn - p.thimbleF);
    if (Math.cos(a) <= 0.02) continue;
    const x  = cx + DM.thR * Math.sin(a);
    const op = Math.min(1, Math.cos(a) * 1.35);
    const long = (kk % 5 === 0);
    th.appendChild(e("line",{x1:x,y1:edgeV-5,x2:x,y2:edgeV - (long ? 40 : 26),
      stroke:"var(--tmark)","stroke-width": long ? 1.7 : .9, opacity:op}));
    if (long) th.appendChild(e("text",{x:x,y:edgeV-48,"text-anchor":"middle","font-size":14,
      "font-weight":700,"font-family":MONOF(),fill:"var(--tmark)",opacity:op}, String(kk)));
  }
  root.appendChild(th);

  /* the lock: a black knurled screw on the centre of the base face */
  root.appendChild(lockKnob("dmlock", cx, DM.baseTop + 14, 20));

  const rt = part("dmratchet");
  rt.appendChild(e("rect",{x:cx-DM.ratR,y:drumTop-DM.ratLen,width:DM.ratR*2,height:DM.ratLen,rx:8,
    fill:"url(#knurl)"}));
  rt.appendChild(e("rect",{x:cx-DM.ratR,y:drumTop-DM.ratLen,width:DM.ratR*2,height:DM.ratLen,rx:8,
    fill:"url(#cylV)",opacity:.55,stroke:"var(--edge)","stroke-width":1.4}));
  root.appendChild(rt);

  if (S.window) drawDepthWindow(root, p);
  return p;
}

/* the depth mic's reading window sits BESIDE the column — the tool is tall
   and narrow, so the unrolled scales go to the right instead of below */
function drawDepthWindow(root, p){
  /* local coordinates: the mic window's own box, (0,0) top-left, then the
     group is placed bottom-right and scaled by DM.winK */
  const half = M.winHalf, wy = 50 + half, wx = M.wx - M.winX, x0 = 0, x1 = M.winW;
  const win = g({transform:"translate(" + DM.winX + " " + DM.wTop() + ") scale(" + DM.winK + ")"});
  win.appendChild(e("rect",{x:x0,y:0,width:M.winW,height:half*2+88,rx:10,
    fill:"var(--win-bg)",stroke:"var(--line)","stroke-width":1.5}));
  win.appendChild(e("text",{x:x0+20,y:30,"font-size":13,"font-weight":600,
    "letter-spacing":"0.16em","font-family":DISP,fill:"var(--win-ink)",opacity:.75},
    "READING WINDOW \u00b7 SCALE REVERSED"));
  win.appendChild(e("text",{x:wx+14,y:30,"font-size":12,
    "font-family":DISP,"letter-spacing":"0.12em",fill:"var(--win-ink)",opacity:.5},
    "THIMBLE"));
  win.appendChild(e("line",{x1:x0+34,y1:wy,x2:wx,y2:wy,
    stroke:"var(--win-ink)","stroke-width":2}));
  /* revealed stations are the ones the thimble has NOT reached — values
     ABOVE the current reading, growing away from the edge */
  for (let i = 0; i <= 40; i++){
    const x = wx - ((i*250 - p.frac) / 10000) * M.WPPI;
    if (x < x0 + 38 || x > wx + 1) continue;
    const big = (i % 4 === 0), mid = (i % 2 === 0);
    win.appendChild(e("line",{x1:x,y1:wy,x2:x,y2:wy + (big ? 34 : mid ? 25 : 17),
      stroke:"var(--win-ink)","stroke-width": big ? 2.2 : mid ? 1.7 : 1.2}));
    if (big) win.appendChild(e("text",{x:x,y:wy+66,"text-anchor":"middle","font-size":32,
      "font-weight":700,"font-family":MONOF(),fill:"var(--win-ink)"}, String((i/4) % 10)));
  }
  win.appendChild(e("rect",{x:wx+1.5,y:wy-half,width:x1-wx-17.5,height:half*2,
    fill:"var(--win-ink)",opacity:.05}));
  win.appendChild(e("line",{x1:wx+1.5,y1:wy-half,x2:wx+1.5,y2:wy+half,
    stroke:"var(--win-ink)","stroke-width":3,opacity:.55}));
  for (let k = -14; k <= 14; k++){
    const kn = p.thimbleN + k;
    const y = wy + M.TS * (kn - p.thimbleF);   /* reversed: counts DOWN the drum */
    if (y < wy - half + 6 || y > wy + half - 6) continue;
    const kk = ((kn % 25) + 25) % 25, long = (kk % 5 === 0);
    win.appendChild(e("line",{x1:wx+3,y1:y,x2:wx + (long ? 140 : 100),y2:y,
      stroke:"var(--win-ink)","stroke-width": long ? 2.2 : 1.3}));
    if (long) win.appendChild(e("text",{x:wx+152,y:y+10,"font-size":30,"font-weight":700,
      "font-family":MONOF(),fill:"var(--win-ink)"}, String(kk)));
  }
  root.appendChild(win);
}

/* ------------------------------------------------- the readout, in the SVG
   Only drawn when an export asks for it, so a quiz graphic stays a question
   and an answer key stays an answer key. */
const READ_H = 330;
function drawExportReadout(root, W, top, bd, value){
  /* large type — this panel is read at page width (Carter, 2026-09-01) */
  const pad = 26, panel = g({});
  panel.appendChild(e("rect",{x:pad,y:top,width:W-pad*2,height:READ_H-20,rx:12,
    fill:"var(--win-bg)",stroke:"var(--line)","stroke-width":1.5}));
  panel.appendChild(e("text",{x:pad+26,y:top+36,"font-size":16,"font-weight":600,
    "letter-spacing":"0.16em","font-family":DISP,fill:"var(--win-ink)",opacity:.7},
    "DIGITAL READOUT"));
  panel.appendChild(e("text",{x:pad+26,y:top+118,"font-size":72,"font-weight":700,
    "font-family":"DTC LCD," + MONOF(),"letter-spacing":"0.04em",fill:"var(--win-ink)"}, value + " in"));
  const rowY0 = top + 158, pitch = 34;
  bd.rows.forEach((r, i)=>{
    const y = rowY0 + i*pitch;
    panel.appendChild(e("text",{x:pad+26,y:y,"font-size":22,"font-family":DISP,
      "letter-spacing":"0.04em",fill:"var(--win-ink)",opacity:.72}, r[0]));
    panel.appendChild(e("text",{x:W-pad-210,y:y,"text-anchor":"end","font-size":21,
      "font-family":MONOF(),fill:"var(--win-ink)",opacity:.6}, r[1]));
    panel.appendChild(e("text",{x:W-pad-26,y:y,"text-anchor":"end","font-size":23,
      "font-weight":700,"font-family":MONOF(),fill:"var(--win-ink)"}, r[2]));
  });
  panel.appendChild(e("text",{x:W-pad-26,y:rowY0+bd.rows.length*pitch+6,
    "text-anchor":"end","font-size":21,"font-family":MONOF(),
    fill:"var(--win-ink)",opacity:.75}, bd.formula));
  root.appendChild(panel);
}

/* ----------------------------------------------------------------- render */
function render(){
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  const v = curValue();
  const W = S.tool === "caliper" ? C.W : S.tool === "depthmic" ? DM.W : M.W;
  let H = S.tool === "caliper" ? C.H : S.tool === "depthmic" ? DM.H() : M.H();
  const wantReadout = S.exportMode && S.exportMode.readout;
  if (wantReadout) H += READ_H;
  S.lastH = H;
  /* compact (Canvas/static): the depth canvas is cropped to its content */
  const x0 = (compact && S.tool === "depthmic") ? DM.cx - DM.baseHalf - 24 : 0;
  S.frame = { x: x0, y: 0, w: W - x0, h: H };
  /* a zoomed view (a selected part, or the glide home after releasing
     one) survives re-renders; the animation clears S.view when it lands */
  const vw = S.view || S.frame;
  svg.setAttribute("viewBox", `${vw.x} ${vw.y} ${vw.w} ${vw.h}`);
  /* the app's depth mic viewBox is near-square, so a wide stage letterboxes
     it — align the CONTENT right so the reading window meets the tile's
     right wall instead of floating in the centre band (Carter, 2026-09-01) */
  svg.setAttribute("preserveAspectRatio", (S.tool === "depthmic" && !compact) ? "xMaxYMid meet" : "xMidYMid meet");

  const defs = buildDefs();
  /* ⛔ the frame clip: the svg overflows so the LENS can hang off the edge,
     but the TOOL never leaves the frame — the caliper's depth bar runs off
     the right of the drawing by design and was crossing into the readout
     tile (Carter, 2026-09-01). The whole scene wears this clip; the lens
     layer sits outside it. */
  const fc = e("clipPath",{id: uid + "-frame"});
  fc.appendChild(e("rect",{x:x0,y:0,width:W - x0,height:H}));
  defs.appendChild(fc);
  if (S.lens){
    const lc = e("clipPath",{id: uid + "-lensClip"});
    lc.appendChild(e("circle",{cx:S.lens.x,cy:S.lens.y,r:LENS_R}));
    defs.appendChild(lc);
  }
  svg.appendChild(defs);

  const scene = g({id: uid + "-scene", "clip-path": "url(#" + uid + "-frame)"});
  svg.appendChild(scene);
  const info = S.tool === "caliper" ? drawCaliper(scene, v)
    : S.tool === "depthmic" ? drawDepthMic(scene, v) : drawMicrometer(scene, v);
  const bdData = breakdownRows(v, info);
  if (wantReadout) drawExportReadout(scene, W, H - READ_H + 8, bdData, fmt(v, decimals(v)));
  if (S.anatomy && !S.exportMode){
    syncAnatList();
    /* isolation: everything but the selected part goes translucent */
    if (S.anatSel) [...scene.children].forEach(ch => {
      if (ch.getAttribute("data-part") !== S.anatSel) ch.setAttribute("opacity", "0.22");
    });
  }
  if (S.lens) drawLens();
  if (!S.exportMode) paintReadout(v, bdData);
}

/* -------------------------------------------------------------- magnifier */
const LENS_R = 174, LENS_MIN = 1.5, LENS_MAX = 5.0;   /* doubled, then a third smaller (Carter, 2026-09-01) */
function drawLens(){
  const x = S.lens.x, y = S.lens.y, k = S.lensK, R = LENS_R;
  const layer = g({"pointer-events":"none"});
  const clipped = g({"clip-path":"url(#" + uid + "-lensClip)"});
  clipped.appendChild(e("circle",{cx:x,cy:y,r:R,fill:"var(--bench)"}));
  const u = e("use",{transform:`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`});
  u.setAttribute("href", "#" + uid + "-scene");
  u.setAttributeNS(XL, "xlink:href", "#" + uid + "-scene");
  clipped.appendChild(u);
  layer.appendChild(clipped);
  /* ⭐ rim and handle are ONE shape (Carter, 2026-09-01): the handle starts
     on the rim's centreline and both are drawn twice — a dark outline pass
     under a lighter fill pass — so they merge with one continuous edge. */
  const ux = Math.SQRT1_2, uy = Math.SQRT1_2, rr = R + 6;
  const hx0 = x + rr*ux, hy0 = y + rr*uy, hx1 = x + (rr + R*0.95)*ux, hy1 = y + (rr + R*0.95)*uy;
  layer.appendChild(e("line",{x1:hx0,y1:hy0,x2:hx1,y2:hy1,stroke:"var(--cast-lo)","stroke-width":22,"stroke-linecap":"round"}));
  layer.appendChild(e("circle",{cx:x,cy:y,r:rr,fill:"none",stroke:"var(--cast-lo)","stroke-width":18}));
  layer.appendChild(e("line",{x1:hx0,y1:hy0,x2:hx1,y2:hy1,stroke:"var(--cast)","stroke-width":15,"stroke-linecap":"round"}));
  layer.appendChild(e("circle",{cx:x,cy:y,r:rr,fill:"none",stroke:"var(--cast)","stroke-width":11}));
  layer.appendChild(e("circle",{cx:x,cy:y,r:R,fill:"none",stroke:"var(--steel-hi)","stroke-width":2}));
  if (!opts.static) layer.appendChild(e("text",{x:x,y:y-R-24,"text-anchor":"middle","font-size":13,
    "font-family":DISP,"letter-spacing":"0.14em",fill:"var(--teal-lit)"},
    k.toFixed(1) + "× · SCROLL TO ZOOM · CLICK TO PUT AWAY"));
  svg.appendChild(layer);
}

/* ----------------------------------------------------------------- readout */
/* ⭐ the breakdown is a MATH table (thread 38473efa): three columns — the
   part read, the count × unit in the numeral face, the subtotal — plus the
   whole sum written out as a formula underneath. */
function breakdownRows(v, info){
  const rows = [];
  let formula;
  /* every value carries the tool's own decimal count — 3 everywhere except
     the .0001 micrometer — and there is NO Reading row: the arithmetic strip
     below the table carries the total (Carter, 2026-09-01) */
  const d = decimals(v);
  if (S.tool === "caliper"){
    const thou = info.thou;
    const inches = Math.floor(thou / 1000);
    const tenths = Math.floor((thou - inches*1000) / 100);
    const dial   = thou - inches*1000 - tenths*100;
    rows.push(["Inches",  inches + " × 1.000",              fmt(inches, 3)]);
    rows.push(["Beam",    tenths + " × 0.100",              fmt(tenths/10, 3)]);
    rows.push(["Dial",    dial.toFixed(0) + " × 0.001",     fmt(dial/1000, 3)]);
    formula = fmt(inches,3) + " + " + fmt(tenths/10,3) + " + " + fmt(dial/1000,3) + " = " + fmt(v, d) + " in";
  } else {
    const p = info;
    rows.push([S.tool === "depthmic" ? "Rod" : "Size", "base", fmt(p.base, d)]);
    rows.push(["Sleeve",  (p.sleeveTT/250) + " × 0.025",     fmt(p.sleeveTT/10000, d)]);
    rows.push(["Thimble", p.thimbleN + " × 0.001",           fmt(p.thimbleN/1000, d)]);
    if (S.tool === "micrometer" && S.acc === 0.0001)
      rows.push(["Vernier", p.vern + " × 0.0001",            fmt(p.vern/10000, d)]);
    formula = fmt(p.base,d) + " + " + fmt(p.sleeveTT/10000,d) + " + " + fmt(p.thimbleN/1000,d)
      + (S.tool === "micrometer" && S.acc === 0.0001 ? " + " + fmt(p.vern/10000,d) : "")
      + " = " + fmt(v, d) + " in";
  }
  return { rows, formula };
}
function readoutRows(bd){
  if (!S.hideReadout) return bd;
  /* same row SHAPES with masked counts and values, so hiding the readout
     never resizes the tile (e50ab74d) and never leaks the answer */
  return S.tool === "caliper"
    ? { rows: [["Inches","· × 1.000","—"],["Beam","· × 0.100","—"],["Dial","· × 0.001","—"]],
        formula: "— + — + — = —" }
    : (S.tool === "micrometer" && S.acc === 0.0001
        ? { rows: [["Size","base","—"],["Sleeve","· × 0.025","—"],["Thimble","· × 0.001","—"],["Vernier","· × 0.0001","—"]],
            formula: "— + — + — + — = —" }
        : { rows: [[S.tool === "depthmic" ? "Rod" : "Size","base","—"],["Sleeve","· × 0.025","—"],["Thimble","· × 0.001","—"]],
            formula: "— + — + — = —" });
}
function paintReadout(v, bdData){
  const lcd = $("lcd"), bd = $("breakdown");
  lcd.classList.toggle("ii-hidden", S.hideReadout);
  lcd.classList.toggle("ii-is-locked", S.locked);
  $("lcdValue").textContent = S.hideReadout ? "—.———" : fmt(v, decimals(v));
  syncReadToggle();
  bd.innerHTML = "";
  /* the hint always carries the same instructional text — static, leaks
     nothing, and swapping it was the last thing resizing the tile */
  $("readHint").textContent = S.tool === "caliper"
    ? "Read the beam at the red index line on the slider, then add the dial hand. One dial revolution = 0.100 in, which is exactly one beam division."
    : S.tool === "depthmic"
    ? "The scale is REVERSED: the thimble covers the sleeve as the rod extends. Read the sleeve line at the thimble's edge — 0.025 in each — then add the thimble line at the datum."
    : (S.acc === 0.0001
        ? "Sleeve lines are 0.025 in, thimble lines 0.001 in. The vernier line that lines up with a thimble line is the 0.0001 digit."
        : "Sleeve lines are 0.025 in, thimble lines 0.001 in. No vernier on this tool — the thimble line at the datum is the last digit.");
  const rr = readoutRows(bdData);
  for (const r of rr.rows){
    const tr = document.createElement("tr");
    r.forEach((cell)=>{ const td = document.createElement("td");
      td.textContent = cell; tr.appendChild(td); });
    bd.appendChild(tr);
  }
  $("readForm").textContent = rr.formula;
}

/* ------------------------------------------------------- pointer plumbing */
function svgPt(evt){
  const pt = svg.createSVGPoint();
  pt.x = evt.clientX; pt.y = evt.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}
let drag = null;
svg.addEventListener("pointerdown", (ev)=>{
  const lk = ev.target.closest && ev.target.closest("[data-lock]");
  if (lk){ if (!opts.static) setLock(!S.locked); return; }
  if (S.magnifier || S.anatomy || S.locked) return;
  svg.setPointerCapture(ev.pointerId);
  const p0 = svgPt(ev);
  drag = { x: p0.x, y: p0.y, v: curValue() };
});
svg.addEventListener("pointermove", (ev)=>{
  if (S.magnifier) return;   /* the stage handles the lens (see below) */
  if (S.anatomy){ anatomyHover(ev); return; }
  if (!drag) return;
  const pt = svgPt(ev);
  /* the depth mic reads DOWNWARD, so its drag is vertical */
  const d = S.tool === "depthmic" ? (pt.y - drag.y) : (pt.x - drag.x);
  const perInch = S.tool === "caliper" ? C.P : S.tool === "depthmic" ? 900 : 1400;
  setValue(drag.v + (d / perInch) * (ev.shiftKey ? 0.15 : 1), false);
});
function endDrag(ev){
  if (drag){ drag = null; try{ svg.releasePointerCapture(ev.pointerId); }catch(_){} syncInput(); }
}
svg.addEventListener("pointerup", endDrag);
svg.addEventListener("pointercancel", endDrag);
svg.addEventListener("pointerleave", ()=>{
  if (S.anatomy) hideAnat();
});
/* the lens rides the pointer anywhere over the STAGE, so it can sit half
   off the drawing at the frame's edge, and clears only on leaving the stage */
stage.addEventListener("pointermove", (ev)=>{
  if (!S.magnifier) return;
  const p = svgPt(ev);
  /* the lens is for the measuring tool, never the readout panel */
  const overReadout = S.exportMode && S.exportMode.readout && p.y > S.lastH - READ_H;
  S.lens = overReadout ? null : {x:p.x, y:p.y};
  render();
});
stage.addEventListener("pointerleave", ()=>{
  if (S.magnifier && S.lens){ S.lens = null; render(); }
});
svg.addEventListener("click", (ev)=>{
  if (ev.target.closest && ev.target.closest("[data-lock]")) return;
  /* a click on the tool leaves either mode (Carter, 2026-09-01) */
  if (S.magnifier && !opts.static) setMag(false);
  else if (S.anatomy && !opts.static) setAnat(false);
});
svg.addEventListener("wheel", (ev)=>{
  /* scroll zooms the lens — static quiz graphics included (Carter,
     2026-09-01) — but only while the lens is actually showing, so the
     page still scrolls everywhere else */
  if (!S.magnifier || !S.lens) return;
  ev.preventDefault();
  S.lensK = clamp(S.lensK * (ev.deltaY < 0 ? 1.12 : 1/1.12), LENS_MIN, LENS_MAX);
  render();
}, {passive:false});

let inspHot = false;
root.addEventListener("pointerenter", ()=>{ inspHot = true; });
root.addEventListener("pointerleave", ()=>{ inspHot = false; });
document.addEventListener("keydown", (ev)=>{
  if (!inspHot && !root.contains(document.activeElement)) return;
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
  if (ev.key === "Escape"){ if (S.magnifier) setMag(false); if (S.anatomy) setAnat(false); return; }
  if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
  ev.preventDefault();
  const s = S.inc * (ev.shiftKey ? 10 : 1);
  setValue(curValue() + (ev.key === "ArrowRight" ? s : -s), false);
});

/* ----------------------------------------------------------------- anatomy */
let hot = null;
function anatomyHover(ev){
  const el = ev.target.closest ? ev.target.closest("[data-part]") : null;
  showPart(el, ev.clientX, ev.clientY);
}
function showPart(el, clientX, clientY){
  const id = el && el.getAttribute("data-part");
  if (hot && hot !== el) hot.removeAttribute("filter");
  if (!id || !PARTS[id]){ hideAnat(); return; }
  if (hot !== el){
    el.setAttribute("filter","drop-shadow(0 0 8px var(--teal-lit)) brightness(1.15)");
    hot = el;
  }
  const ev = { clientX, clientY };
  const rec = PARTS[id];
  anat.querySelector("b").textContent = rec[0];
  anat.querySelector("span").textContent = rec[1];
  anat.querySelector("i").textContent = rec[2] || "";
  paintAnatFig(el);
  anat.classList.add("ii-on");
  const r = stage.getBoundingClientRect();
  const w = anat.offsetWidth || 320, h = anat.offsetHeight || 130;
  let x = ev.clientX - r.left + 20, y = ev.clientY - r.top + 20;
  if (x + w > r.width - 8)  x = ev.clientX - r.left - w - 20;
  if (y + h > r.height - 8) y = ev.clientY - r.top - h - 20;
  anat.style.left = Math.max(8, x) + "px";
  anat.style.top  = Math.max(8, y) + "px";
}
/* cut the hovered assembly out of the live drawing and stand it on its own in
   the callout, squared up and padded so a long thin part still reads */
function paintAnatFig(el){
  const fig = $("anatFig");
  while (fig.firstChild) fig.removeChild(fig.firstChild);
  let b;
  try{ b = el.getBBox(); }catch(_){ return; }
  if (!b || (!b.width && !b.height)) return;   /* a hairline (the index line) has one zero dimension */
  const side = Math.max(b.width, b.height, 24) * 1.16;
  const cx = b.x + b.width/2, cy = b.y + b.height/2;
  fig.setAttribute("viewBox",
    (cx - side/2) + " " + (cy - side/2) + " " + side + " " + side);
  fig.appendChild(buildDefs());
  const clone = el.cloneNode(true);
  clone.removeAttribute("filter");
  fig.appendChild(clone);
}
function hideAnat(){
  anat.classList.remove("ii-on");
  if (hot){ hot.removeAttribute("filter"); hot = null; }
}

/* ⭐ THE PARTS LIST + ISOLATE-AND-ZOOM (Carter, 2026-09-02) */
function syncAnatList(){
  const list = $("anatList");
  if (list === DUMMY) return;
  if (list.getAttribute("data-tool") === S.tool && list.children.length){
    [...list.children].forEach(b => b.classList.toggle("ii-on", b.getAttribute("data-part-row") === S.anatSel));
    return;
  }
  list.setAttribute("data-tool", S.tool);
  list.innerHTML = "";
  const seen = new Set();
  svg.querySelectorAll("[data-part]").forEach(el => {
    const id = el.getAttribute("data-part");
    if (!PARTS[id] || seen.has(id)) return;
    seen.add(id);
    const b = document.createElement("button");
    b.type = "button"; b.className = "ii-anat-row"; b.setAttribute("data-part-row", id);
    b.textContent = PARTS[id][0];
    b.classList.toggle("ii-on", id === S.anatSel);
    /* hover a row = hover the part */
    b.addEventListener("pointerenter", (ev)=> showPart(svg.querySelector('[data-part="' + id + '"]'), ev.clientX, ev.clientY));
    b.addEventListener("pointermove",  (ev)=> showPart(svg.querySelector('[data-part="' + id + '"]'), ev.clientX, ev.clientY));
    b.addEventListener("pointerleave", ()=> hideAnat());
    b.addEventListener("click", ()=> selectPart(S.anatSel === id ? null : id));
    list.appendChild(b);
  });
}
/* the view a part deserves: its box, padded, fitted to the frame's aspect */
function viewFor(id){
  const el = svg.querySelector('[data-part="' + id + '"]');
  let b; try { b = el && el.getBBox(); } catch(_) { return null; }
  if (!b) return null;
  const F = S.frame;
  const A = F.w / F.h;
  let w = Math.max(b.width * 1.7 + 120, 260), h = Math.max(b.height * 1.7 + 120, 260 / A);
  if (w / h < A) w = h * A; else h = w / A;
  if (w >= F.w) return { x: F.x, y: F.y, w: F.w, h: F.h };
  const cx = b.x + b.width/2, cy = b.y + b.height/2;
  return { x: cx - w/2, y: cy - h/2, w, h };
}
function animateView(to, done){
  const cur = svg.viewBox.baseVal;
  const from = { x: cur.x, y: cur.y, w: cur.width, h: cur.height };
  if (S.viewAnim){ cancelAnimationFrame(S.viewAnim); S.viewAnim = null; }
  if (S.viewSnap){ clearTimeout(S.viewSnap); S.viewSnap = null; }
  const noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dur = noMotion ? 0 : 520, t0 = performance.now();
  let landed = false;
  const land = ()=>{
    if (landed) return; landed = true;
    S.viewAnim = null; S.viewSnap = null;
    svg.setAttribute("viewBox", `${to.x} ${to.y} ${to.w} ${to.h}`);
    if (done) done();
  };
  const step = (t)=>{
    const p = dur ? clamp((t - t0) / dur, 0, 1) : 1;
    const k = p < 0.5 ? 4*p*p*p : 1 - Math.pow(-2*p + 2, 3)/2;
    const v = { x: from.x + (to.x - from.x)*k, y: from.y + (to.y - from.y)*k,
                w: from.w + (to.w - from.w)*k, h: from.h + (to.h - from.h)*k };
    svg.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`);
    if (p < 1) S.viewAnim = requestAnimationFrame(step); else land();
  };
  S.viewAnim = requestAnimationFrame(step);
  /* rAF is dead in a hidden tab: snap to the end so the view is never stranded */
  S.viewSnap = setTimeout(land, dur + 80);
}
function selectPart(id){
  S.anatSel = id;
  if (id){
    const target = viewFor(id) || S.frame;
    render();                       /* isolation first, then the glide */
    S.view = target;
    animateView(target);
  } else {
    /* release: the translucency drops at once, the view glides home */
    render();
    animateView(S.frame, ()=>{ S.view = null; });
  }
}

/* -------------------------------------------------------------------- lock */
function setLock(on){
  S.locked = on;                       /* the STATE flips at once — motion is
                                          blocked from the first frame */
  $("lockBtn").setAttribute("aria-pressed", String(on));
  $("lockLbl").textContent = on ? "Locked" : "Lock";
  stage.classList.toggle("ii-is-locked", on);
  /* ⭐ the hardware eases home (Carter, 2026-08-31): the micrometer's lever
     swings its quarter turn and the caliper's screw seats down over ~340 ms,
     driven by S.lockT, which every lock drawing reads. */
  const from = S.lockT, to = on ? 1 : 0;
  if (S.lockAnim){ cancelAnimationFrame(S.lockAnim); S.lockAnim = null; }
  if (S.lockSnap){ clearTimeout(S.lockSnap); S.lockSnap = null; }
  const noMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (noMotion || Math.abs(to - from) < 1e-6){ S.lockT = to; render(); return; }
  const t0 = performance.now(), dur = 340;
  const tick = (t)=>{
    const q = clamp((t - t0) / dur, 0, 1);
    const k = q < 0.5 ? 2*q*q : 1 - Math.pow(-2*q + 2, 2)/2;
    S.lockT = from + (to - from) * k;
    render();
    if (q < 1) S.lockAnim = requestAnimationFrame(tick);
    else { S.lockAnim = null; S.lockT = to; render(); }
  };
  S.lockAnim = requestAnimationFrame(tick);
  /* ⚠  rAF never fires in a hidden tab, and the drawn state must not be able
     to disagree with the functional one — snap home if the ease stalls */
  S.lockSnap = setTimeout(()=>{
    S.lockSnap = null;
    if (S.lockAnim){ cancelAnimationFrame(S.lockAnim); S.lockAnim = null; }
    if (S.lockT !== to){ S.lockT = to; render(); }
  }, dur + 80);
}
function flashLock(){
  $("lockBtn").animate([{transform:"translateX(0)"},{transform:"translateX(-4px)"},
                        {transform:"translateX(4px)"},{transform:"translateX(0)"}],
                       {duration:220, easing:"ease-out"});
}
$("lockBtn").onclick = ()=> setLock(!S.locked);

/* ---------------------------------------------------------------- controls */
function selectTool(t){
  S.tool = t;
  S.anatSel = null; S.view = null;   /* a new tool starts un-isolated */
  $("toolSel").value = t;
  $("rangeRow").style.display = (t === "caliper") ? "none" : "";
  $("sameSizeRow").style.display = (t === "caliper") ? "none" : "";
  stage.classList.toggle("ii-is-depth", t === "depthmic");
  const rangeLbl = $("rangeRow").querySelector("label");
  if (rangeLbl) rangeLbl.textContent = (t === "depthmic") ? "Rod" : "Micrometer";
  $("accRow").style.display   = (t === "micrometer") ? "" : "none";
  $("winWrap").style.display  = (t === "caliper") ? "none" : "";
  S.lens = null;
  syncIncButtons();
  if (S.inc < resolution()) setInc(resolution());   /* a .0001 jog is meaningless on a .001 tool */
  render(); syncInput();
}
$("toolSel").onchange = (ev)=> selectTool(ev.target.value);

function setMag(on){
  /* one mode at a time: switching the magnifier on leaves Anatomy */
  if (on && S.anatomy){ S.anatomy = false; $("anatBtn").setAttribute("aria-pressed", "false");
    stage.classList.remove("ii-is-anat"); hideAnat(); }
  S.magnifier = on;
  if (!on) S.lens = null;
  $("magBtn").setAttribute("aria-pressed", String(on));
  stage.classList.toggle("ii-is-mag", on);
  render();
}
function setAnat(on){
  /* one mode at a time: switching Anatomy on puts the magnifier away */
  if (on && S.magnifier){ S.magnifier = false; S.lens = null;
    $("magBtn").setAttribute("aria-pressed", "false"); stage.classList.remove("ii-is-mag"); }
  S.anatomy = on;
  $("anatBtn").setAttribute("aria-pressed", String(on));
  stage.classList.toggle("ii-is-anat", on);
  if (!on){ hideAnat(); S.anatSel = null; S.view = null;
    if (S.viewAnim){ cancelAnimationFrame(S.viewAnim); S.viewAnim = null; } }
  render();
}
$("magBtn").onclick  = ()=> setMag(!S.magnifier);
$("anatBtn").onclick = ()=> setAnat(!S.anatomy);
$("winChk").onchange = (ev)=>{ S.window = ev.target.checked; render(); };

$("micRange").onchange = (ev)=>{
  const b = parseInt(ev.target.value, 10);
  const frac = S.mic.value - S.mic.base;
  S.mic.base = b; S.mic.value = b + frac;
  render(); syncInput();
};
/* ⭐ accuracy: a .001 micrometer simply has no vernier, on the tool, in the
   window, or in the breakdown */
$("accSel").onchange = (ev)=>{
  S.acc = parseFloat(ev.target.value);
  syncIncButtons();
  if (S.inc < S.acc) setInc(S.acc);
  const wasLocked = S.locked; S.locked = false;
  setValue(curValue(), false, true);
  if (wasLocked) setLock(true);
};
function syncIncButtons(){
  const floor = resolution();
  $("ticks").querySelectorAll("button").forEach(b=>{
    b.disabled = parseFloat(b.dataset.inc) < floor - 1e-9;
  });
}
$("goBtn").onclick = ()=>{
  const raw = parseFloat($("setValue").value);
  if (isNaN(raw)) return;
  setValue(raw, true, true);
};
$("setValue").addEventListener("keydown", (ev)=>{
  if (ev.key === "Enter") $("goBtn").click();
});
$("answer").addEventListener("keydown", (ev)=>{
  if (ev.key === "Enter") $("checkBtn").click();
});
$("randBtn").onclick = ()=> randomize(true);

function setInc(v){
  S.inc = v;
  $("ticks").querySelectorAll("button").forEach(b=>
    b.setAttribute("aria-pressed", String(parseFloat(b.dataset.inc) === v)));
  $("jogAmt").textContent = v.toFixed(4);
}
$("ticks").querySelectorAll("button").forEach(b=>{
  b.onclick = ()=> setInc(parseFloat(b.dataset.inc));
});
$("jogMinus").onclick = ()=> setValue(curValue() - S.inc, true);
$("jogPlus").onclick  = ()=> setValue(curValue() + S.inc, true);

function randomize(animate){
  const wasLocked = S.locked;
  if (wasLocked) S.locked = false;
  if (S.tool === "caliper"){
    setValue(Math.floor(Math.random() * (C.range*1000 + 1)) / 1000, animate);
  } else {
    const oldFrac = clamp(S.mic.value - S.mic.base, 0, 1);
    const b = $("sameSizeChk").checked ? S.mic.base : Math.floor(Math.random() * 4);
    S.mic.base = b;
    $("micRange").value = String(b);
    const q = (S.tool === "micrometer" && S.acc === 0.0001) ? 10000 : 1000;
    const f = Math.floor(Math.random() * (q + 1)) / q;
    S.mic.value = b + oldFrac;
    setValue(b + f, animate);
  }
  if (wasLocked) setLock(true);
}

/* ---------------------------------------------------------------- practice */
function setPractice(on){
  S.practice = on;
  S.hideReadout = on;
  $("practiceBtn").setAttribute("aria-pressed", String(on));
  $("practiceBtn").textContent = on ? "End" : "Start";
  $("practiceCard").classList.toggle("ii-is-live", on);
  $("practiceIdle").style.display = on ? "none" : "";
  $("practiceLive").style.display = on ? "" : "none";
  if (on){ S.right = 0; S.asked = 0; newQuestion(); }
  else { $("verdict").textContent = ""; render(); }
  syncInput();
}
function newQuestion(){
  $("verdict").textContent = "";
  $("verdict").className = "ii-verdict";
  $("answer").value = "";
  S.asked++;
  paintScore();
  randomize(false);
  S.hideReadout = true; render();
  $("answer").focus();
}
function paintScore(){
  const done = Math.max(0, S.asked - 1);
  $("score").textContent = done ? `${S.right} of ${done} correct` : "";
}
$("practiceBtn").onclick = ()=> setPractice(!S.practice);
$("nextBtn").onclick = ()=> newQuestion();
$("checkBtn").onclick = ()=>{
  const a = parseFloat($("answer").value);
  const vd = $("verdict");
  if (isNaN(a)){ vd.className = "ii-verdict"; vd.textContent = "Enter a reading first."; return; }
  const tol = resolution() / 2;
  if (Math.abs(a - curValue()) < tol){
    vd.className = "ii-verdict ii-ok";
    vd.textContent = "Correct — " + fmt(curValue(), decimals(curValue())) + " in";
    S.right++; paintScore();
    S.practice = false; S.hideReadout = false; render(); S.practice = true;
  } else {
    vd.className = "ii-verdict ii-no";
    vd.textContent = "Not quite. You read " + fmt(a, 4) + " — try again, or Reveal.";
  }
};
$("revealBtn").onclick = ()=>{
  S.practice = false; S.hideReadout = false;
  const vd = $("verdict");
  vd.className = "ii-verdict";
  vd.textContent = "Answer: " + fmt(curValue(), decimals(curValue())) + " in";
  render();
  S.practice = true;
};

/* ------------------------------------------------------------------ theme */
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
function effectiveTheme(){
  const a = document.documentElement.getAttribute("data-theme");
  return (a === "dark" || a === "light") ? a : (prefersDark.matches ? "dark" : "light");
}
function paintThemeLbl(){ $("themeLbl").textContent = effectiveTheme() === "dark" ? "Light" : "Dark"; }
function setTheme(t){
  document.documentElement.setAttribute("data-theme", t);
  paintThemeLbl();
  try{ localStorage.setItem("ii-theme", t); }catch(_){}
  render();
}
$("themeBtn").onclick = ()=> setTheme(effectiveTheme() === "dark" ? "light" : "dark");
if (prefersDark.addEventListener)
  prefersDark.addEventListener("change", ()=>{ paintThemeLbl(); render(); });

/* ------------------------------------------------------- readout numerals */
function setNumFont(f){
  S.numFont = f;
  root.style.setProperty("--f-num-pick", '"' + f + '"');
  $("fontSel").value = f;
  try{ localStorage.setItem("ii-font", f); }catch(_){}
  render();
}


/* ⭐ the readout is a switch of its own, not only a side effect of practice */
function setReadoutHidden(h){
  S.hideReadout = h;
  syncReadToggle();
  render();
  syncInput();
}
$("readToggle").onclick = ()=> setReadoutHidden(!S.hideReadout);
function syncReadToggle(){
  const b = $("readToggle");
  b.setAttribute("aria-pressed", String(!S.hideReadout));
  b.textContent = S.hideReadout ? "Show DRO" : "Hide DRO";
}
/* ⭐ hover pop-ups: a pop-up that rides the pointer while an anchor is
   hovered (or focused). The ? bubble carries the breakdown; the Magnifier
   and Anatomy buttons carry their instructions (Carter, 2026-09-01). Every
   pop lives on document.body — see .ii-pop for why. */
function hoverPop(anchor, pop){
  if (anchor === DUMMY || !pop) return;
  if (pop.parentNode !== document.body) document.body.appendChild(pop);
  const place = (ev)=>{
    const w = pop.offsetWidth || 360, h = pop.offsetHeight || 220;
    let x = ev.clientX - w - 16, y = ev.clientY + 16;
    if (x < 8) x = ev.clientX + 16;
    if (y + h > window.innerHeight - 8) y = ev.clientY - h - 16;
    pop.style.left = x + "px"; pop.style.top = Math.max(8, y) + "px";
  };
  anchor.addEventListener("pointerenter", (ev)=>{ pop.classList.add("ii-on"); place(ev); });
  anchor.addEventListener("pointermove", place);
  anchor.addEventListener("pointerleave", ()=> pop.classList.remove("ii-on"));
  anchor.addEventListener("focus", ()=>{ pop.classList.add("ii-on");
    const r = anchor.getBoundingClientRect(); place({clientX: r.left, clientY: r.bottom}); });
  anchor.addEventListener("blur", ()=> pop.classList.remove("ii-on"));
}
function tipPop(title, lines){
  const pop = document.createElement("div");
  pop.className = "ii-pop ii-pop--tip";
  pop.setAttribute("role", "tooltip");
  const t = document.createElement("p"); t.className = "ii-pop-title"; t.textContent = title;
  pop.appendChild(t);
  lines.forEach(txt => { const q = document.createElement("p"); q.className = "ii-hint"; q.textContent = txt; pop.appendChild(q); });
  return pop;
}
(function(){
  if ($("readHelp") !== DUMMY){
    ["readPop","breakdown","readForm","readHint"].forEach(id => { EXT[id] = $(id); });
    hoverPop($("readHelp"), EXT.readPop);
  }
  hoverPop($("magBtn"), tipPop("Magnifier", [
    "Click to switch it on. The lens follows your pointer over the tool and can hang off the edge of the frame.",
    "Scroll to zoom the lens, 1.5× to 5×.",
    "Click the tool, or press Esc, to put it away."]));
  hoverPop($("anatBtn"), tipPop("Anatomy", [
    "Click to switch it on, then hover any part of the tool: it lights up and a card names it and says what it does.",
    "Dragging is paused while Anatomy is on. Click the tool, click the button again, or press Esc, to leave."]));
})();

/* ----------------------------------------------------------------- export */
function exportBg(){
  const sel = $("bgSel").value;
  if (sel === "transparent") return null;
  return sel === "custom" ? $("bgColor").value : sel;
}
function toolSVGString(){
  const wasLens = S.lens;
  S.lens = null;
  S.exportMode = { readout: $("withReadout").checked };
  render();
  const clone = svg.cloneNode(true);
  const vb = svg.getAttribute("viewBox").split(" ");
  clone.setAttribute("xmlns", NS);
  clone.setAttribute("xmlns:xlink", XL);
  clone.setAttribute("width", vb[2]);
  clone.setAttribute("height", vb[3]);
  const cs = getComputedStyle(root);
  let str = new XMLSerializer().serializeToString(clone);
  str = str.replace(/var\(--([a-z0-9-]+)\)/gi, (m, name)=>
    (cs.getPropertyValue("--" + name) || "#000").trim());
  S.exportMode = null; S.lens = wasLens; render();
  const bg = exportBg();
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    (bg ? str.replace("<svg", '<svg style="background:' + bg + '"') : str);
}
function fileName(ext){
  const v = fmt(curValue(), decimals(curValue())).replace(".", "p");
  const tag = S.tool === "caliper" ? "caliper"
    : ((S.tool === "depthmic" ? "depthmic" : "mic") + S.mic.base + "-" + (S.mic.base+1));
  const bg  = $("bgSel").value === "transparent" ? "clear" : "bg";
  return tag + "_" + v + "_" + bg + "." + ext;
}
function download(blob, name){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
if ($("svgBtn")) $("svgBtn").onclick = ()=>
  download(new Blob([toolSVGString()], {type:"image/svg+xml"}), fileName("svg"));
if ($("pngBtn")) $("pngBtn").onclick = ()=>{
  const src = toolSVGString(), bg = exportBg();
  const vb = svg.getAttribute("viewBox").split(" ");
  const w = parseFloat(vb[2]);
  let h = parseFloat(vb[3]);
  if ($("withReadout").checked) h += READ_H;
  const scale = 2;
  const img = new Image();
  img.onload = ()=>{
    const cv = document.createElement("canvas");
    cv.width = w * scale; cv.height = h * scale;
    const ctx = cv.getContext("2d");
    /* ⭐ transparent means transparent: no fill at all, so the PNG carries a
       real alpha channel instead of a painted-on white rectangle */
    if (bg){ ctx.fillStyle = bg; ctx.fillRect(0, 0, cv.width, cv.height); }
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    cv.toBlob(b => download(b, fileName("png")), "image/png");
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src);
};
if ($("bgSel")) $("bgSel").onchange = (ev)=>{
  $("bgColor").style.display = ev.target.value === "custom" ? "" : "none";
};

/* ------------------------------------------------------------------- boot */
try{
  const t = localStorage.getItem("ii-theme");
  if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
}catch(_){}
paintThemeLbl();
let f0 = "Inconsolata";
try{ f0 = localStorage.getItem("ii-font") || f0; }catch(_){}
setNumFont(f0);
if (opts.theme === false){ const tb = $("themeBtn"); if (tb !== DUMMY) tb.style.display = "none"; }
if (opts.export === false){ const ex = $("exportCard"); if (ex !== DUMMY) ex.style.display = "none"; }
if (opts.practice === false){ const pc = $("practiceCard"); if (pc !== DUMMY) pc.style.display = "none"; }
if (opts.selector === false){ const ts = $("toolSel"); if (ts !== DUMMY) ts.style.display = "none"; }
if (opts.acc4 != null){ S.acc = opts.acc4 ? 0.0001 : 0.001; $("accSel").value = String(S.acc); }
if (opts.window != null){ S.window = !!opts.window; $("winChk").checked = S.window; }
if (opts.static){
  /* a quiz graphic: value fixed, readout hidden, lens follows the pointer */
  S.hideReadout = true;
  S.magnifier = opts.lens !== false;
  if (opts.readout) S.exportMode = { readout: true };
}
setInc(0.001);
selectTool(opts.tool || "caliper");
setValue(opts.value != null ? opts.value : 1.237, false, true);
/* anything measured off the live layout (the depth window's top) is only
   right once the stage has painted, so render once more next frame */
if (window.requestAnimationFrame) requestAnimationFrame(()=> render());
return { setValue: (v)=> setValue(v, true, true), selectTool: selectTool, state: S };
}
/* ---- END component ----------------------------------------------------- */

  function cfgFromClasses(el) {
    var cls = " " + el.className + " ";
    var tool = /\sdtcsg-insp--caliper\s/.test(cls) ? "caliper"
             : /\sdtcsg-insp--micrometer\s/.test(cls) ? "micrometer"
             : /\sdtcsg-insp--depthmic\s/.test(cls) ? "depthmic" : null;
    var vm = cls.match(/\sdtcsg-insp--val-(\d{1,6})\s/);
    if (!tool || !vm) return null;
    var value = parseInt(vm[1], 10) / 10000;
    var acc4 = /\sdtcsg-insp--acc4\s/.test(cls) && tool === "micrometer";
    var common = { tool: tool, value: value, acc4: acc4,
                   window: !/\sdtcsg-insp--nowindow\s/.test(cls) };
    if (/\sdtcsg-insp--interactive\s/.test(cls)) {
      /* a page instance: no practice, no export — not for students */
      common.canvas = true; common.theme = false;
      common.export = false; common.practice = false;
      common.breakout = /\sdtcsg-insp--breakout\s/.test(cls);
      /* the tool dropdown is opt-in: without --selector the instance is
         pinned to its tool token */
      common.selector = /\sdtcsg-insp--selector\s/.test(cls);
      return common;
    }
    common.static = true;
    common.readout = /\sdtcsg-insp--readout\s/.test(cls);
    common.lens = !/\sdtcsg-insp--nolens\s/.test(cls);
    return common;
  }

  /* ---- BREAKOUT: an UNRESTRICTED breakout — the instance spans the whole
     Canvas content area (#content, which excludes the course menu), with
     no 1100px cap like figures have. Sized by measurement, like the
     theme's own sizeBreakouts: set the width, read back where it landed,
     nudge it onto the area's centre. Re-run on resize. ------------------- */
  var T = window.DTCSG_THEME = window.DTCSG_THEME || { evals: 0, done: {} };
  T.inspBreakouts = T.inspBreakouts || [];
  function sizeBreakout(host) {
    try {
      var area = host.closest("#content") || host.closest(".user_content") || host.parentElement;
      if (!area) return;
      /* the area's CONTENT box — Canvas pads #content, and sizing to the
         border box bled past the frame on both sides (Carter, 2026-09-01);
         capped for ultrawide monitors */
      var ar = area.getBoundingClientRect(), cs = getComputedStyle(area);
      var pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0;
      var inner = ar.width - pl - pr;
      var w = Math.min(1760, Math.max(320, inner - 16));
      host.style.width = w + "px";
      host.style.maxWidth = "none";
      host.style.position = "relative";
      host.style.left = "0";
      var r = host.getBoundingClientRect();
      host.style.left = ((ar.left + pl + inner / 2) - (r.left + r.width / 2)) + "px";
    } catch (_) {}
  }

  function renderMarker(host) {
    var cfg = cfgFromClasses(host);
    if (!cfg) return;
    host.setAttribute("data-dtcsg-insp", "done");
    if (cfg.breakout) {
      host.classList.add("dtcsg-insp--is-breakout");
      T.inspBreakouts.push(host);
      sizeBreakout(host);
    }
    createInspector(host, cfg);
    if (cfg.breakout) sizeBreakout(host);
  }

  function scan(root) {
    try {
      var nodes = (root || document).querySelectorAll(
        ".dtcsg-insp:not([data-dtcsg-insp])");
      for (var i = 0; i < nodes.length; i++) {
        try { renderMarker(nodes[i]); }
        catch (err) {
          nodes[i].setAttribute("data-dtcsg-insp", "error");
          if (window.console && console.warn) console.warn("dtcsg insp:", err);
        }
      }
    } catch (err) {
      if (window.console && console.warn) console.warn("dtcsg insp scan:", err);
    }
  }

  /* ---- BOOT: same shape as the image boot — poll for late content, and a
     single shared MutationObserver for SPA-loaded quiz items ------------- */
  var T = window.DTCSG_THEME = window.DTCSG_THEME || { evals: 0, done: {} };
  /* the numeral face (Inconsolata) comes from Google Fonts; the theme
     stylesheet cannot @import mid-file, so the link is added once per page */
  function loadFaces() {
    if (T.done.inspFonts) return;
    T.done.inspFonts = true;
    try {
      /* the numeral face; the LCD face is embedded in the stylesheet */
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Inconsolata:wght@400;700&display=swap";
      (document.head || document.documentElement).appendChild(l);
    } catch (_) {}
  }
  function boot() {
    loadFaces();
    scan(document);
    var tries = 0;
    var poll = setInterval(function () {
      scan(document);
      if (++tries >= 24) clearInterval(poll);
    }, 250);
    if (!T.done.inspObserver && window.MutationObserver) {
      T.done.inspObserver = true;
      new MutationObserver(function () { scan(document); })
        .observe(document.body || document.documentElement,
                 { childList: true, subtree: true });
    }
    if (!T.done.inspResize) {
      T.done.inspResize = true;
      window.addEventListener("resize", function () {
        T.inspBreakouts.forEach(sizeBreakout);
      });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

/* =========================================================
   CANVAS PAGES: 14-POINT MINIMUM TEXT SIZE

   - Applies only to Canvas Pages.
   - Raises smaller text to 14pt (approximately 18.67px).
   - Preserves existing larger text.
   - Overrides inline font sizes, including inline !important.
   - Checks content added or updated after the page loads.
   ========================================================= */

(function () {
  "use strict";

  // Prevent duplicate initialization.
  if (window.__canvasPageFontFloorInitialized) return;
  window.__canvasPageFontFloorInitialized = true;

  const MINIMUM_PX = 14 * (96 / 72);
  const CONTENT_SELECTOR = "#wiki_page_show .user_content";

  // Preserve icons, equations, and embedded content.
  const EXCLUDED_SELECTOR = [
    "script",
    "style",
    "noscript",
    "iframe",
    "svg",
    "math",
    "canvas",
    "video",
    "audio",
    "input",
    "textarea",
    "select",
    "[hidden]",
    '[aria-hidden="true"]',
    '[role="img"]',
    '[class^="icon-"]',
    '[class*=" icon-"]',
    ".material-icons",
    ".material-symbols-outlined",
    ".fa",
    ".fas",
    ".far",
    ".fab",
    ".katex",
    ".MathJax",
    ".MathJax_Display",
    "mjx-container"
  ].join(",");

  let scheduled = false;
  let observer;

  function hasDirectText(element) {
    return Array.from(element.childNodes).some(function (node) {
      return (
        node.nodeType === Node.TEXT_NODE &&
        node.textContent.trim().length > 0
      );
    });
  }

  function applyMinimumFontSize() {
    scheduled = false;

    const roots = document.querySelectorAll(CONTENT_SELECTOR);
    if (!roots.length) return;

    const measurements = [];

    // Read all sizes before changing anything. This preserves
    // larger text nested inside an element that needs enlarging.
    roots.forEach(function (root) {
      const elements = root.querySelectorAll("p, p *, li, li *, td, td *");

      elements.forEach(function (element) {
        if (!(element instanceof HTMLElement)) return;
        if (element.closest(EXCLUDED_SELECTOR)) return;
        if (!hasDirectText(element)) return;

        const styles = window.getComputedStyle(element);
        const currentSize = parseFloat(styles.fontSize);

        if (
          styles.display === "none" ||
          !Number.isFinite(currentSize) ||
          currentSize <= 0
        ) {
          return;
        }

        measurements.push({
          element: element,
          size: Math.max(currentSize, MINIMUM_PX)
        });
      });
    });

    // Pause observation while applying our own changes.
    observer.disconnect();

    try {
      measurements.forEach(function (measurement) {
        const element = measurement.element;
        const size = measurement.size + "px";

        // The CSS uses this variable to enforce the measured size.
        element.style.setProperty("--canvas-font-floor-size", size);
        element.setAttribute("data-canvas-font-floor", "");

        // Also handles an existing inline font-size !important.
        element.style.setProperty("font-size", size, "important");
      });
    } finally {
      observeChanges();
    }
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(applyMinimumFontSize);
  }

  function observeChanges() {
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["style", "class", "hidden", "open"]
    });
  }

  function initialize() {
    observer = new MutationObserver(function (mutations) {
      const affectsPageContent = mutations.some(function (mutation) {
        const target =
          mutation.target instanceof Element
            ? mutation.target
            : mutation.target.parentElement;

        if (
          target &&
          (target.matches(CONTENT_SELECTOR) ||
            target.closest(CONTENT_SELECTOR))
        ) {
          return true;
        }

        return Array.from(mutation.addedNodes).some(function (node) {
          return (
            node instanceof Element &&
            (node.matches(CONTENT_SELECTOR) ||
              node.querySelector(CONTENT_SELECTOR))
          );
        });
      });

      if (affectsPageContent) scheduleUpdate();
    });

    observeChanges();
    scheduleUpdate();

    // Recheck after fonts finish loading.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleUpdate);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, {
      once: true
    });
  } else {
    initialize();
  }
})();
