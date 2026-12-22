import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** One file per post: src/content/posts/<slug>.md(x) → /posts/<slug>/. Files starting with "_" are ignored. */
const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(), // shown under the title in the list, in RSS and in link previews
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false), // visible with `npm run dev`, never published
  }),
});

export const collections = { posts };
