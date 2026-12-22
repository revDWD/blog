# AGENTS.md

Context for AI agents working on blog.abbydavid.com (the Abby + David Workshop).

- Static Astro site, deployed by Cloudflare on every push to `main` (`wrangler.jsonc`, Node from `.node-version`). No server code, no adapter.
- Cloudflare's pull request builds need the `previews` block in `wrangler.jsonc`, even while it is empty.
- Purpose: **this is where David blogs.** It is not another place to present the projects; those live only at https://abbydavid.com/projects/. Don't add project pages, cards or lists here.
- **David's words only.** Don't publish sample posts, or posts David hasn't written or approved. Don't invent facts or opinions for Abby or David.
- Keep it simple: a list of posts and the posts. No tags, categories, search or other ways to browse until there are enough posts to need them. No custom navigation metaphors or decorative generated content (see `docs/ROLLBACK.md`).
- Design matches abbydavid.com: same tokens and fonts (Newsreader, Atkinson Hyperlegible Next, IBM Plex Mono), fine rules, "Fig. N" captions, no shadows. The theme key `abbydavid-theme` and the `.abbydavid.com` cookie are shared with the main site, and so is the menu.
- Posts live in `src/content/posts/`; the README explains the format.
- Check before pushing: `npm run build`, and pages at 375px and 1440px in light and dark. While there are no published posts, the build warns that the `posts` collection is empty; that is the only expected warning.
