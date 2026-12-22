# The rollback: from star atlas to workshop (Nov 24, 2026)

The site launched on Nov 23, 2026 as an interactive star chart: projects were stars, fields were constellations, and the homepage was a map you had to learn to read. It was creative, but it got in the way of the site's one job: **showing the work**. This rollback removes it.

The last version of the star site is commit **`cc13dcb`** on `main`. To look at or recover anything: `git show cc13dcb:<path>`, or check it out with `git checkout cc13dcb`.

## What was removed, and why

| Removed | Why |
|---|---|
| **The star atlas homepage**: a build-time star chart, constellation figures, threads, glide-zoom, roving keyboard focus, hover specimen cards, pulse and draw-in animations, the "since your last visit" line | A visitor had to learn a custom interface before they could see a single project. Four projects don't need a map. It was the largest source of code, bugs and layout edge cases on the site. |
| **The star metaphor everywhere else**: star glyphs for status, "constellation" field pages, constellation plates on each project, star-themed copy | It's the same metaphor, repeated. Status is now a word with a small dot, and categories are plain categories. |
| **Sample content**: 8 placeholder projects, a sample build log, two sample notes, sample bench items | The site should only show real work. Placeholders, even labelled ones, read as filler. |
| **"The Workshop Atlas" dossier, its log and the "workshop opens" note** | They documented the removed concept. The design history lives in git (commit `cc13dcb`, file `DESIGN.md`). |
| **The Ledger, the Bench page, tag pages, field pages, the logs section, `/atlas.json`** | These were five ways to browse four projects. They're replaced by one Projects page with category filters. |
| **Notes** | There were no real notes yet. An empty section in the nav is friction. See "Adding Notes" below. |
| **Per-entry share images** (resvg renderer, bundled TTF fonts, a post-build integration) | These were the cause of every failed Cloudflare deploy, for a small benefit. Pages now use the project's own picture, or abbydavid.com's share image. |
| **Dossier extras**: a sticky "specimen card" sidebar, status progress track, generated contents list, "threads" section, before/after slider, log components, sidenotes in the margin | They added density without explaining the projects better. |
| **Page-transition effects** and relative "3 days ago" dates | Decoration. |
| **Dependencies**: `@resvg/resvg-js`, `@expo-google-fonts/*`, `@fontsource*` | Nothing uses them any more. The fonts are self-hosted in `public/fonts/`. |

**In numbers:** 69 pages became 7, about 3,350 lines of source became about 1,030, and 10 dependencies became 4. The JavaScript left is the theme switch and the project filter.

## Dec 2026: from project write-ups to a blog

After the rollback this site held a write-up for each project. David's call on Dec 22, 2026: the Workshop is where he blogs, not another place to talk about the same projects. The write-ups, project cards, categories and statuses were removed. Projects live only at https://abbydavid.com/projects/, and old `/projects/...` links redirect there. The last version with write-ups is commit `de5d0cf`.

How the site works now is in the [README](../README.md).
