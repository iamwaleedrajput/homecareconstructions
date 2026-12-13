import type { Metadata } from "next";
import type { SeoContent } from "./site";

export const siteOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://homecareconstructions.com",
);

export const publicPaths = [
  "/",
  "/about",
  "/gallery",
  "/pricing",
  "/calculate-your-quote",
  "/contact-us",
] as const;

export const socialPreviewSize = { width: 1200, height: 630 };

export function pageMetadata(
  path: (typeof publicPaths)[number],
  seo: SeoContent,
  siteName: string,
): Metadata {
  const url = new URL(path, siteOrigin);
  const title = seo.ogTitle || seo.metaTitle;
  const description = seo.ogDescription || seo.metaDescription;
  const image = {
    url: new URL("/social-preview.png", siteOrigin),
    alt: `${siteName} — Construction, interiors and modular kitchens`,
    ...socialPreviewSize,
  };

  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName,
      url,
      title,
      description,
      images: [{ ...image, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
