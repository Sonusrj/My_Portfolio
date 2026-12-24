// Paste your Google Drive resume link between the quotes. The Resume button appears once you do.
const RESUME_URL = '';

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

// Toolkit: click to read, and cycle on its own until the visitor picks one
const tools = $$('.tool');
function showTool(key) {
  tools.forEach(t => t.setAttribute('aria-pressed', t.dataset.tool === key));
  [$('#tname').textContent, $('#ttext').textContent] = TOOLS[key];
}
let auto = 0, n = 0;
showTool(tools[0].dataset.tool);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  auto = setInterval(() => showTool(tools[n = (n + 1) % tools.length].dataset.tool), 3000);
}
tools.forEach(t => t.addEventListener('click', () => { clearInterval(auto); showTool(t.dataset.tool); }));
$('.board').addEventListener('pointerenter', () => clearInterval(auto));
$('.board').addEventListener('focusin', () => clearInterval(auto));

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
  $$('[data-group]').forEach(g => g.hidden = b.dataset.filter !== 'all' && g.dataset.group !== b.dataset.filter);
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
