# Material Index — React + TypeScript

The strictly typed React catalog in this folder uses the same original CSS visual system, product data, and behaviors, without a new backend. Two accessibility corrections adjust the save button accessible names to include the visible label and darken the product code in the dialog.

## Run the React version

From this folder (Node.js 22.12+ or 24 recommended):

~~~sh
npm ci
npm run typecheck
npm test
npm run dev
~~~

Open the local URL printed by Vite. Run `npm run build` for strict type-checking and the production bundle, and `npm run preview` to test it.

## Learn the architecture

- `App.tsx`: Typed React state and DOM refs for the search, category, sort, session shortlist, and selected product. It derives the visible catalog rather than rebuilding HTML strings.
- `components.tsx`: reusable React UI components with typed props and callbacks, including the native accessible product dialog.
- `catalog.ts`: the Product, Category, ProductId and SortOrder types, the same six products, pure filtering/sorting, and immutable shortlist updates.
- `catalog.test.ts`: seven functional regression tests, including invalid sort values.
- `styles.css`: the original responsive Material Index styling, carried forward into a stylesheet.
- `main.tsx` and `vite.config.ts`: entry point and build configuration.

- `tsconfig.json`: strict compile-time checks with no JavaScript emitted by the compiler; Vite handles bundling. Every CI production build runs `npm run typecheck`.

## Browser verification checklist

- Filter by category, search, and sort in both directions.
- Open product details, save/remove from the dialog, close with Escape, and confirm keyboard focus returns.
- Save two products, enter the shortlist, remove the final item, and reset filters.
- Check responsive desktop and mobile layouts, tab key navigation, visible focus, and reduced motion.
- Check accessibility with an automated scanner, including when a dialog is open.

Shortlist is in memory for the current page session, matching the original demo. All material profiles are illustrative. No private client data is provided.

## Publishing

The [build and deploy workflow](../.github/workflows/deploy-pages.yml) runs a clean install, tests, strict type-checking and the Vite build for pull requests and main updates. Only main can publish the generated `dist/` artifact to [Material Index on GitHub Pages](https://dariush7869.github.io/material-index/). The original root `index.html` remains a static fallback. The React and TypeScript migrations were prepared with AI assistance.
