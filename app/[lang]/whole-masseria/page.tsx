import { notFound } from "next/navigation"
import Link from "next/link"
import { SiteNav } from "@/components/site-nav"
import { NewsletterBlock } from "@/components/newsletter-block"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { HOME, chrome, isLocale, type Locale } from "@/lib/i18n"
import { wholeMasseria, type TextPart } from "@/lib/content/whole-masseria"
import { foundUs } from "@/lib/content/found-us"
import { RetreatForm } from "@/components/retreat-form"
import { retreatForm } from "@/lib/content/retreat-form"
import type { Metadata } from "next"
import { SITE_URL, pageMetadata } from "@/lib/seo"
import { Scopri } from "@/components/scopri"
import { retreats } from "@/lib/content/retreats"
import { OG_IMAGES } from "@/lib/og-images"

// The page for a family or a group of friends who want the whole masseria. One address in every language.
// /{lang}/exclusive and the old biomasseria-lama-di-luna addresses end here.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "whole-masseria")
}

// Plain descriptions of the photos, in the words people search with, in every language.
const ALT: Record<string, Record<Locale, string>> = {
  hero: {
    en: "The whole masseria in Puglia from above, with its courtyard among the olive groves",
    it: "L'intera masseria in Puglia vista dall'alto, con la corte tra gli uliveti",
    fr: "Toute la masseria dans les Pouilles vue du ciel, avec sa cour au milieu des oliveraies",
    de: "Die ganze Masseria in Apulien von oben, mit dem Innenhof zwischen den Olivenhainen",
  },
  children: {
    en: "Two children stroking a horse at sunset near the masseria in Puglia",
    it: "Due bambini accarezzano un cavallo al tramonto vicino alla masseria in Puglia",
    fr: "Deux enfants caressent un cheval au coucher du soleil près de la masseria, dans les Pouilles",
    de: "Zwei Kinder streicheln bei Sonnenuntergang ein Pferd nahe der Masseria in Apulien",
  },
  lawn: {
    en: "Guests sitting together on the lawn of the masseria",
    it: "Ospiti seduti insieme sul prato della masseria",
    fr: "Des hôtes assis ensemble sur la pelouse de la masseria",
    de: "Gäste sitzen gemeinsam auf dem Rasen der Masseria",
  },
  pizza: {
    en: "The pizza maker tossing dough in front of the wood-fired oven",
    it: "Il pizzaiolo lancia l'impasto davanti al forno a legna",
    fr: "Le pizzaïolo lance la pâte devant le four à bois",
    de: "Der Pizzabäcker wirft den Teig vor dem Holzofen in die Luft",
  },
}

// Keeps a colon (French writes a space before it) and "m²" on the same line as the word or number before them.
const joined = (s: string) => s.replace(/ (?=:|m²)/g, "\u00a0")

function Parts({ parts, lang }: { parts: TextPart[]; lang: Locale }) {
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

export default async function WholeMasseriaPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const c = wholeMasseria[lang]
  const t = chrome[lang]
  const meta = pageMetadata(lang, "whole-masseria")
  const description = typeof meta.description === "string" ? meta.description : ""
  const og = OG_IMAGES["whole-masseria"]

  const schema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Lama di Luna Biomasseria",
    url: `${SITE_URL}/${lang}/whole-masseria`,
    description,
    ...(og ? { image: `${SITE_URL}${og}` } : {}),
    numberOfRooms: 11,
    maximumAttendeeCapacity: 27,
    telephone: "+39 0883569505",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Contrada Lama di Luna, SN, Frazione Montegrosso",
      addressLocality: "Andria",
      postalCode: "76123",
      addressRegion: "BT",
      addressCountry: "IT",
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteNav locale={lang} variant="overlay" />
      <BackLink href={`/${lang}`} label={HOME[lang]} tone="light" />

      <section className="hero hero--whole" role="img" aria-label={ALT.hero[lang]}>
        <div className="hero-scroll">{t.scroll}</div>
      </section>

      <section className="statement statement--farm">
        <div className="statement-inner">
          <h1>{c.title}</h1>
          <div className="statement-body">
            <p>{joined(c.intro)}</p>
          </div>
        </div>
      </section>

      <section className="story-split farm-split">
        <div
          className="story-split-img"
          role="img"
          aria-label={ALT.children[lang]}
          style={{ backgroundImage: "url('/whatsapp/20261016_172701_1655107209547771.jpg')", backgroundPosition: "55% center" }}
        />
        <div
          className="story-split-img"
          role="img"
          aria-label={ALT.lawn[lang]}
          style={{ backgroundImage: "url('/whatsapp/20261016_172717_1032419336533992.jpg')", backgroundPosition: "45% center" }}
        />
      </section>

      <div className="section-label exclusive-label">
        <h2>{c.whoTitle}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>{c.whoText}</p>
          </div>
        </div>
      </section>

      <div className="section-label exclusive-label">
        <h2>{c.sleepTitle}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>{c.sleepText}</p>
            <ul className="whole-rooms">
              {c.rooms.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${lang}/rooms/${r.slug}`} className="title-link whole-link">
                    {r.name}
                  </Link>
                  . {r.sleeps}, {joined(r.size)}. {r.fact}
                </li>
              ))}
            </ul>
            <p>{c.sleepNote}</p>
          </div>
        </div>
      </section>

      <section>
        <div
          className="full-photo whole-pizza"
          role="img"
          aria-label={ALT.pizza[lang]}
          style={{ backgroundImage: "url('/whatsapp/20261016_175033_1666387138399659.jpg')" }}
        />
      </section>

      <div className="section-label exclusive-label">
        <h2>{c.eatTitle}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={c.eatText} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <div className="section-label exclusive-label">
        <h2>{c.doTitle}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={c.doText} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <div className="section-label exclusive-label">
        <h2>{c.aroundTitle}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={c.aroundText} lang={lang} />
            </p>
            <div>
              <Scopri href={`/${lang}/retreats`}>{retreats[lang].linkFromWhole}</Scopri>
            </div>
          </div>
        </div>
      </section>

      <section className="wd-section wd-section--alt" id="enquire">
        <div className="wd-wrap wd-narrow">
          <h2 className="wd-center">{c.enquireTitle}</h2>
          <p className="wd-center">{c.enquireText}</p>
          <RetreatForm foundUs={foundUs[lang]} kind="whole-masseria" privacyHref={`/${lang}/privacy`} labels={retreatForm[lang]} />
        </div>
      </section>

      <NewsletterBlock lang={lang} />

      <SiteFooter locale={lang} />
    </>
  )
}
