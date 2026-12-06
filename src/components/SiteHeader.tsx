import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-8 py-7 text-[15px]">
      <Link href="/" className="font-display text-xl font-extrabold no-underline">
        sallah<span className="text-signal">.</span>tech
      </Link>
      <nav className="flex flex-wrap gap-7">
        <Link href="/#work" className="no-underline hover:text-signal">Work</Link>
        <Link href="/articles" className="no-underline hover:text-signal">Writing</Link>
        <Link href="/#hire" className="no-underline hover:text-signal">Hire me</Link>
        <Link href="/#cv" className="no-underline hover:text-signal">CV</Link>
        <a href={SITE.github} className="no-underline hover:text-signal">GitHub</a>
      </nav>
    </header>
  );
}
