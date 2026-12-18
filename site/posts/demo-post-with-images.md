---
title: "Demo post with images"
date: 2026-12-18
category: writeup
summary: A demo write-up showing how images work in posts, with a few photos from around Bristol.
tags: [demo, photos]
draft: false
---

This post exists to show how images render in a write-up. The recipe: drop files in `site/public/img/`, then reference them with **absolute** paths like `/img/clifton-bridge.jpg`. Absolute paths matter because post pages live at `/blog/<slug>/` — a relative path would resolve against the wrong directory and 404.

![The Clifton Suspension Bridge spanning the Avon gorge](/img/clifton-bridge.jpg)

*The Clifton Suspension Bridge.* Images are capped at the column width (`.prose img { max-width: 100%; height: auto }`), so large photos scale down instead of overflowing the page.

## A second photo

![The Avon gorge seen from the bridge](/img/avon-gorge.jpg)

Alt text is not optional in practice: it is what screen readers announce, and what visitors see if the image fails to load.

## And the mascot

![Sam's cartoon head, spinning](/img/sam-head.png)

That is the whole system: standard markdown image syntax `![alt](/img/file.jpg)`, files served from `site/public/img/`, absolute URLs. Rebuild with `npm run build` and the images are copied into the output automatically.
