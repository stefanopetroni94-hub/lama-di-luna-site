import { notFound } from "next/navigation"
import Link from "next/link"
import { PageSchema } from "@/lib/schema"
import { Photo } from "@/components/photo"
import { SiteNav } from "@/components/site-nav"
import { NewsletterBlock } from "@/components/newsletter-block"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { HOME, chrome, isLocale, type Locale } from "@/lib/i18n"
import { contact } from "@/lib/content/contact"
import { gettingHere, type TextPart } from "@/lib/content/getting-here"
import { altFor } from "@/lib/photo-alt"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { TrafficLinks } from "@/components/traffic-links"

// How guests reach the masseria, and where the ones who do not fit in the eleven rooms sleep. One address in every language.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "getting-here")
}

// Alt texts in every language are in lib/photo-alt.ts.
const HERO = "/whatsapp/20261127_144026_951361567912638.jpg"
const ABOVE = "/hero-masseria-centered.jpg"
const COLONI = "/rooms/coloni-1.jpg"
const MURGIA = "/rooms/murgia-1.jpg"

// Keeps : ; ? ! (French writes a space before them) on the same line as the word before them.
const joined = (s: string) => s.replace(/ (?=[:;?!])/g, "\u00a0")

function Parts({ parts, lang }: { parts: TextPart[]; lang: Locale }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{joined(p)}</span>
        ) : (
          <Link key={i} href={`/${lang}/${p.path}`} className="title-link cdm-link">
            {p.text}
          </Link>
        ),
      )}
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <div className="section-label exclusive-label">
        <h2 className="cdm-h2">{title}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">{children}</div>
        </div>
      </section>
    </>
  )
}

export default async function GettingHerePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const c = gettingHere[lang]
  const t = chrome[lang]

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: c.questions.map((x) => ({
          "@type": "Question",
          name: x.q,
          acceptedAnswer: { "@type": "Answer", text: x.a },
        })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageSchema lang={lang} path="getting-here" />
      <SiteNav locale={lang} variant="overlay" />
      <BackLink href={`/${lang}`} label={HOME[lang]} tone="light" />

      <section className="hero hero--whole">
        <Photo className="hero-img hero-img--whole" priority src={HERO} alt={altFor(HERO, lang)} />
        <div className="hero-scroll">{t.scroll}</div>
      </section>

      <section className="statement statement--farm">
        <div className="statement-inner">
          <h1>{c.title}</h1>
          <div className="statement-body">
            <p>{c.intro}</p>
          </div>
        </div>
      </section>

      <Section title={c.planeTitle}>
        <p>{joined(c.planeText)}</p>
      </Section>

      <Section title={c.trainTitle}>
        <p>{joined(c.trainText)}</p>
      </Section>

      <Section title={c.carTitle}>
        <p>{joined(c.carText)}</p>
      </Section>

      <Section title={c.directionsTitle}>
        <p>{joined(contact[lang].directions)}</p>
      </Section>

      <Section title={c.transferTitle}>
        <p>{joined(c.transferText)}</p>
      </Section>

      <section>
        <div className="full-photo photo-wrap">
          <Photo src={ABOVE} alt={altFor(ABOVE, lang)} wide={100} />
        </div>
      </section>

      <Section title={c.sleepTitle}>
        <p>
          <Parts parts={c.sleepText} lang={lang} />
        </p>
        <ul className="whole-rooms">
          {c.towns.map((town) => (
            <li key={town}>{town}</li>
          ))}
        </ul>
        <p>
          <Parts parts={c.sleepNote} lang={lang} />
        </p>
      </Section>

      <section className="story-split">
        <div className="story-split-img photo-wrap">
          <Photo src={COLONI} alt={altFor(COLONI, lang)} position="center 55%" />
        </div>
        <div className="story-split-img photo-wrap">
          <Photo src={MURGIA} alt={altFor(MURGIA, lang)} position="35% center" />
        </div>
      </section>

      <Section title={c.questionsTitle}>
        {c.questions.map((x) => (
          <div className="cdm-qa" key={x.q}>
            <h3 className="cdm-q">{joined(x.q)}</h3>
            <p>{joined(x.a)}</p>
          </div>
        ))}
      </Section>

      <section className="booking-callout">
        <div className="booking-callout-inner">
          <h2>{joined(c.closeTitle)}</h2>
          <p>{c.closeText}</p>
          <Link href={`/${lang}/contact`} className="btn-primary btn-primary--pill">
            {c.closeCta}
          </Link>
          <p className="stay-contact">
            <Parts parts={c.closeMore} lang={lang} />
          </p>
        </div>
      </section>

      <TrafficLinks from="getting-here" lang={lang} />

      <NewsletterBlock lang={lang} />

      <SiteFooter locale={lang} />
    </>
  )
}
