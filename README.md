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
- **Link preview image:** add `image: /assets/images/posts/your-image.png`; otherwise `assets/images/og-default.png` is used.
- **Math:** add `mathjax: true` to render LaTeX with KaTeX.

## Structure

- `index.html` — latest posts
- `archive.html` — every post by year, with search and tag filter (`assets/js/archive.js`)
- `about.md` — About page
- `assets/css/main.scss` — all styles; colors and fonts are CSS variables at the top
- `_config.yml` — site title, menu, footer links, and colors: `palette` (paper, clean or plum) sets the default, `palette_switcher` turns the header dots on or off

Fonts: Inter for headings and Charis SIL (a Charter relative) for text, both SIL OFL and self-hosted in `assets/fonts/`.

## Search engines and AI agents

- `jekyll-seo-tag` writes the description, canonical link, Open Graph/Twitter cards and JSON-LD for every page; `url` in `_config.yml` must be the live address.
- `jekyll-sitemap` builds `/sitemap.xml`; `robots.txt` allows all crawlers and points to it.
- `llms.txt` is a short guide to the site for AI agents. `_plugins/agent_markdown.rb` also writes a plain Markdown copy of each post at `/<post>/index.md` and all posts in `/llms-full.txt`.
- `_headers` (Cloudflare Pages) serves those files with the right content type and keeps the Markdown copies out of search results.
