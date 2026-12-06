import { SmoothScroll } from "@/components/SmoothScroll";

// The public site. Kept separate so the Keystatic editor at /keystatic
// doesn't get smooth scrolling or the progress bar.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SmoothScroll>{children}</SmoothScroll>;
}
