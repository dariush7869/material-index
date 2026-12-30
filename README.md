# Material Index

[![Build and deploy](https://github.com/dariush7869/material-index/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/dariush7869/material-index/actions/workflows/deploy-pages.yml) [![React migration checks](https://github.com/dariush7869/material-index/actions/workflows/react-quality.yml/badge.svg)](https://github.com/dariush7869/material-index/actions/workflows/react-quality.yml)

[Open the live demo](https://dariush7869.github.io/material-index/)

An original industrial material catalog concept built with **React, TypeScript, CSS and Vite**. It demonstrates how a technical product range can be presented through an approachable, responsive web interface. The React and TypeScript migrations preserve the original catalog's six illustrative products, visual system and interactions.

## Features

- Category filters for tubular, flat and structural products
- Instant text search and alphabetical sorting
- Product-detail dialogs with clear material and form information
- Session-based shortlist with a live item count
- Responsive layout, visible keyboard focus and reduced-motion support
- No backend or tracking; the product data is illustrative

## Run locally

Use Node.js 22.12+ (24 recommended). From the repository:

```sh
cd react
npm ci
npm run typecheck
npm test
npm run dev
```

Run `npm run build` to type-check the source and create the production bundle, and `npm run preview` to inspect it. The [React source and architecture guide](./react/) describes the components, state, catalog functions and tests.

## Quality checks

- [React checks](https://github.com/dariush7869/material-index/actions/workflows/react-quality.yml): a clean dependency install, seven regression tests, strict TypeScript checking, and a Vite production build.
- [Build and deploy](https://github.com/dariush7869/material-index/actions/workflows/deploy-pages.yml): verifies, type-checks and builds the React app; only the main branch can publish the resulting Pages artifact.
- [Classic site checks](https://github.com/dariush7869/material-index/actions/workflows/site-quality.yml): maintain regression coverage for the original static fallback.

The initial React migration was locally tested in Chromium at 320, 360, 768 and 1280 px. Automated axe checks reported no WCAG A/AA violations in those initial views and open product dialogs; this is not a full accessibility certification or a physical-device test.

## Deployment and fallback

GitHub Pages is configured to publish the Vite output from `react/dist` rather than committing generated assets. The public URL stays the same. The original framework-free root `index.html` is retained unchanged as an inspectable historical version and emergency fallback.

## Design notes

A muted industrial palette, compact catalog cards and original CSS product illustrations keep the browsing experience functional and visually cohesive. The layout prioritizes readability and navigation over decoration.

All product entries are illustrative demonstration data. This is a frontend concept, not a quotation system or engineering specification. No private client source code or assets are included.

---

Portfolio concept by Dariush Manouchehri. React and TypeScript migrations prepared with AI assistance.
