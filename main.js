/* ═══════════════════════════════════════════════════
   SONU SAROJ PORTFOLIO v3 — MAIN JS
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── LOADER ──────────────────────────── */
  const loader = document.getElementById('loader');
  const hideLoader = () => loader.classList.add('done');
  window.addEventListener('load', () => setTimeout(hideLoader, 800));
  setTimeout(hideLoader, 2500);

  /* ── SMOOTH SCROLL ───────────────────── */
  const nav = document.getElementById('nav');
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
      navMobile.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  /* ── NAV SCROLL STYLE ────────────────── */
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ── HAMBURGER ───────────────────────── */
  const hamburger = document.getElementById('navHamburger');
  const navMobile = document.getElementById('navMobile');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMobile.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) {
      hamburger.classList.remove('open');
      navMobile.classList.remove('open');
    }
  });

  /* ── SCROLL REVEAL ───────────────────── */
  const ro = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        ro.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -28px 0px' });
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

  /* ── PROJECT FILTERS (category-aware) ── */
  // Filter both individual cards AND hide empty category sections
  document.querySelectorAll('.fb').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fb').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      const cards = document.querySelectorAll('.pcard');

      cards.forEach(card => {
        const tags = card.getAttribute('data-tags') || '';
        card.classList.toggle('hidden', filter !== 'all' && !tags.includes(filter));
      });

      // Hide category headers when all their cards are hidden
      document.querySelectorAll('.proj-category').forEach(cat => {
        const visibleCards = cat.querySelectorAll('.pcard:not(.hidden)');
        cat.classList.toggle('hidden', visibleCards.length === 0);
      });
    });
  });

  /* ── ACTIVE NAV HIGHLIGHT ────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const so = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => so.observe(s));

  /* ── FOOTER YEAR ─────────────────────── */
  const fc = document.getElementById('footerCopy');
  if (fc) fc.textContent = `Pune, India · ${new Date().getFullYear()}`;

});
