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
/* ── PROJECT RENDER + FILTER ENGINE ── */
(function () {
  const output   = document.getElementById('projectsOutput');
  const template = document.getElementById('tpl-projects');
  if (!output || !template) return;

  // Pull all cards from the template, preserving data-order sort
  const allCards = Array.from(template.content.querySelectorAll('.pcard'))
    .sort((a, b) => +a.dataset.order - +b.dataset.order);

  // Category icon map — matches data-cat values
  const catIcons = {
    'Featured DA Projects':   'ph-chart-bar',
    'Data Analysis &amp; BI': 'ph-chart-bar',
    'Machine Learning':       'ph-brain',
    'Backend Development':    'ph-code',
  };

  function render(filter) {
    output.innerHTML = '';

    // Which cards pass this filter?
    const visible = allCards.filter(card => {
      if (filter === 'all') return true;
      return (card.dataset.tags || '').split(' ').includes(filter);
    });

    if (visible.length === 0) {
      output.innerHTML = '<p style="color:var(--text-3);font-size:0.85rem;padding:1rem 0;">No projects match this filter.</p>';
      return;
    }

    // When "All" → group by data-cat in order of first appearance
    // When filtered → flat grid, no category headers, SQL Job Market first if sql filter
    if (filter === 'all') {
      const groups = [];
      const seen   = {};
      visible.forEach(card => {
        const cat = card.dataset.cat;
        if (!seen[cat]) { seen[cat] = []; groups.push({ cat, cards: seen[cat] }); }
        seen[cat].push(card);
      });

      groups.forEach(({ cat, cards }) => {
        const section = document.createElement('div');
        section.className = 'proj-category';

        const icon = catIcons[cat] || 'ph-folder';
        section.innerHTML = `<h3 class="cat-label"><i class="ph ${icon}"></i> ${cat}</h3>`;

        const grid = document.createElement('div');
        grid.className = 'pgrid';
        cards.forEach(card => grid.appendChild(card.cloneNode(true)));
        section.appendChild(grid);
        output.appendChild(section);
      });

    } else {
      // Flat filtered view — SQL Job Market pinned first when sql filter active
      let ordered = [...visible];
      if (filter === 'sql') {
        const jobIdx = ordered.findIndex(c => c.querySelector('.ptitle').textContent.includes('Job Market'));
        if (jobIdx > 0) { const [jm] = ordered.splice(jobIdx, 1); ordered.unshift(jm); }
      }

      const grid = document.createElement('div');
      grid.className = 'pgrid';
      ordered.forEach(card => grid.appendChild(card.cloneNode(true)));
      output.appendChild(grid);
    }
  }

  // Initial render
  render('all');

  // Filter button clicks
  document.querySelectorAll('.fb').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fb').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });
})();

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
