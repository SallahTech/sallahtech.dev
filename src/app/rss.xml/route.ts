import { getArticles } from "@/lib/articles";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const base = `https://${SITE.domain}`;
  const articles = await getArticles();
  const items = articles
    .map(
      (a) => `
    <item>
      <title>${esc(a.title)}</title>
      <link>${base}/articles/${a.slug}</link>
      <guid>${base}/articles/${a.slug}</guid>
      <pubDate>${new Date(`${a.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(a.summary)}</description>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Baboucarr Sallah · Writing</title>
    <link>${base}/articles</link>
    <description>Notes on frontend performance, AI features and shipping small products.</description>
    <language>en</language>${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
