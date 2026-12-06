import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

/**
 * Articles are Markdown files in /content/articles.
 * The file name is the URL: content/articles/linter-that-never-ran.md -> /articles/linter-that-never-ran
 *
 * Front matter:
 *   title: "..."        (required)
 *   date: 2026-12-10    (required, YYYY-MM-DD)
 *   summary: "..."      (one or two sentences, shown in lists and link previews)
 *   tags: [react, ai]   (optional)
 *   draft: true         (optional, hidden in production)
 */

const DIR = path.join(process.cwd(), "content", "articles");

export type ArticleMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  minutes: number;
};

export type Article = ArticleMeta & { html: string };

const showDrafts = process.env.NODE_ENV !== "production";

function toMeta(slug: string, data: Record<string, unknown>, body: string): ArticleMeta {
  const words = body.trim().split(/\s+/).length;
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "");
  return {
    slug,
    title: String(data.title ?? slug),
    date,
    summary: String(data.summary ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: Boolean(data.draft),
    minutes: Math.max(1, Math.round(words / 230)),
  };
}

async function readFile(slug: string) {
  const raw = await fs.readFile(path.join(DIR, `${slug}.md`), "utf8");
  return matter(raw);
}

export async function getArticles(): Promise<ArticleMeta[]> {
  let files: string[] = [];
  try {
    files = await fs.readdir(DIR);
  } catch {
    return [];
  }
  const metas = await Promise.all(
    files
      .filter((f) => f.endsWith(".md"))
      .map(async (f) => {
        const slug = f.replace(/\.md$/, "");
        const { data, content } = await readFile(slug);
        return toMeta(slug, data, content);
      }),
  );
  return metas
    .filter((a) => showDrafts || !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getArticle(slug: string): Promise<Article | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const { data, content } = await readFile(slug);
    const meta = toMeta(slug, data, content);
    if (meta.draft && !showDrafts) return null;
    const file = await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypePrettyCode, { theme: "github-dark-dimmed", keepBackground: false })
      .use(rehypeStringify)
      .process(content);
    return { ...meta, html: String(file) };
  } catch {
    return null;
  }
}

export function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
