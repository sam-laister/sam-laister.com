# sam-laister.com

Two versions of the site on one branch, with a toggle in the top right of each
to switch between them:

- **`/` (root) — the site, and the default.** The React + Vite site, pre-built
  to static files. This repo's GitHub Pages is in legacy mode (it serves the
  branch root as-is, no build step), so the built output is committed at the
  root.
- **`/demo/` — the alt version.** The 1999-style static HTML demo.
- **`/site/` — the site's source.** Edit here, then rebuild and copy the
  output over the root. Delete the old generated files first so removed pages
  and stale hashed bundles don't linger:

  ```sh
  cd site
  npm ci
  npm run build     # outputs to site/build/
  cd ..
  rm -rf assets blog 404.html feed.xml sitemap.xml favicon.svg index.html
  cp -r site/build/. .
  ```

The toggle lives in `site/src/components/Layout.tsx` + `site/src/styles.css`
(site) and `demo/index.html` + `demo/style.css` (alt). Both use plain links
(`/demo/` and `/`), not client-side routing, since each version is a separate
page.

Note: `site/scripts/prerender.js` was patched to import the SSR bundle via
`pathToFileURL` so the build also runs on Windows.
