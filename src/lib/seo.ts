import type { Metadata } from "next";

import {
  defaultSeo,
  pageSeo,
  seoKeywords,
  siteConfig,
  type PageSeo,
} from "../../content";

type PageSeoKey = keyof typeof pageSeo;

export function buildMetadata(page: PageSeo, isHome = false): Metadata {
  const absoluteUrl = `${siteConfig.siteUrl}${page.path}`;
  const shareTitle = isHome ? page.title : `${page.title} | ${siteConfig.name}`;
  const image = `${siteConfig.siteUrl}${page.image}`;

  return {
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    keywords: seoKeywords,
    alternates: { canonical: page.path },
    openGraph: {
      title: shareTitle,
      description: page.description,
      url: absoluteUrl,
      siteName: defaultSeo.openGraph.siteName,
      locale: defaultSeo.openGraph.locale,
      type: "website",
      images: [{ url: image, alt: page.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: page.description,
      images: [image],
    },
  };
}

export function createPageMetadata(page: PageSeoKey): Metadata {
  return buildMetadata(pageSeo[page], page === "home");
}
