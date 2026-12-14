import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import NavBar from "./components/navbar";
import Footer from "./components/footer";
import {
  clinicsJsonLd,
  defaultSeo,
  organizationJsonLd,
  seoKeywords,
  siteConfig,
  websiteJsonLd,
} from "../../content";
import { JsonLd } from "@/components/seo/json-ld";
import { ClinicProvider } from "@/components/clinic/clinic-context";
import { FloatingWhatsApp } from "@/components/clinic/floating-whatsapp";
import { RevealLayer } from "@/components/motion/reveal-layer";

config.autoAddCss = false;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: defaultSeo.title,
    template: defaultSeo.titleTemplate,
  },
  description: defaultSeo.description,
  keywords: seoKeywords,
  applicationName: siteConfig.name,
  category: "healthcare",
  icons: {
    icon: [
      { url: siteConfig.favicon, type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: siteConfig.appleTouchIcon,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultSeo.title,
    description: defaultSeo.description,
    url: defaultSeo.openGraph.url,
    siteName: defaultSeo.openGraph.siteName,
    locale: defaultSeo.openGraph.locale,
    type: "website",
    images: [{ url: defaultSeo.openGraph.image }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[organizationJsonLd, ...clinicsJsonLd, websiteJsonLd]} />
        <ClinicProvider>
          <RevealLayer />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
          >
            Skip to content
          </a>
          <NavBar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </ClinicProvider>
      </body>
    </html>
  );
}
