import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Closing";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { formatDate, getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Writing · Baboucarr Sallah",
  description: "Notes on frontend performance, AI features and shipping small products.",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export default async function ArticlesPage() {
  const articles = await getArticles();
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1000px] px-8 pb-32 pt-16">
        <Reveal>
          <h1 className="font-display text-[clamp(52px,8vw,112px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            Writing
          </h1>
          <p className="mt-6 max-w-[560px] text-lg text-[#c9c6ba]">
            Notes from the work: frontend performance, AI features that hold up, and shipping
            small products. New posts most weeks.{" "}
            <a href="/rss.xml" className="underline hover:text-signal">RSS</a>
          </p>
        </Reveal>

        {articles.length === 0 ? (
          <p className="mt-20 font-mono text-sm text-dim">First post coming soon.</p>
        ) : (
          <ul className="mt-20">
            {articles.map((a, i) => (
              <li key={a.slug} className="list-none">
                <Reveal delay={Math.min(i, 6) * 0.06} y={24}>
                  <Link
                    href={`/articles/${a.slug}`}
                    className="group block border-t border-line py-8 no-underline transition-colors hover:border-signal"
                  >
                    <span className="flex flex-wrap gap-x-4 font-mono text-[13px] text-muted">
                      <span>{formatDate(a.date)}</span>
                      <span>{a.minutes} min read</span>
                      {a.draft && <span className="text-signal">draft</span>}
                    </span>
                    <span className="mt-3 block font-display text-[clamp(26px,3vw,38px)] font-medium leading-tight tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2">
                      {a.title}
                    </span>
                    {a.summary && <span className="mt-2 block text-[#c9c6ba]">{a.summary}</span>}
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
