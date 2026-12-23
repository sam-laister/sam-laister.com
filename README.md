# sam-laister.com

Two versions of the site on one branch, with a toggle in the top right of each
to switch between them:

- **`/` (root) — the site, and the default.** The React + Vite site, built
  from `/site/` and deployed by GitHub Actions (see
  [Deploying with GitHub Actions](#deploying-with-github-actions)). Until
  Pages is switched to that, it is served from pre-built files committed at the
  root.
- **`/demo/` — the alt version.** The 1999-style static HTML demo.
- **`/site/` — the site's source.** Edit here. With the legacy committed-output
  setup, rebuild and copy the output over the root, deleting the old generated
  files first so removed pages and stale hashed bundles don't linger (not
  needed once deploys go through Actions):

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

## Deploying with GitHub Actions

`.github/workflows/deploy.yml` builds `site/` and deploys it (plus `demo/` at `/demo/`) on every push to `main`. One-time setup:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → add:
   - `POST_PASSWORDS`: the contents of `site/passwords.json` (per-post passwords, keyed by slug)
   - `POST_PASSWORD` (optional): fallback password for protected posts without an entry
3. Once a deploy succeeds, delete the committed build output at the repo root (`assets blog 404.html feed.xml sitemap.xml favicon.svg index.html`); it's no longer served.
