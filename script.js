(function () {
  // Responsive Navbar Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  const navLinks = nav.querySelectorAll('a');
  const ANCHOR_BREAKPOINT = 850; // Match your CSS

  if (navToggle && nav) {
    function openMenu() {
      nav.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
      nav.setAttribute('aria-hidden', 'false');
      navToggle.setAttribute('aria-label', 'Close menu');
      const firstLink = nav.querySelector('a');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
    function closeMenu() {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      nav.setAttribute('aria-hidden', 'true');
      navToggle.setAttribute('aria-label', 'Open menu');
    }
    function toggleMenu() {
      nav.classList.contains('open') ? closeMenu() : openMenu();
    }
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !navToggle.contains(e.target)) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) closeMenu();
    });
    nav.addEventListener('click', (e) => {
      const target = e.target;
      if (target.tagName === 'A' && window.innerWidth < ANCHOR_BREAKPOINT) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= ANCHOR_BREAKPOINT) {
        nav.classList.remove('open');
        nav.setAttribute('aria-hidden', 'false');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      } else {
        nav.setAttribute('aria-hidden', nav.classList.contains('open') ? 'false' : 'true');
      }
    }, { passive: true });
  }

  // Set current year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Nav link click highlight (each page marks its own active link in the HTML)
  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
})();

// ===== Interactive enhancements =====
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll reveal: fade/slide sections and cards in as they enter the viewport
  const revealTargets = document.querySelectorAll(
    '.about-inner, .edu-item, .exp-item, .project-card, .contact-card'
  );
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealTargets.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(el => io.observe(el));
  }

  // 2. Back-to-top button
  const topBtn = document.createElement('button');
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.textContent = '↑';
  document.body.appendChild(topBtn);
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  // 3. Lightbox for project screenshots
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button class="lightbox-close" aria-label="Close image">&times;</button><img alt="" />';
  document.body.appendChild(box);
  const boxImg = box.querySelector('img');

  function closeBox() { box.classList.remove('open'); }
  box.addEventListener('click', closeBox);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox(); });

  document.querySelectorAll('.project-images img').forEach(img => {
    img.addEventListener('click', () => {
      boxImg.src = img.src;
      boxImg.alt = img.alt;
      box.classList.add('open');
    });
  });
})();
