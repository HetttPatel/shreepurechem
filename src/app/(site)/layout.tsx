import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { company } from "@/config/company";
import { siteUrl } from "@/config/site";

import "./globals.css";




const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shree Pure Chem — Analytical Lab & Chromatography Consumables",
    template: "%s | Shree Pure Chem",
  },
  description: company.description,
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_IN",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: company.name }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og.png"] },
};

export const viewport: Viewport = { themeColor: "#155da6" };

export default function SiteLayout({ children }: { children: ReactNode }) {

  return (
    <html lang="en-IN" className={`${body.variable} ${display.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow"
        >
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
