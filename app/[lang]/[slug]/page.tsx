import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { PageSchema } from "@/lib/schema"
import { Photo } from "@/components/photo"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { BookLink } from "@/components/book-link"
import { HOME, chrome, locales, menu, isLocale, type Locale } from "@/lib/i18n"
import { stay } from "@/lib/content/stay"
import { bookingUrl } from "@/lib/booking"
import { pageMetadata } from "@/lib/seo"
import { checkTrafficPages, parseParagraph, trafficPage, trafficSlugs, type TrafficPart } from "@/lib/traffic-pages"

// The pages of the growth engine (lib/traffic-pages.json). Same layout as the stay page. Only the listed addresses exist.
export const dynamicParams = false

export function generateStaticParams() {
  checkTrafficPages()
  return trafficSlugs().flatMap((slug) => locales.map((lang) => ({ lang, slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  if (!isLocale(lang) || !trafficPage(slug)) return {}
  return pageMetadata(lang, slug)
}

// Keeps a colon (French writes a space before it) and "m²" on the same line as the word or number before them.
const joined = (s: string) => s.replace(/ (?=[:;?!]|m²)/g, " ")

function Parts({ parts, lang }: { parts: TrafficPart[]; lang: Locale }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{joined(p)}</span>
        ) : (
          <Link key={i} href={`/${lang}/${p.path}`} className="title-link whole-link">
            {p.text}
          </Link>
        ),
      )}
    </>
  )
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label exclusive-label">
      <h2>{children}</h2>
    </div>
  )
}

function Text({ paras, lang }: { paras: string[]; lang: Locale }) {
  return (
    <section className="exclusive-text">
      <div className="statement-inner">
        <div className="statement-body">
          {paras.map((p, i) => (
            <p key={i}>
              <Parts parts={parseParagraph(p)} lang={lang} />
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function TrafficPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  if (!isLocale(lang)) notFound()
  const page = trafficPage(slug)
  if (!page) notFound()
  const t = page.text[lang]
  const c = chrome[lang]
  const contactLabel = menu[lang].find((m) => m.slug === "contact")?.label ?? ""
  const [heroAlt, altA, altB] = t.alt

  return (
    <>
      <PageSchema lang={lang} path={slug} />
      <SiteNav locale={lang} variant="overlay" />
      <BackLink href={`/${lang}`} label={HOME[lang]} tone="light" />

      <section className="hero hero--traffic">
        <Photo className="hero-img hero-img--traffic" priority src={page.hero} alt={heroAlt} position={page.hero_position} />
        <div className="hero-scroll">{c.scroll}</div>
      </section>

      <section className="statement statement--farm">
        <div className="statement-inner">
          <h1>{t.h1}</h1>
          <div className="statement-body">
            <p>{joined(t.intro)}</p>
          </div>
        </div>
      </section>

      <section className="story-split">
        <div className="story-split-img photo-wrap">
          <Photo src={page.pictures[0]} alt={altA} />
        </div>
        <div className="story-split-img photo-wrap">
          <Photo src={page.pictures[1]} alt={altB} />
        </div>
      </section>

      {t.sections.map((s, i) => (
        <div key={i}>
          <Heading>{s.heading}</Heading>
          <Text paras={s.paragraphs} lang={lang} />
        </div>
      ))}

      <section className="booking-callout">
        <div className="booking-callout-inner">
          <h2>{t.cta_title}</h2>
          <p>{t.cta_text}</p>
          {page.cta === "book" ? (
            <BookLink href={bookingUrl(lang)} className="btn-primary btn-primary--pill">
              {stay[lang].bookCta}
            </BookLink>
          ) : (
            <Link href={`/${lang}/contact`} className="btn-primary btn-primary--pill">
              {contactLabel}
            </Link>
          )}
        </div>
      </section>

      <SiteFooter locale={lang} />
    </>
  )
}
