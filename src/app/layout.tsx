import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Assistant } from "@/components/Assistant";
import { ScrollReset } from "@/components/ScrollReset";
import { MotionProvider } from "@/components/MotionProvider";
import { Analytics } from "@/components/Analytics";
import { SITE } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

const description =
  "An AI receptionist that answers, qualifies and routes every call 24/7, trained on how your business runs. One CPA firm cut missed calls from 32% to 5%.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Calvo: AI Receptionist & 24/7 Answering Service",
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
    title: "Calvo: AI Receptionist & 24/7 Answering Service",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Calvo: AI Receptionist & 24/7 Answering Service",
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
  "@type": "Organization",
  "@id": `${SITE.url}/#org`,
  name: "Calvo",
  alternateName: "Calvo AI Receptionist",
  description:
    "Calvo is an AI receptionist and 24/7 answering service, custom-trained on each business to answer, qualify and route inbound calls.",
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: ["AI receptionist", "AI answering service", "Call answering for CPA firms", "Restaurant phone answering", "Call routing and escalation"],
  sameAs: Object.values(SITE.profiles),
  contactPoint: [{ "@type": "ContactPoint", url: "https://wa.me/14254778523", email: SITE.email, contactType: "sales", availableLanguage: "English" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable}>
      <body className="min-h-screen overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to main content
        </a>
        <ScrollReset />
        <Analytics />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Assistant />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
