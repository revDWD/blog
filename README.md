# Abby + David Workshop · blog.abbydavid.com

David's blog. A small static site in the same design system as [abbydavid.com](https://abbydavid.com).
Projects are not listed here; they live at [abbydavid.com/projects](https://abbydavid.com/projects/).

```
npm install
npm run dev      # http://localhost:4321
npm run build    # static site → dist/
```

**Deploy:** Cloudflare builds and publishes every push to `main`. The build command is `npm run build`, and `wrangler.jsonc` points Cloudflare at `dist/`. Astro needs **Node 22.23.4 or newer**, pinned in `.node-version`.

## Writing a post

Add a file to `src/content/posts/`. The file name becomes the address: `my-first-post.md` appears at `/posts/my-first-post/`. Copy `_template.md` to start, or begin with this:

```markdown
---
title: Post title
date: 2026-12-22
summary: One optional sentence, shown under the title in the list.
---

Write the post here, in Markdown.
```

- **On an iPad:** in the repo on github.com, open `src/content/posts/`, choose *Add file → Create new file*, and commit. The post goes live when Cloudflare finishes building.
- **Not ready yet?** Add `draft: true` under the date. Drafts show with `npm run dev` and are never published on the site, but the file is still public in this repo.
- **Changed later?** Add `updated: 2027-01-05` to show an updated date.
- **Pictures:** put the file in `public/images/`, then write `![Describe the picture](/images/file.jpg)`.

For numbered captions, galleries or video, name the file `.mdx` instead of `.md`. These work without imports:

```mdx
<Figure src="/images/x.webp" alt="…" width={1600} height={900} caption="…" />

<Gallery columns={2}>
  <Figure … />
  <Figure … />
</Gallery>

<Video youtube="VIDEO_ID" title="…" />
```

## Structure

```
src/content/posts/      one file per post
src/content.config.ts   the fields a post can have
src/lib/content.ts      loading and date formatting
src/pages/              / (all posts), /posts/<slug>/, /rss.xml, 404
src/components/         Header, Footer, mdx/*
src/styles/global.css   tokens shared with abbydavid.com
public/_redirects       sends old /projects/ links to abbydavid.com
```

Earlier versions of the site, and why they were replaced, are in [`docs/ROLLBACK.md`](./docs/ROLLBACK.md).
