import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Closing";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { formatDate, getArticle, getArticles } from "@/lib/articles";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  return {
    title: `${article.title} · Baboucarr Sallah`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.date,
      url: `https://${SITE.domain}/articles/${article.slug}`,
      authors: ["Baboucarr Sallah"],
      // Setting openGraph here replaces the site-wide one, so repeat the image.
      images: ["/opengraph-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: ["/opengraph-image.png"],
    },
    authors: [{ name: "Baboucarr Sallah", url: `https://${SITE.domain}` }],
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <ReadingProgress />
      <SiteHeader />
      <main className="mx-auto max-w-[760px] px-8 pb-24 pt-16">
        <Reveal>
          <Link href="/articles" className="font-mono text-[13px] text-muted no-underline hover:text-signal">
            ← All writing
          </Link>
          <h1 className="mt-8 font-display text-[clamp(40px,6vw,72px)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            {article.title}
          </h1>
          <p className="mt-6 flex flex-wrap gap-x-4 font-mono text-[13px] text-muted">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span>{article.minutes} min read</span>
            {article.tags.map((t) => (
              <span key={t} className="text-dim">#{t}</span>
            ))}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <article
            className="prose prose-invert prose-lg mt-14 max-w-none prose-headings:font-display prose-headings:tracking-[-0.02em] prose-a:decoration-signal prose-a:underline-offset-4 hover:prose-a:text-signal prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-xl prose-pre:border prose-pre:border-line prose-pre:bg-[#050504] prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />
        </Reveal>

        <div className="mt-20 rounded-2xl border border-line bg-panel p-8">
          <p className="font-display text-2xl font-medium tracking-[-0.02em]">
            Want something like this built for your product?
          </p>
          <div className="mt-5 flex flex-wrap gap-6 font-medium">
            <Link href="/#hire" className="underline hover:text-signal">Work with me ↗</Link>
            <a href="/rss.xml" className="underline hover:text-signal">Follow via RSS ↗</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
