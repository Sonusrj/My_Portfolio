// Paste your Google Drive resume link between the quotes. The Resume button appears once you do.
const RESUME_URL = 'https://drive.google.com/file/d/1-Vpcu0oNcAIp2ugtv4ZQWgyzA9Us8rId/view?usp=sharing';

const TOOLS = {
 "python": [
  "Python",
  "Cleaned 24 monthly UPI files in 3 layouts, wrote the hospital Excel export script, and built Django features at Zapuza."
 ],
 "pandas": [
  "pandas",
  "Merged 117 spellings of bank names into 61 banks and shaped 1,198 bank-month rows."
 ],
 "excel": [
  "Excel",
  "The source for both main projects. Pivot tables, lookups and formatted report exports."
 ],
 "mysql": [
  "MySQL",
  "Built a star schema for the UPI data and a 9-table database with triggers for the hospital data."
 ],
 "postgresql": [
  "PostgreSQL",
  "Ran the data job market analysis with joins, CTEs and aggregations."
 ],
 "dbt": [
  "dbt",
  "Intermediate level: models that transform data inside the warehouse."
 ],
 "databricks": [
  "Databricks",
  "Intermediate level: working with data in notebooks on the lakehouse platform."
 ],
 "powerbi": [
  "Power BI",
  "A 4-page UPI dashboard and a 3-page hospital dashboard, with DAX measures."
 ],
 "jupyter": [
  "Jupyter",
  "Notebooks for loading, bank name mapping and testing my own findings."
 ],
 "git": [
  "Git",
  "Version control for my projects and for team code at Zapuza."
 ],
 "jira": [
  "Jira",
  "Followed sprint work on Agile tasks during my developer internship."
 ],
 "servicenow": [
  "ServiceNow",
  "Practised incident, problem and change workflows in self-study."
 ],
 "linux": [
  "Linux",
  "Command line basics for files, processes and logs, from self-study."
 ],
 "postman": [
  "Postman",
  "Practised testing REST APIs in self-study."
 ]
};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Navigation: highlight the section on screen, hide the bar while scrolling down
const views = $$('.view'), links = $$('nav a'), pill = $('.pill'), top_ = $('.top');
let lastY = scrollY, current = '';
function onScroll() {
  const mark = innerHeight * 0.4;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const view = atEnd ? views.at(-1) : views.filter(v => v.getBoundingClientRect().top <= mark).at(-1) || views[0];
  if (view.id !== current) { current = view.id; movePill(); }
  top_.classList.toggle('away', scrollY > lastY && scrollY > 200);
  lastY = scrollY;
}
function movePill() {
  links.forEach(a => a.hash === '#' + current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const a = $('nav a[aria-current]');
  pill.style.width = a.offsetWidth + 'px';
  pill.style.transform = `translateX(${a.offsetLeft}px)`;
  const nav = a.parentElement;
  nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2 });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', movePill);
onScroll();
document.fonts.ready.then(movePill);

// Project tabs
$$('.case').forEach(card => {
  const buttons = $$('.tabs button', card), texts = $$('.tabtext > div', card);
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    buttons.forEach((x, j) => x.setAttribute('aria-selected', i === j));
    texts.forEach((t, j) => t.hidden = i !== j);
  }));
});

// Toolkit tiles are display only
$$('.tool').forEach(t => t.disabled = true);

// Skill explorer
$$('[data-skill]').forEach(b => b.addEventListener('click', () => {
  $$('[data-skill]').forEach(x => x.setAttribute('aria-selected', x === b));
  $$('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== b.dataset.skill);
}));

// Job steps
$$('.job').forEach(job => {
  const buttons = $$('.steps button', job), texts = $$('.steptext p', job);
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    buttons.forEach((x, j) => x.setAttribute('aria-selected', i === j));
    texts.forEach((t, j) => t.hidden = i !== j);
  }));
});

// Project filter
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('[data-group]').forEach(g => g.hidden = b.dataset.filter !== 'all' && !g.dataset.group.split(' ').includes(b.dataset.filter));
}));

// Show the drawn steps when a workflow GIF has not been added yet
$$('.workflow img').forEach(img => {
  const missing = () => img.closest('.workflow').classList.add('nogif');
  img.addEventListener('error', missing);
  if (img.complete && !img.naturalWidth) missing();
});

// Copy email
$('#copy').addEventListener('click', async () => {
  const label = $('#copied');
  try { await navigator.clipboard.writeText('sonusaroj02010@gmail.com'); label.textContent = 'Copied'; }
  catch { location.href = 'mailto:sonusaroj02010@gmail.com'; }
  setTimeout(() => label.textContent = 'Copy', 2000);
});

if (RESUME_URL) $$('[data-resume]').forEach(a => { a.href = RESUME_URL; a.hidden = false; });

// ===== Phone menu =====
const menu = document.createElement('button');
menu.type = 'button';
menu.className = 'menu';
menu.textContent = 'Menu';
menu.setAttribute('aria-expanded', 'false');
$('.top nav').before(menu);
function setMenu(open) {
  top_.classList.toggle('open', open);
  menu.textContent = open ? 'Close' : 'Menu';
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!top_.classList.contains('open')));
links.forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Keep the header in place while the menu is open
addEventListener('scroll', () => { if (top_.classList.contains('open')) top_.classList.remove('away'); }, { passive: true });

// Remove any project image that has not been added yet, so the icon shows instead
$$('.art img').forEach(img => {
  img.addEventListener('error', () => img.remove());
  if (img.complete && !img.naturalWidth && img.loading !== 'lazy') img.remove();
});

// ===== Scroll progress bar and experience line =====
const progress = document.createElement('div');
progress.className = 'progress';
document.body.append(progress);
const timeline = $('.timeline');
function paint() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  const box = timeline.getBoundingClientRect();
  timeline.style.setProperty('--line', Math.min(1, Math.max(0, (innerHeight * 0.7 - box.top) / box.height)));
}
addEventListener('scroll', paint, { passive: true });
addEventListener('resize', paint);
paint();

// ===== Reveal on scroll =====
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const watcher = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    watcher.unobserve(target);
    target.classList.add('in');
    // Clean up afterwards so hover effects respond instantly
    setTimeout(() => target.classList.remove('rv', 'in', 'left', 'right', 'pop'), 1600);
  }), { rootMargin: '0px 0px -8% 0px' });

  const reveal = (selector, style, step = 0.08) => $$(selector).forEach((el, i) => {
    el.classList.add('rv');
    if (style) el.classList.add(style);
    const order = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--d', Math.min(order, 6) * step + 's');
    watcher.observe(el);
  });
  reveal('.hello > *', 'left', 0.12);
  reveal('.board', 'right');
  reveal('.tool', 'pop');
  reveal('.pagehead, .sub, .duo > div > h2');
  reveal('.story', 'left');
  reveal('.kit li', 'pop', 0.05);
  reveal('.skilllist button', 'right', 0.06);
  reveal('.case:nth-child(1)', 'left');
  reveal('.case:nth-child(2)', 'right');
  reveal('.mini, .job, .certs li, .education-card, .contact > *');
}
