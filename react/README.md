# Material Index — React migration

This first migration stage keeps the original static Material Index and its live GitHub Pages deployment intact. The React catalog runs separately in this folder for development and review. It uses the same original CSS visual system, product data, and behaviors, without a new backend or production dependency. Two accessibility corrections adjust the save button accessible names to include the visible label and darken the product code in the dialog.

## Run the React version

From this folder (Node.js 22.12+ or 24 recommended):

```sh
npm ci
npm test
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` for the production bundle, and `npm run preview` to test it.

## Learn the architecture

- `App.jsx`: React state for the search, category, sort, session shortlist, and selected product. It derives the visible catalog rather than rebuilding HTML strings.
- `components.jsx`: reusable React UI components, including the native accessible product dialog.
- `catalog.js`: the same six products, pure filtering/sorting, and immutable shortlist updates.
- `catalog.test.js`: functional regression tests for the catalog logic.
- `styles.css`: the original responsive Material Index styling, carried forward into a stylesheet.
- `main.jsx` and `vite.config.js`: entry point and build configuration.

## Browser verification checklist

- Filter by category, search, and sort in both directions.
- Open product details, save/remove from the dialog, close with Escape, and confirm keyboard focus returns.
- Save two products, enter the shortlist, remove the final item, and reset filters.
- Check responsive desktop and mobile layouts, tab key navigation, visible focus, and reduced motion.
- Check accessibility with an automated scanner, including when a dialog is open.

Shortlist is in memory for the current page session, matching the original demo. All material profiles are illustrative. No private client data is provided.

The original root `index.html` remains the current published demo. A future release can switch GitHub Pages to a Vite-built deployment after review. This migration was prepared with AI assistance.
