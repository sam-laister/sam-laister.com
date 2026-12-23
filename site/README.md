# sam-laister.com

My portfolio and blog. React + Vite, prerendered to static HTML in `build/` and hosted on GitHub Pages.

## Develop

```sh
npm install
npm run dev       # http://localhost:5173 (drafts are visible here)
npm run build     # static site in build/
npm run preview   # serve build/ like GitHub Pages does
```

## Writing a post

```sh
npm run new-post -- "My post title" --category writeup --tags go,docker
```

That creates `posts/my-post-title.md`:

```md
---
title: "My post title"
date: 2026-09-28
category: writeup        # personal | writeup | project
summary: "One or two sentences, shown in lists and search results."
tags: [go, docker]
draft: true              # drafts only show in `npm run dev`
---

Markdown goes here. Code blocks are syntax highlighted.
```

Set `draft: false` when it's ready, commit and push to `main`; the deploy workflow builds and publishes the site (see the root README for setup). Protected posts also need a password, see below. The filename becomes the URL: `posts/my-post-title.md` is `/blog/my-post-title`.

Images can go in `public/` (e.g. `public/images/foo.png`) and be used as `![alt](/images/foo.png)`.

## Password-protected posts

Add `protected: true` to a post's frontmatter. At build time the body is encrypted (AES-256-GCM, key from PBKDF2) and only the ciphertext ships; readers see a password form and the post is decrypted in their browser. The password is read from `POST_PASSWORD`, so it never lives in the repo:

```sh
POST_PASSWORD='your password' npm run build
# or put POST_PASSWORD=... in site/.env.local (git-ignored), which also works for `npm run dev`
```

To give each post its own password (say, that day's puzzle answer), create `site/passwords.json` (git-ignored), keyed by post slug:

```json
{ "advent-of-code-2026-day-1": "1234567", "advent-of-code-2026-day-2": "89012" }
```

In CI the same JSON lives in the `POST_PASSWORDS` repo secret. A post uses its entry if there is one, otherwise `POST_PASSWORD`. The build fails if a protected post has neither. Passwords are trimmed, and a correct one is remembered per post for the browser tab.

Limits (it's a static site, so this is a lock, not a vault): the title, date, tags and summary stay public (lists, RSS, sitemap), the body is excluded from search, and anyone who gets the password, or brute-forces a weak one offline, can read it. Use a long passphrase. Changing the password means rebuilding, and old ciphertext stays in git history.

## Project series (hubs with linked parts)

A post with `category: project` can act as a **hub** for a series of posts. Member posts declare membership in frontmatter:

```md
---
title: "Day 1"
category: writeup
project: advent-of-code-2026   # slug of the hub post
order: 1                       # optional position within the series
draft: false
---
```

- The hub page automatically lists its parts ("Parts"), in `order` then date sequence.
- Member pages show a "Part N of M in ‹hub›" link and get **previous/next part navigation** at the bottom (instead of the global older/newer posts).
- `npm run new-post -- "Day 1" --project advent-of-code-2026 --order 1` scaffolds a member post.
- The build **fails** if a `project` reference is dangling, points at a non-project post, is self-referential, or if a hub itself belongs to a project (checked in `scripts/prerender.js`). Drafts don't count as hubs — publish the hub first.

## How it fits together

- `posts/*.md` are turned into data at build time by a small plugin in `vite.config.ts` (frontmatter is validated, markdown is rendered and highlighted). No markdown parsing happens in the browser.
- The homepage bio is written in `src/pages/Home.tsx`; links and the "Things I’ve made" list are in `src/data/profile.ts`.
- `scripts/prerender.js` renders every page to its own `index.html` after the build, plus `404.html`, `sitemap.xml` and `feed.xml` (RSS).
- Search and filters run in the browser and live in the URL (`/blog?q=docker&category=project&tag=go`), so filtered views can be shared.
