import { Cv, Footer } from "@/components/Closing";
import { Hero } from "@/components/Hero";
import { Hire } from "@/components/Hire";
import { Ticker } from "@/components/Ticker";
import { Work } from "@/components/Work";
import { Writing } from "@/components/Writing";
import { getArticles } from "@/lib/articles";

export default async function Home() {
  const latest = (await getArticles()).slice(0, 3);
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Ticker />
      <Work />
      <Writing articles={latest} />
      <Hire />
      <Cv />
      <Footer />
    </main>
  );
}
