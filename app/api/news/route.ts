import { NEWS_SOURCES } from "@/content/news-sources";
import { parseFeed, type NewsItem } from "@/lib/rss";

export const revalidate = 3600; // mise à jour au plus une fois par heure

export async function GET() {
  const results = await Promise.allSettled(
    NEWS_SOURCES.map(async (s) => {
      const res = await fetch(s.url, {
        headers: { "User-Agent": "AZX-University-News/1.0" },
        signal: AbortSignal.timeout(8000),
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error(`${s.id}: ${res.status}`);
      return parseFeed(await res.text(), s.name, s.topic);
    }),
  );
  const items: NewsItem[] = [];
  const failed: string[] = [];
  results.forEach((r, i) => (r.status === "fulfilled" ? items.push(...r.value) : failed.push(NEWS_SOURCES[i].name)));
  items.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  return Response.json({ updatedAt: new Date().toISOString(), items: items.slice(0, 40), failed });
}
