/* ==========================================================================
   MAATHU — PORTFOLIO SCRIPT  (vanilla JavaScript, no dependencies)

   1.  CONFIGURATION  ← edit this section to add your links & screenshots
   2.  Helpers
   3.  Page loader
   4.  Theme toggle
   5.  Header, mobile menu & active-section indicator
   6.  Scroll reveal
   7.  Project links, screenshots & filtering
   8.  Contact form (validation + email fallback)
   9.  Back-to-top, footer year
   ========================================================================== */

(function () {
  'use strict';

  /* ======================================================================
     1. CONFIGURATION
     ----------------------------------------------------------------------
     Leave a value as '' and the button stays a clearly-marked "Soon"
     placeholder (no fake links). Paste a full https:// URL to activate it.

       github      → GitHub repository URL
       demo        → Live demo URL
       screenshot  → path to an image, e.g. 'assets/images/projects/bamboo-hut.jpg'
     ====================================================================== */
  var CONTACT_EMAIL = 'maathuwork2003@gmail.com';

 var PROJECTS = {

  'bamboo-hut': {
    github: 'https://github.com/maathu-24/vei-kudil-website',
    demo: 'https://maathu-24.github.io/vei-kudil-website/',
    screenshot: ''
  },

  'familycare': {
    github: 'https://github.com/maathu-24/FamilyCare',
    demo: 'https://maathu-24.github.io/FamilyCare/',
    screenshot: ''
  },

  'safecare': {
    github: 'https://github.com/maathu-24/safe-care',
    demo: 'https://maathu-24.github.io/safe-care/',
    screenshot: ''
  },

  'globetrek': {
    github: 'https://github.com/maathu-24/GlobeTrek-website',
    demo: '',
    screenshot: ''
  },

  'printxpress': {
  github: 'https://github.com/maathu-24/PrintX-App',
  demo: '',
  screenshot: ''
},
 

  'sweet-cupcake': {
    github: '',
    demo: '',
    screenshot: ''
  },

  'genius-books': {
    github: '',
    demo: '',
    screenshot: ''
  }

};

  /* ======================================================================
     2. HELPERS
     ====================================================================== */
  var root = document.documentElement;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasObserver = 'IntersectionObserver' in window;

  // Enables the scroll-reveal / hero entrance styles (see CSS section 18)
  root.classList.add('reveal-ready');

  /* ======================================================================
     3. PAGE LOADER
     ====================================================================== */
  (function initLoader() {
    var loader = $('#loader');
    var started = performance.now();
    var MIN_VISIBLE = prefersReducedMotion ? 0 : 700; // ms — keeps the loader from flashing
    var done = false;

    function finish() {
      if (done) return;
      done = true;
      root.classList.add('is-loaded');
      if (loader) setTimeout(function () { loader.remove(); }, 900);
    }

    function onReady() {
      var wait = Math.max(0, MIN_VISIBLE - (performance.now() - started));
      setTimeout(finish, wait);
    }

    if (document.readyState === 'complete') onReady();
    else window.addEventListener('load', onReady);

    setTimeout(finish, 3000); // fail-safe if a resource is slow
  })();

  /* ======================================================================
     4. THEME TOGGLE (dark default, light optional, remembered per browser)
     ====================================================================== */
  (function initTheme() {
    var btn = $('#theme-toggle');
    var meta = $('meta[name="theme-color"]');
    if (!btn) return;

    function apply(theme) {
      root.setAttribute('data-theme', theme);
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#101827' : '#F8F7F2');
    }

    var savedTheme = 'dark';

try {
  savedTheme = localStorage.getItem('maathu-theme') || 'dark';
} catch (e) {
  // Storage unavailable
}

apply(savedTheme === 'light' ? 'light' : 'dark');

    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('maathu-theme', next); } catch (e) { /* storage blocked: ignore */ }
    });
  })();

  /* ======================================================================
     5. HEADER, MOBILE MENU & ACTIVE SECTION
     ====================================================================== */
  var header = $('#site-header');
  var toTop = $('#to-top');

  // 5a. Scroll state (header background + back-to-top), throttled with rAF
  (function initScrollState() {
    var ticking = false;
    function update() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 12);
      if (toTop) toTop.classList.toggle('is-visible', y > 700);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  // 5b. Mobile menu
  (function initMenu() {
    var toggle = $('#menu-toggle');
    var menu = $('#mobile-menu');
    var themeBtn = $('#theme-toggle');
    if (!toggle || !menu) return;

    function isOpen() { return menu.classList.contains('is-open'); }

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
      if (open) {
        var first = $('a', menu);
        if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 150);
      }
    }

    toggle.addEventListener('click', function () { setOpen(!isOpen()); });

    // Close when a link is chosen
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });

    // Escape closes; Tab stays inside the menu while it is open
    // Escape closes; Tab stays inside the mobile menu
document.addEventListener('keydown', function (e) {
  if (!isOpen()) return;

  if (e.key === 'Escape') {
    setOpen(false);
    toggle.focus();
    return;
  }

  if (e.key !== 'Tab') return;

  var focusables = $$('a[href], button:not([disabled]), input:not([disabled])', menu)
    .filter(function (el) {
      return el.offsetWidth > 0 || el.offsetHeight > 0;
    });

  if (!focusables.length) {
    e.preventDefault();
    toggle.focus();
    return;
  }

  var first = focusables[0];
  var last = focusables[focusables.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

    // Close if the viewport grows to desktop size
    window.addEventListener('resize', function () { if (window.innerWidth > 1060 && isOpen()) setOpen(false); });
  })();

  // 5c. Active-section indicator for desktop + mobile navigation
  (function initActiveNav() {
    var links = $$('[data-nav]');
    if (!links.length || !hasObserver) return;

    var sections = [];
    links.forEach(function (a) {
      var id = (a.getAttribute('href') || '').replace('#', '');
      var el = id && document.getElementById(id);
      if (el && sections.indexOf(el) === -1) sections.push(el);
    });

    function setActive(id) {
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }

    // A thin band across the middle of the viewport decides which section is "current"
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });

    // Clear the indicator while the hero is showing
    var hero = $('#home');
    if (hero) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) setActive('');
      }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
    }
  })();

  /* ======================================================================
     6. SCROLL REVEAL
     ====================================================================== */
  (function initReveal() {
    // Give each skill chip an index so the cascade animation can stagger them
    $$('.skill-card .chips').forEach(function (list) {
      $$('li', list).forEach(function (li, i) { li.style.setProperty('--ci', i); });
    });

    var targets = $$('.reveal, .timeline');
    if (!hasObserver) { targets.forEach(function (el) { el.classList.add('is-visible'); }); return; }

    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    targets.forEach(function (el) { io.observe(el); });
  })();

  /* ======================================================================
     7. PROJECT LINKS, SCREENSHOTS & FILTERING
     ====================================================================== */
  function isUrl(value) { return typeof value === 'string' && /^https?:\/\/\S+$/i.test(value.trim()); }

  // Turns a placeholder button into a real link (only when a valid URL is configured)
  function activateLink(el, url, label) {
    if (!el) return;
    if (isUrl(url)) {
      el.setAttribute('href', url.trim());
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      el.classList.remove('is-disabled');
      el.removeAttribute('aria-disabled');
      el.removeAttribute('title');
      var soon = $('.btn__soon', el);
      if (soon) soon.remove();
    } else {
      el.setAttribute('role', 'link');
      el.setAttribute('title', label + ' will be added soon');
      el.addEventListener('click', function (e) { e.preventDefault(); });
    }
  }

  // Loads an image into a container; the placeholder is hidden only if the image loads
  function loadImage(container, host, src, alt) {
    if (!container || typeof src !== 'string' || !src.trim()) return;
    var img = new Image();
    img.alt = alt;
    img.decoding = 'async';
    img.loading = 'lazy';
    img.onload = function () { container.appendChild(img); host.classList.add('has-image'); };
    img.src = src.trim();
  }

  (function initProjects() {
    var grid = $('#project-grid');
    if (!grid) return;
    var cards = $$('.project', grid);

    // Links + screenshots for the seven standard projects
    cards.forEach(function (card) {
      var cfg = PROJECTS[card.getAttribute('data-project')] || {};
      activateLink($('[data-link="github"]', card), cfg.github, 'Repository link');
      activateLink($('[data-link="demo"]', card), cfg.demo, 'Live demo link');
      var title = $('.project__title', card).textContent.trim();
      loadImage($('[data-media]', card), $('[data-media]', card), cfg.screenshot, title + ' project screenshot');
    });

    // KadeSmart links + phone screenshots
    activateLink($('[data-link="kade-github"]'), KADESMART.github, 'Repository link');
    activateLink($('[data-link="kade-demo"]'), KADESMART.demo, 'Live demo link');
    $$('.phone[data-screen]').forEach(function (phone) {
      var src = (KADESMART.screenshots || [])[Number(phone.getAttribute('data-screen'))];
      loadImage($('.phone__screen', phone), phone, src, 'KadeSmart app screen ' + (Number(phone.getAttribute('data-screen')) + 1));
    });

    // Filtering
    var buttons = $$('.filter');
    function categoriesOf(card) { return (card.getAttribute('data-category') || '').split(/\s+/); }

    // Show how many projects each filter contains
    buttons.forEach(function (btn) {
      var key = btn.getAttribute('data-filter');
      var count = key === 'all' ? cards.length : cards.filter(function (c) { return categoriesOf(c).indexOf(key) > -1; }).length;
      var badge = $('.filter__count', btn);
      if (badge) badge.textContent = count;
    });

    // When an odd number of cards is visible, the last one spans the full row (see CSS .project--wide)
    function balanceLayout() {
      var visible = cards.filter(function (c) { return !c.classList.contains('is-hidden'); });
      cards.forEach(function (c) { c.classList.remove('project--wide'); });
      if (visible.length % 2 === 1) visible[visible.length - 1].classList.add('project--wide');
    }

    function applyFilter(key) {
      cards.forEach(function (card) {
        var show = key === 'all' || categoriesOf(card).indexOf(key) > -1;
        var wasHidden = card.classList.contains('is-hidden');
        card.classList.toggle('is-hidden', !show);
        card.classList.remove('is-entering');
        if (show && wasHidden) {
          void card.offsetWidth; // restart the entrance animation
          card.classList.add('is-entering');
        }
      });
      balanceLayout();
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        applyFilter(btn.getAttribute('data-filter'));
      });
    });

    balanceLayout();

    // Project cards reveal as they scroll into view
    cards.forEach(function (card, i) { card.classList.add('reveal'); card.style.setProperty('--d', (i % 2) * 90 + 'ms'); });
    if (hasObserver) {
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      cards.forEach(function (card) { io.observe(card); });
    } else {
      cards.forEach(function (card) { card.classList.add('is-visible'); });
    }
  })();

  /* ======================================================================
     8. CONTACT FORM
     The form does NOT send anything by itself (there is no server).
     After validation it opens the visitor's email app with the message
     pre-filled, and a direct email address is always shown as a fallback.
     ====================================================================== */
  (function initContact() {
    var form = $('#contact-form');
    var status = $('#form-status');
    if (!form) return;

    var rules = {
      name: function (v) { return v.length >= 2 ? '' : 'Please enter your name (at least 2 characters).'; },
      email: function (v) {
        if (!v) return 'Please enter your email address.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email address.';
      },
      subject: function (v) { return v.length >= 3 ? '' : 'Please add a short subject.'; },
      message: function (v) { return v.length >= 10 ? '' : 'Your message should be at least 10 characters.'; }
    };

    function validateField(field) {
      var name = field.name;
      var msg = rules[name](field.value.trim());
      var wrap = field.closest('.field');
      var out = $('#err-' + name);
      if (out) out.textContent = msg;
      if (wrap) wrap.classList.toggle('has-error', !!msg);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return !msg;
    }

    var fields = $$('input, textarea', form);

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { if (field.value) validateField(field); });
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';

      var firstInvalid = null;
      fields.forEach(function (field) {
        if (!validateField(field) && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var data = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        subject: form.elements.subject.value.trim(),
        message: form.elements.message.value.trim()
      };
      var body = data.message + '\n\n—\n' + data.name + '\n' + data.email;
      var href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(data.subject) + '&body=' + encodeURIComponent(body);

      window.location.href = href;
      status.textContent = 'Your email app should open with the message ready to send. If it doesn’t, please email ' + CONTACT_EMAIL + ' directly.';
    });

    // Copy-email helper
    var copyBtn = $('#copy-email');
    if (copyBtn) {
      var label = $('span', copyBtn);
      copyBtn.addEventListener('click', function () {
        function done(ok) {
          label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
          copyBtn.classList.toggle('is-copied', ok);
          setTimeout(function () { label.textContent = 'Copy'; copyBtn.classList.remove('is-copied'); }, 2000);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(CONTACT_EMAIL).then(function () { done(true); }, function () { done(false); });
        } else {
          done(false);
        }
      });
    }
  })();

  /* ======================================================================
     9. BACK-TO-TOP & FOOTER YEAR
     ====================================================================== */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
// WhatsApp Contact Form
(function () {

  var form = document.getElementById('contact-form');

  if (!form) return;

  form.addEventListener('submit', function (e) {

    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var name = document.getElementById('f-name').value.trim();
    var email = document.getElementById('f-email').value.trim();
    var subject = document.getElementById('f-subject').value.trim();
    var message = document.getElementById('f-message').value.trim();

    var phone = '94768303392';

    var whatsappMessage =
      'Hello Maathu!\n\n' +
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'Subject: ' + subject + '\n\n' +
      'Message:\n' + message;

    var whatsappURL =
      'https://wa.me/' + phone +
      '?text=' + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

  });

})();
