# sam-laister.com — combined site branch

Two versions of the site on one branch, with a toggle in the top right of each
to switch between them:

- **`/` (root) — the old site, and the default.** The React + Vite site from
  `feature/v2`, pre-built to static files. This repo's GitHub Pages is in
  legacy mode (it serves the branch root as-is, no build step), so the built
  output is committed at the root.
- **`/demo/` — the new HTML demo.** The 1999-style static demo that used to
  live at the root.
- **`/v2/` — the old site's source.** Edit here, then rebuild and copy the
  output over the root:

  ```sh
  cd v2
  npm ci
  npm run build     # outputs to v2/build/
  cp -r build/. ..
  ```

The toggle lives in `v2/src/components/Layout.tsx` + `v2/src/styles.css`
(old site) and `demo/index.html` + `demo/style.css` (demo). Both use plain
links (`/demo/` and `/`), not client-side routing, since each version is a
separate page.

Note: `v2/scripts/prerender.js` was patched to import the SSR bundle via
`pathToFileURL` so the build also runs on Windows.
