import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

/** Newest first. Drafts only show in local development. */
export async function getPosts() {
  const posts = await getCollection("posts", (p) => !(import.meta.env.PROD && p.data.draft));
  return posts.sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
}

export const fullDate = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
export const iso = (d: Date) => d.toISOString().slice(0, 10);
