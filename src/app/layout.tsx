import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "800"],
  variable: "--font-bricolage",
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sallahtech.dev"),
  title: "Baboucarr Sallah: software that reads, writes and stays up",
  description:
    "Product engineer building AI features, fast React apps and reliable products. Seven of them are live; try them on the page.",
  openGraph: {
    title: "Baboucarr Sallah",
    description: "Software that reads, writes and stays up.",
    url: "https://sallahtech.dev",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="bg-ink font-sans text-paper">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
