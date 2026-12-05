import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@/styles/globals.css";
import { site } from "@/data/site";
import { jsonLd, siteGraph } from "@/lib/schema";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import SmoothScroll from "@/components/providers/SmoothScroll";
import SoundProvider from "@/components/providers/SoundProvider";
import MotionProvider from "@/components/providers/MotionProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | AI, Automation & Software Development`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["AI development", "AI solutions", "intelligent automation", "n8n automation", "software development", "web development", "business process automation", "digital transformation", "IT solutions"],
  openGraph: {
    title: `${site.name} | AI, Automation & Software Development`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#071433", width: "device-width", initialScale: 1 };

/** Organization + WebSite (official name, alternate names, primary domain). */
const siteJsonLd = siteGraph();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded focus:bg-red focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <MotionProvider><Preloader /></MotionProvider>
        <SoundProvider />
        <SmoothScroll />
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteJsonLd)} />
      </body>
    </html>
  );
}
