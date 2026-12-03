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

## Sample

![slide-0](docs/01.png)
![slide-0](docs/02.png)
![slide-1](docs/11.png)
![slide-2](docs/21.png)
![slide-2](docs/22.png)
![slide-3](docs/31.png)
![slide-4](docs/41.png)
![slide-5](docs/51.png)
![slide-6](docs/61.png)
![slide-7](docs/71.png)

## License

Copyright 2026 trizyal

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at
http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
