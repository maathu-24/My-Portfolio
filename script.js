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
/* =========================================================
   PREMIUM PAGE LOADER
   ========================================================= */

(function initLoader() {

  var loader = $('#loader');
  var started = performance.now();

  var MIN_VISIBLE = prefersReducedMotion ? 0 : 1200;

  var done = false;

  function finish() {

    if (done) return;

    done = true;

    root.classList.add('is-loaded');

    if (loader) {
      setTimeout(function () {
        loader.remove();
      }, 900);
    }
  }

  function onReady() {

    var elapsed = performance.now() - started;

    var wait = Math.max(0, MIN_VISIBLE - elapsed);

    setTimeout(finish, wait);
  }

  if (document.readyState === 'complete') {
    onReady();
  } else {
    window.addEventListener('load', onReady);
  }

  setTimeout(finish, 5000);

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
      if (toTop) toTop.classList.toggle('is-visible', y > 300);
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
if (typeof KADESMART !== 'undefined') {
  activateLink($('[data-link="kade-github"]'), KADESMART.github, 'Repository link');
  activateLink($('[data-link="kade-demo"]'), KADESMART.demo, 'Live demo link');

  $$('.phone[data-screen]').forEach(function (phone) {
    var src = (KADESMART.screenshots || [])[Number(phone.getAttribute('data-screen'))];
    loadImage($('.phone__screen', phone), phone, src, 'KadeSmart app screen ' + (Number(phone.getAttribute('data-screen')) + 1));
  });
}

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
  toTop.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo(0, 0);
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
/* =========================================
   PREMIUM CUSTOM CURSOR + SPOTLIGHT
========================================= */

(function initPremiumCursor() {
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', function (e) {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    document.documentElement.style.setProperty(
      '--spot-x', e.clientX + 'px'
    );
    document.documentElement.style.setProperty(
      '--spot-y', e.clientY + 'px'
    );
  });

  document.addEventListener('mouseover', function (e) {
    if (e.target.closest('a, button, input, textarea')) {
      cursor.classList.add('cursor-hover');
    } else {
      cursor.classList.remove('cursor-hover');
    }
  });
})();
/* =========================================
   MAGNETIC BUTTON EFFECT
========================================= */

(function initMagneticButtons() {
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  document.querySelectorAll('.btn').forEach(function (button) {
    button.addEventListener('mousemove', function (e) {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      button.style.transform =
        `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });

    button.addEventListener('mouseleave', function () {
      button.style.transform = '';
    });
  });
})();
/* =========================================
   ADVANCED 3D PROJECT CARD TILT
========================================= */

(function initProjectTilt() {
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  document.querySelectorAll('.project').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();

      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 10;
      const rotateX = (0.5 - y) * 10;

      card.style.setProperty('--rotate-x', rotateX + 'deg');
      card.style.setProperty('--rotate-y', rotateY + 'deg');
    });

    card.addEventListener('mouseleave', function () {
      card.style.setProperty('--rotate-x', '0deg');
      card.style.setProperty('--rotate-y', '0deg');
    });
  });
})();
/* =========================================
   ANIMATED HERO PARTICLES
========================================= */

(function initParticles() {
  const hero = document.querySelector('.hero');

  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'hero-particles';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationFrame;
  let width = 0;
  let height = 0;

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = rect.width;
    height = rect.height;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = Array.from(
      { length: Math.min(65, Math.floor(width / 18)) },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 0.5
      })
    );
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 107, 97, 0.65)';
      ctx.fill();
    });

    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach((b) => {
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 115) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle =
            `rgba(255, 107, 97, ${0.13 * (1 - distance / 115)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      });
    });

    animationFrame = requestAnimationFrame(animate);
  }

  resize();
  animate();

  window.addEventListener('resize', resize);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrame);
    } else {
      animate();
    }
  });
})();
/* =========================================
   PREMIUM SCROLL PROGRESS
========================================= */

(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  let ticking = false;

  function updateProgress() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    bar.style.width = progress + '%';
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', updateProgress);
  updateProgress();
})();
/* MINIMAL GLOW CURSOR */

(function initMinimalCursor() {
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', function(e) {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  document.addEventListener('mouseover', function(e) {
    cursor.classList.toggle(
      'cursor-hover',
      !!e.target.closest('a, button')
    );
  });
})();
/* =========================================
   PREMIUM NUMBER COUNTER ANIMATION
========================================= */

(function initStatCounters() {
  const counters = document.querySelectorAll('.stat-number');

  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const duration = 1800;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 4);

        counter.textContent = Math.floor(
          easedProgress * target
        );

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }

      requestAnimationFrame(updateCounter);
      observer.unobserve(counter);
    });
  }, {
    threshold: 0.6
  });

  counters.forEach(counter => observer.observe(counter));
})();
/* =========================================
   SKILLS SCROLL REVEAL
========================================= */

(function initSkillsReveal() {
  const cards = document.querySelectorAll('.skill-card');

  if (!cards.length) return;

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    cards.forEach(card => card.classList.add('skill-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('skill-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  cards.forEach(card => observer.observe(card));
})();
/* =========================================
   INTERACTIVE TIMELINE ANIMATION
========================================= */

(function initTimelineAnimation() {
  const items = document.querySelectorAll('.tl-item');

  if (!items.length) return;

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    items.forEach(item => item.classList.add('is-active'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-active');
      } else {
        entry.target.classList.remove('is-active');
      }
    });
  }, {
    threshold: 0.5
  });

  items.forEach(item => observer.observe(item));
})();
/* =========================================
   PREMIUM TEXT TYPING EFFECT
========================================= */

(function initTypingEffect() {
  const element = document.getElementById('typing-text');

  if (!element) return;

  const words = [
    'Artificial Intelligence',
    'Web Development',
    'Full-Stack Development',
    'Mobile App Development',
    'Cloud Technologies'
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    element.textContent = words[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const currentWord = words[wordIndex];

    if (deleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    element.textContent = currentWord.substring(0, charIndex);

    let delay = deleting ? 45 : 85;

    if (!deleting && charIndex === currentWord.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
})();
/* =========================================
   PREMIUM 3D PROFILE IMAGE
========================================= */

(function initProfileTilt() {
  const frame = document.querySelector('.hero__frame');

  if (
    !frame ||
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  frame.addEventListener('mousemove', function (e) {
    const rect = frame.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    frame.style.transform =
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  frame.addEventListener('mouseleave', function () {
    frame.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg)';
  });
})();
/* =========================================
   INTERACTIVE PROJECT CARD SPOTLIGHT
========================================= */

(function initProjectSpotlight() {
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  document.querySelectorAll('.project').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    });
  });
})();
/* ================= PROJECT QUICK VIEW ================= */

(function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('project-modal-body');
  const closeButton = document.getElementById('project-modal-close');

  if (!modal || !modalBody || !closeButton) return;

  document.querySelectorAll('.project').forEach(function (project) {
    project.style.cursor = 'pointer';

    project.addEventListener('click', function (event) {
      if (event.target.closest('a, button')) return;

      const title = project.querySelector('.project__title')?.textContent.trim() || 'Project';
      const description = project.querySelector('.project__description')?.textContent.trim() || 'Project details';
      const image = project.querySelector('.project__media img')?.getAttribute('src');

      const links = Array.from(project.querySelectorAll('a[href]'));

      const github = links.find(link =>
        /github\.com/i.test(link.href)
      );

      const demo = links.find(link =>
        !/github\.com/i.test(link.href) &&
        !link.href.startsWith('mailto:')
      );

      modalBody.innerHTML = `
        ${image ? `<img class="project-modal__image" src="${image}" alt="${title} preview">` : ''}
        <p class="eyebrow">PROJECT DETAILS</p>
        <h2>${title}</h2>
        <p>${description}</p>
        <div class="project-modal__links">
          ${github ? `<a class="btn btn--primary" href="${github.href}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ''}
          ${demo ? `<a class="btn btn--secondary" href="${demo.href}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
        </div>
      `;

      modal.showModal();
    });
  });

  closeButton.addEventListener('click', function () {
    modal.close();
  });

  modal.addEventListener('click', function (event) {
    if (event.target === modal) modal.close();
  });
})();
/* ============== INTERACTIVE TERMINAL ============== */

(function initDeveloperTerminal() {
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');

  if (!form || !input || !output) return;

  const commands = {
    help: [
      'Available commands:',
      'about      - About Maathu',
      'skills     - Technical skills',
      'projects   - View projects',
      'education  - Education details',
      'contact    - Contact information',
      'github     - Open GitHub profile',
      'clear      - Clear terminal'
    ],

    about: [
      'Name: Karunakaran Maathulan (Maathu)',
      'Role: Software Engineering Student',
      'Also: Freelance Website Builder',
      'Location: Sri Lanka',
      'Status: Open to opportunities!'
    ],

    skills: [
      'HTML | CSS | JavaScript',
      'Java | Kotlin | C++ | PHP',
      'MySQL | Firebase | SQLite',
      'Flutter | Git | GitHub'
    ],

    projects: [
      'Featured Projects:',
      '1. Bamboo Hut',
      '2. Family Care',
      '3. Safe Care',
      '4. GlobeTrek',
      '5. PrintXpress',
      '6. Sweet Cupcake',
      '7. Genius Books',
      'Visit the Projects section for details.'
    ],

    education: [
      'Higher Diploma in Computer Software Engineering',
      'ICBT Campus',
      'Currently studying: 4th Semester'
    ],

    contact: [
      'Email: maathuwork2003@gmail.com',
      'GitHub: github.com/maathu-24',
      'LinkedIn: linkedin.com/in/maathu-k-180869425/'
    ]
  };

  function addLine(text, className = '') {
    const line = document.createElement('p');
    line.textContent = text;
    if (className) line.className = className;
    output.appendChild(line);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const command = input.value.trim().toLowerCase();
    if (!command) return;

    addLine('maathu@portfolio:~$ ' + command);

    input.value = '';

    if (command === 'clear') {
      output.innerHTML = '';
      return;
    }

    if (command === 'github') {
      addLine('Opening GitHub profile...');
      window.open('https://github.com/maathu-24', '_blank', 'noopener,noreferrer');
      return;
    }

    if (commands[command]) {
      commands[command].forEach(function (line) {
        addLine(line, 'terminal-highlight');
      });
    } else {
      addLine('Command not found: ' + command);
      addLine('Type "help" to see available commands.');
    }

    output.scrollTop = output.scrollHeight;
  });
})();

/* ============== MAATHU AI ASSISTANT ============== */

(function initMaathuAI() {

  const toggle = document.getElementById('ai-chat-toggle');
  const panel = document.getElementById('ai-chat-panel');
  const close = document.getElementById('ai-chat-close');
  const form = document.getElementById('ai-chat-form');
  const input = document.getElementById('ai-chat-input');
  const messages = document.getElementById('ai-chat-messages');

  if (!toggle || !panel || !close || !form || !input || !messages) return;

  // OPEN CHAT
  toggle.addEventListener('click', function () {
    panel.classList.toggle('is-open');
    if (panel.classList.contains('is-open')) input.focus();
  });

  // CLOSE CHAT
  close.addEventListener('click', function () {
    panel.classList.remove('is-open');
  });

  // ADD MESSAGE
  function addMessage(text, type) {
    const message = document.createElement('div');
    message.className = 'ai-message ai-message--' + type;
    message.textContent = text;

    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  // MAATHU ASSISTANT KNOWLEDGE
  function getResponse(question) {

    const q = question.toLowerCase();

    if (q.includes('who') || q.includes('about') || q.includes('maathu')) {
      return "Maathu is Karunakaran Maathulan, a Software Engineering student at ICBT Campus in Sri Lanka. He is also a freelance website builder.";
    }

    if (q.includes('skill') || q.includes('technology') || q.includes('language')) {
      return "Maathu works with HTML, CSS, JavaScript, Java, Kotlin, C++, PHP, MySQL, Firebase, SQLite and Flutter.";
    }

    if (q.includes('project')) {
      return "Maathu has built several projects, including Bamboo Hut, Family Care, Safe Care, GlobeTrek, PrintXpress, Sweet Cupcake and Genius Books. Explore the Projects section to learn more!";
    }

    if (q.includes('kadesmart') || q.includes('final year')) {
      return "KadeSmart is Maathu's final-year project: an offline-first smart credit management system for small shops, built with Flutter and SQLite.";
    }

    if (q.includes('education') || q.includes('study') || q.includes('college')) {
      return "Maathu is studying Higher Diploma in Computer Software Engineering at ICBT Campus. He is currently in the 4th semester.";
    }

    if (q.includes('contact') || q.includes('email') || q.includes('hire')) {
      return "You can contact Maathu at maathuwork2003@gmail.com. You can also visit his Contact section or GitHub profile.";
    }

    if (q.includes('github')) {
      return "Visit Maathu's GitHub profile: https://github.com/maathu-24";
    }

    if (q.includes('internship') || q.includes('job') || q.includes('available') || q.includes('work')) {
      return "Maathu is open to junior, internship and remote opportunities. Please use the Contact section to get in touch.";
    }

    if (q.includes('thank')) {
      return "You're welcome! 😊 Feel free to ask me anything else about Maathu.";
    }

    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return "Hello! 👋 Welcome to Maathu's portfolio. What would you like to know?";
    }

    return "I'm Maathu's portfolio assistant. I can answer questions about his background, skills, projects, education and contact details. Try asking: 'Show me his projects'.";
  }

  // HANDLE USER MESSAGE
  function sendMessage(question) {

    const text = question.trim();
    if (!text) return;

    addMessage(text, 'user');

    const typing = document.createElement('div');
    typing.className = 'ai-message ai-message--bot';
    typing.textContent = 'Assistant is typing...';

    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(function () {
      typing.textContent = getResponse(text);
      messages.scrollTop = messages.scrollHeight;
    }, 650);
  }

  // FORM SUBMISSION
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const question = input.value;
    input.value = '';

    sendMessage(question);
  });

  // QUICK SUGGESTIONS
  document.querySelectorAll('.ai-chat-suggestions button').forEach(function (button) {
    button.addEventListener('click', function () {
      sendMessage(button.dataset.question || button.textContent);
    });
  });

})();
