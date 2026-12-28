import type { Metadata } from "next"
import { locales, menu, type Locale } from "@/lib/i18n"
import { pages } from "@/lib/seo-pages"
import { OG_IMAGES } from "@/lib/og-images"

// The live domain. Same host the old Amenitiz site used, so Google keeps its history.
export const SITE_URL = "https://www.lamadiluna.com"

const BRAND = "Lama di Luna Biomasseria"
// The short name that closes the title of a page that has no written title of its own.
const TITLE_BRAND = "Lama di Luna"

// Canonical, hreflang and title for one page. `path` is the part after /[lang], no leading slash.
const HOME_DESCRIPTION = (lang: Locale) => pages[""]?.[lang]?.description ?? ""

// A page without a written title gets "<menu label or name> | Lama di Luna" and, without a description, the home one.
// Titles and descriptions live in lib/seo-pages.ts, share pictures in lib/og-images.ts (written by scripts/make-images.mjs).
export function pageMetadata(lang: Locale, path: string, name?: string): Metadata {
  const known = pages[path]?.[lang]
  const image = OG_IMAGES[path] ? `${SITE_URL}${OG_IMAGES[path]}` : undefined
  const label = name ?? menu[lang].find((m) => m.slug === path)?.label
  const title = known?.title ?? (label ? `${label} | ${TITLE_BRAND}` : BRAND)
  const description = known?.description ?? HOME_DESCRIPTION(lang)
  const url = (l: string) => `${SITE_URL}/${l}${path ? `/${path}` : ""}`
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url(lang),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, url(l)])),
        "x-default": url("en"),
      },
    },
    openGraph: {
      title,
      description,
      url: url(lang),
      siteName: BRAND,
      locale: lang,
      type: "website",
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    ...(image ? { twitter: { card: "summary_large_image" as const, title, description, images: [image] } } : {}),
  }
}

// schema.org Hotel, on the home page. Facts from the old site's contact page.
export function hotelSchema(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: BRAND,
    url: `${SITE_URL}/${lang}`,
    description: HOME_DESCRIPTION(lang),
    email: "info@lamadiluna.com",
    telephone: "+39 0883569505",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Contrada Lama di Luna, SN, Frazione Montegrosso",
      addressLocality: "Andria",
      postalCode: "76123",
      addressRegion: "BT",
      addressCountry: "IT",
    },
    sameAs: ["https://www.instagram.com/lamadiluna/", "https://www.facebook.com/LamaDiLunaBiomasseria/"],
  }
}
