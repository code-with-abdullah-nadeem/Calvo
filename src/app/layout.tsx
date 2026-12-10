import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Assistant } from "@/components/Assistant";
import { ScrollReset } from "@/components/ScrollReset";
import { SITE } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

const description =
  "An AI receptionist that answers, qualifies and routes every call 24/7, trained on how your business runs. One CPA firm cut missed calls from 32% to 5%.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "AI Receptionist & 24/7 Answering Service | Calvo",
    template: "%s",
  },
  description,
  applicationName: "Calvo",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Calvo",
    locale: "en_US",
    url: "/",
    title: "AI Receptionist & 24/7 Answering Service | Calvo",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Receptionist & 24/7 Answering Service | Calvo",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07090b",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: "Calvo",
      alternateName: "Digivixo",
      url: SITE.url,
      logo: `${SITE.url}/icon.svg`,
      telephone: "+1-480-480-6524",
      contactPoint: [
        { "@type": "ContactPoint", telephone: "+1-480-480-6524", contactType: "sales", availableLanguage: "en" },
      ],
    },
    {
      "@type": "Service",
      name: "AI Receptionist",
      serviceType: "AI receptionist and 24/7 answering service",
      provider: { "@id": `${SITE.url}/#org` },
      areaServed: "US",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${interTight.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to main content
        </a>
        <ScrollReset />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Assistant />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
