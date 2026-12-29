import type { MetadataRoute } from "next"
import { locales } from "@/lib/i18n"
import { SITE_URL } from "@/lib/seo"
import { rooms } from "@/lib/content/rooms"
import { experiences } from "@/lib/content/experiences"
import { shop } from "@/lib/content/shop"
import { SHOP_ONLINE } from "@/lib/shop/online"
import lastmod from "@/lib/lastmod.json"
import { trafficSlugs } from "@/lib/traffic-pages"

const sections = ["", "rooms", "restaurant", "farm", "story", "experiences", "weddings", "retreats", "whole-masseria", "stay", "castel-del-monte", "getting-here", "contact", "booking", "privacy"]

// Every page in every language, each with its hreflang alternates.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...sections,
    ...rooms.en.list.map((r) => `rooms/${r.slug}`),
    ...[...experiences.en.onEstate, ...experiences.en.inRegion].map((c) => c.slug).filter((s) => s !== "#").map((s) => `experiences/${s}`),
    ...trafficSlugs(),
    ...(SHOP_ONLINE ? ["shop", ...shop.en.products.map((p) => `shop/${p.id}`)] : []),
  ]
  const url = (lang: string, path: string) => `${SITE_URL}/${lang}${path ? `/${path}` : ""}`
  // Real date of the last content change, from git (scripts/update-lastmod.mjs). No date known = no lastmod.
  const dates = lastmod as Record<string, string>
  const dateOf = (path: string) => dates[path] ?? dates[`${path.split("/")[0]}/*`]
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: url(lang, path),
      ...(dateOf(path) ? { lastModified: dateOf(path) } : {}),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, url(l, path)])) },
    })),
  )
}
