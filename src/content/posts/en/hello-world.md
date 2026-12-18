---
title: Building a Blog That Deploys Itself
description: How I set up this site with Astro and GitHub Pages — content structure, bilingual routing, and push-to-deploy.
date: 2026-12-17
tags: [astro, github-actions, web]
draft: true
---

> This is a **sample post** showing how tech posts look. Set `draft: true` to `false` (or delete the line) to publish it.

## Why Astro

What I wanted was simple:

1. Write posts in **Markdown**, no database
2. Fast pages with zero JavaScript by default
3. Math and syntax highlighting

Astro checks all three boxes.

## How content is organized

Each post is a Markdown file inside its language folder:

```text
src/content/posts/
├── zh/
│   └── hello-world.md   ← Chinese
└── en/
    └── hello-world.md   ← English (same name = translation)
```

## Push to deploy

With GitHub Actions set up in `.github/workflows/deploy.yml`, every push rebuilds the site:

```bash
git add .
git commit -m "new post"
git push   # wait a minute, the site is live
```

| Step | What happens | Time |
| --- | --- | --- |
| install | Install deps | ~20s |
| build | Generate static pages | ~10s |
| deploy | Publish to Pages | ~15s |

---

That's it! Next up: adding comments.
