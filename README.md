# CyberGhost

A modular, developer-friendly **Slidev** presentation template featuring single-file theming, persistent HUD framing, 25+ card variants, stacked media reveals, data-driven diagrams, and a Three.js GLB/GLTF shader viewport.

## Features

- **Single-File Theming (`styles/theme.css`):** Control backgrounds, surfaces, typography, corner radius, HUD frame dimensions, gradients, and `v-click` animation timing from one `:root` config. Comes bundled with a full Tailwind-style CSS variable palette in `styles/palette.css`.
- **Semantic Accent Slots (`accent="1..4"`):** Components and layouts bind to 4 semantic accent slots rather than hardcoded colors, so swapping palettes reskins the entire deck with zero slide rewrites.
- **Modular Layouts:**
  - `deck-base` — Full-width slide layout with optional section tags, centered headers, and view-transition support.
  - `deck-split` — 12-column split layout (7-column content + 5-column `::right::` media pane) with a full-slide `::overlay::` slot.
- **25 `DeckCard` Variants:** Unframed (`tint`, `grad`, `surface`), framed (`framed`, `framed-tint`, `framed-grad`, `framed-surface`, `d-framed`, `d-framed-surface`), left-rail (`rail*`), and top-rail (`t-rail*`) cards with optional mono labels and titles.
- **3D WebGL & Custom Shaders (`ShaderModelFrame`):** Load `.glb`/`.gltf` models with automatic camera framing, PBR lighting, auto-rotation, and custom GLSL fragment shader injection (`uTime` and theme-synced `uAccent` uniforms built in).
- **Stacked Media & Overlays:** Combine `MediaFrame` (`landscape`, `portrait`, `square`) with `StackItem` for rotated click-by-click card stacks, and `SpotlightModal` for blurred full-slide single or side-by-side image comparisons.
- **Data-Driven Diagrams & Links:**
  - `StepFlow` — Horizontal step-by-step workflow pipelines with badges, sub-labels, and operators.
  - `PipelineBar` — Proportional weighted bar charts for budgets, timelines, or performance breakdowns.
  - `Pill` — Interactive link pills (`tint-framed`, `tint`, `framed`) with accent hover glow.
- **Built-In Motion & HUD Frame:** Springy `v-click` reveal transitions out of the box and a persistent outer HUD frame (`global-top.vue`).

## Quick Start

```bash
npm install
npm run dev
```

## How to Customize Everything

1. **Change Colors, Borders, Radius & Motion (1 File Only):**
   Edit `styles/theme.css`. Every layout, card, badge, gradient, and border pulls from the CSS variables in `:root` (referencing the full color tokens in `styles/palette.css` or any custom hex value).
2. **Edit Deck Metadata & Slide Order:**
   Edit `slides.md` to set your presentation title, Google Fonts, and the order of `pages/*.md`.
3. **Toggle or Replace the Persistent Frame:**
   Edit `global-top.vue` (or set `--theme-frame-width: 0px` in `styles/theme.css` for a frameless look).
4. **Write Slides:**
   Duplicate or edit files inside `pages/`. Run `npm run dev` to view the interactive component and theme guide built into the template slides themselves.

## Deployment (GitHub Pages / Cloudflare / Vercel / Netlify)

```bash
# Root domain (e.g., slides.yourdomain.com)
npx slidev build
# Subpath (e.g., [yourdomain.com/talks/my-deck/](https://yourdomain.com/talks/my-deck/))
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

## Release Notes

### v1.0.0

Initial public release of **Cyberghost**. Includes the single-file theming engine, 2 slide layouts
(`deck-base`, `deck-split`), 8 reusable Vue components (including 25 `DeckCard` variants and the
Three.js `ShaderModelFrame`), and 8 interactive template/guide slides.
See full details in the GitHub Release notes.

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
