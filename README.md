# Modular Slidev Presentation Template

A reusable, developer-friendly Slidev template featuring **single-file styling**, persistent HUD framing, split/base layouts, stacked media reveals, and data-driven diagrams.

## Quick Start

```bash
npm install
npm run dev
```

## How to Customize Everything

1. **Change Colors, Borders, Radius & Motion (1 File Only):**
   Edit `styles/theme.css`. Every layout, card, badge, gradient, and border pulls from the CSS variables in `:root`. VS Code renders inline color pickers next to each hex code.
2. **Edit Deck Metadata & Slide Order:**
   Edit `slides.md` to set your presentation title, Google Fonts, and the order of `pages/*.md`.
3. **Toggle or Replace the Persistent Frame:**
   Edit `global-top.vue` (or delete its inner `<div>` if you want a frameless look).
4. **Write Slides:**
   Duplicate or edit files inside `pages/`. Run `npm run dev` to view the interactive guide built into the template slides themselves.

## Deployment (GitHub Pages / Cloudflare / Vercel / Netlify)

```bash
# Root domain (e.g., slides.yourdomain.com)
npx slidev build

# Subpath (e.g., yourdomain.com/talks/my-deck/)
npx slidev build --base /talks/my-deck/
```

Upload the generated `dist/` folder to any static host, and configure SPA fallback routing (`/* /index.html 200` on Cloudflare/Netlify or `404.html` copy on GitHub Pages).
