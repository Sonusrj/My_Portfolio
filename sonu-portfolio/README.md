# Sonu Saroj — Portfolio Website

Dark editorial, dashboard-inspired portfolio. Built with pure HTML / CSS / JS. Deploys to GitHub Pages in under 2 minutes with zero setup.

---

## 📁 Project Structure

```
sonu-portfolio/
├── index.html              ← Main page (all content lives here)
├── assets/
│   ├── css/
│   │   └── style.css       ← All styles
│   ├── js/
│   │   └── main.js         ← Loader, scroll reveal, filters, animations
│   └── Sonu_Saroj_Resume.pdf   ← ⚠️ ADD YOUR RESUME HERE
└── README.md
```

---

## 🚀 Deploy to GitHub Pages (2 minutes)

1. **Create a GitHub repo** named `sonusarj.github.io` (or any name, e.g. `portfolio`)
2. **Upload all files** — drag & drop or push via git:
   ```bash
   git init
   git add .
   git commit -m "initial portfolio"
   git remote add origin https://github.com/Sonusrj/<repo-name>.git
   git push -u origin main
   ```
3. Go to **Settings → Pages → Source: main branch → / (root)**
4. Your site is live at `https://sonusarj.github.io/<repo-name>/`

### If repo is named `sonusarj.github.io`:
Site is live at `https://sonusarj.github.io/` (root domain, no subfolder).

---

## ⚠️ IMPORTANT: Add Your Resume

Place your resume PDF at:
```
assets/Sonu_Saroj_Resume.pdf
```

The "Download Resume" button and nav CTA both link to this path.

---

## ✏️ How to Customize

### Update Contact Info
In `index.html`, search for `sonusaroj02010@gmail.com` and update.

### Update LinkedIn / GitHub Links
Search for `linkedin.com/in/sonu-saroj` and `github.com/Sonusrj` and replace with your URLs.

### Add a New Project
Copy one of the `<article class="project-card">` blocks in the Projects section and fill in:
- `data-tags` attribute (space-separated: `sql python powerbi ml`)
- Title, description, impact numbers
- GitHub link

### Change the Accent Color
In `style.css`, find:
```css
--accent: #297754;
```
Replace with any hex color. All glows, highlights, and bars will update automatically.

### Update "Available for opportunities" badge
Search for `Available for opportunities` in `index.html`.

---

## 🎨 Design Decisions

| Element | Choice | Why |
|---|---|---|
| Font (display) | Syne 800 | High-impact, editorial weight |
| Font (body) | DM Sans | Clean, readable, modern |
| Font (code) | DM Mono | Authentic terminal feel |
| Accent color | #4fffb0 (electric mint) | Data/tech associations without the cliché purple |
| Layout | CSS Grid, no framework | Zero dependencies, fast load |
| Animations | CSS + IntersectionObserver | No GSAP needed, performant |

---

## 📦 Dependencies (CDN only, no npm)

- **Phosphor Icons** — icon set via CDN
- **Google Fonts** — Syne, DM Sans, DM Mono

No build step. No Node. No webpack. Open `index.html` in a browser and it works.

---

## 🔧 Local Preview

```bash
# Option 1: Python
python -m http.server 3000

# Option 2: VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

---

Built with intent. No templates. No AI slop aesthetics.
