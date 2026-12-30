import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { PERSON_JSON_LD, SITE } from "@/data/portfolio";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Mohammed Jabir — AI-Native Product & Automation Engineer (UAE & Global)",
    template: "%s | Mohammed Jabir",
  },
  description:
    "AI-Native Product & Automation Engineer building GCC-ready ERP (UAE PINT-AE), Rust/PostgreSQL 18 RLS systems, Cloudflare Edge SaaS, Applied AI/MCP workflows, and production Next.js & Android apps. Relocating to UAE (Mid-March 2027).",
  keywords: [
    "Mohammed Jabir",
    "AI Automation Engineer UAE",
    "AI-Native Product Engineer",
    "Full-Stack Engineer Dubai",
    "UAE PINT-AE ERP Developer",
    "Rust PostgreSQL RLS",
    "Cloudflare Workers Durable Objects",
    "n8n RAG Automation",
    "Tabby BNPL MCP Server",
    "Next.js TypeScript Python Kotlin",
  ],
  authors: [{ name: "Mohammed Jabir", url: SITE.url }],
  creator: "Mohammed Jabir",
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: "Mohammed Jabir",
    title: "Mohammed Jabir — AI-Native Product & Automation Engineer",
    description:
      "Shipping GCC-ready ERP (UAE PINT-AE), 612 req/s Rust/PWA field ops, Cloudflare SQLite Durable Objects, Applied AI/MCP & live Abu Dhabi client systems.",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@mohammedjabir__",
    title: "Mohammed Jabir — AI-Native Product & Automation Engineer",
    description:
      "GCC-ready ERP (UAE PINT-AE), Edge SaaS, Applied AI & full-stack systems. Relocating to UAE (Mid-March 2027).",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-obsidian-bg text-slate-200 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
