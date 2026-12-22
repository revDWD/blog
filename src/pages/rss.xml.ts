import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts } from "../lib/content";

export async function GET(context: APIContext) {
  return rss({
    title: "Abby + David Workshop",
    description: "David's blog.",
    site: context.site!,
    items: (await getPosts()).map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      link: `/posts/${p.id}/`,
      pubDate: p.data.date,
    })),
    customData: "<language>en-us</language>",
  });
}
