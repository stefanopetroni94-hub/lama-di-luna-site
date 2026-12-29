import { locales, type Locale } from "@/lib/i18n"
import { rooms } from "@/lib/content/rooms"
import { experiences } from "@/lib/content/experiences"
import data from "@/lib/traffic-pages.json"

// The pages of the growth engine. One entry in lib/traffic-pages.json is one page in four languages,
// shown by app/[lang]/[slug]/page.tsx. The engine writes the JSON, never code. No HTML is ever read from the file.
export type TrafficSection = { heading: string; paragraphs: string[] }
export type TrafficText = {
  title: string
  description: string
  h1: string
  intro: string
  sections: TrafficSection[]
  alt: string[] // the hero, then the two pictures
  cta_title: string
  cta_text: string
  link_text: string // the words other pages use to link here
}
export type TrafficPage = {
  segment: string
  live_at?: string
  hero: string
  hero_position?: string
  og?: string // a 1200 x 630 share picture already in /public/og, set by code
  pictures: string[]
  link_from: string[]
  cta: "book" | "ask"
  text: Record<Locale, TrafficText>
}
// A part of a paragraph: plain text, or text with a link. `path` has no language and no leading slash.
export type TrafficPart = string | { text: string; path: string }

const pages = data as unknown as Record<string, TrafficPage>

export function trafficSlugs(): string[] {
  return Object.keys(pages)
}

export function trafficPage(slug: string): TrafficPage | undefined {
  return Object.prototype.hasOwnProperty.call(pages, slug) ? pages[slug] : undefined
}

export function trafficText(slug: string, lang: Locale): TrafficText | undefined {
  return trafficPage(slug)?.text[lang]
}

// The only addresses a link inside a paragraph may point at. Anything else stops the build.
const STATIC_TARGETS = ["rooms", "restaurant", "farm", "story", "experiences", "weddings", "retreats", "whole-masseria", "stay", "castel-del-monte", "getting-here", "contact", "booking"]

export function linkTargets(): string[] {
  return [
    ...STATIC_TARGETS,
    ...rooms.en.list.map((r) => `rooms/${r.slug}`),
    ...[...experiences.en.onEstate, ...experiences.en.inRegion].map((c) => c.slug).filter((s) => s !== "#").map((s) => `experiences/${s}`),
    ...trafficSlugs(),
  ]
}

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

// "Text with [words](stay) in it" becomes parts. A target that is not in the fixed list is a build error.
export function parseParagraph(text: string): TrafficPart[] {
  const targets = linkTargets()
  const out: TrafficPart[] = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    if (!targets.includes(m[2])) throw new Error(`traffic page links to "${m[2]}", which is not a page of the site`)
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push({ text: m[1], path: m[2] })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

// Pages of the engine that link from `path` (a page like "stay"), with the words each uses.
export function linksFrom(path: string, lang: Locale): { path: string; text: string }[] {
  return trafficSlugs()
    .filter((slug) => pages[slug].link_from.includes(path))
    .map((slug) => ({ path: slug, text: pages[slug].text[lang].link_text }))
    .filter((l) => l.text)
}

export function checkTrafficPages() {
  for (const slug of trafficSlugs()) {
    for (const l of locales) {
      const t = pages[slug].text[l]
      if (!t) throw new Error(`traffic page ${slug} has no ${l} text`)
      for (const s of t.sections) for (const p of s.paragraphs) parseParagraph(p)
    }
  }
}
