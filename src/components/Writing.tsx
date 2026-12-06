import Link from "next/link";
import { formatDate, type ArticleMeta } from "@/lib/articles";
import { Reveal, WordReveal } from "./Reveal";

/** Latest articles on the homepage. Hidden until there is at least one. */
export function Writing({ articles }: { articles: ArticleMeta[] }) {
  if (articles.length === 0) return null;
  return (
    <section id="writing" className="mx-auto max-w-[1320px] px-8 pt-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(44px,6vw,88px)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          <WordReveal text="Notes from" className="block" />
          <WordReveal text="the work." className="block text-dim" />
        </h2>
        <Reveal delay={0.2}>
          <Link href="/articles" className="font-medium underline hover:text-signal">
            All articles ↗
          </Link>
        </Reveal>
      </div>

      <ul className="mt-16">
        {articles.map((a, i) => (
          <li key={a.slug} className="list-none">
            <Reveal delay={i * 0.08} y={28}>
              <Link
                href={`/articles/${a.slug}`}
                className="group grid gap-x-10 gap-y-2 border-t border-line py-8 no-underline transition-colors last:border-b hover:border-signal md:grid-cols-[160px_1fr_auto]"
              >
                <span className="font-mono text-[13px] text-muted">{formatDate(a.date)}</span>
                <span>
                  <span className="block font-display text-[clamp(24px,2.6vw,34px)] font-medium leading-tight tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2">
                    {a.title}
                  </span>
                  {a.summary && <span className="mt-2 block max-w-[680px] text-[#c9c6ba]">{a.summary}</span>}
                </span>
                <span className="font-mono text-[13px] text-dim transition-colors group-hover:text-signal">
                  {a.minutes} min read →
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
