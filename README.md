# fatemi.blog

Personal blog of Amir Fatemi, built with [Jekyll](https://jekyllrb.com/).

## Run locally

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Writing a post

Add a file to `_posts/` named `YYYY-MM-DD-title.md`:

```markdown
---
title: "My post title"
layout: post
tags: [programming, notes]
description: "Optional one-line summary for the home page and link previews."
---

Post text in Markdown.
```

- **Tags** are plain words in the `tags` list. Every tag shows on the post and becomes a filter on the Archive page; no extra pages to create.
- **Summary:** the home page uses `description` if set, otherwise the first paragraph.
- **Math:** add `mathjax: true` to render LaTeX with KaTeX.

## Structure

- `index.html` — latest posts
- `archive.html` — every post by year, with search and tag filter (`assets/js/archive.js`)
- `about.md` — About page
- `assets/css/main.scss` — all styles; colors and fonts are CSS variables at the top
- `_config.yml` — site title, menu, footer links, and colors: `palette` (paper, clean or plum) sets the default, `palette_switcher` turns the header dots on or off

Fonts: Inter for headings and Charis SIL (a Charter relative) for text, both SIL OFL and self-hosted in `assets/fonts/`.
