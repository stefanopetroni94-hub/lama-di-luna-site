import { notFound } from "next/navigation"
import { PageSchema, HomeSchema, hotelRoom } from "@/lib/schema"
import { SiteNav } from "@/components/site-nav"
import { NewsletterBlock } from "@/components/newsletter-block"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { HOME, isLocale } from "@/lib/i18n"
import { exclusive } from "@/lib/content/exclusive"
import { WaveLine } from "@/components/wave-line"
import { foundUs } from "@/lib/content/found-us"
import { RetreatForm } from "@/components/retreat-form"
import { retreatForm } from "@/lib/content/retreat-form"
import type { Metadata } from "next"
import { SITE_URL, pageMetadata } from "@/lib/seo"
import { Scopri } from "@/components/scopri"
import { wholeMasseria, type TextPart } from "@/lib/content/whole-masseria"
import { retreats } from "@/lib/content/retreats"
import Link from "next/link"
import type { Locale } from "@/lib/i18n"

// The page lives at /{lang}/retreats. (/{lang}/exclusive now sends visitors to /{lang}/whole-masseria.)
// Its share picture comes from pageMetadata, like every other page.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "retreats")
}

// Keeps a colon (French writes a space before it) on the same line as the word before it.
const joined = (s: string) => s.replace(/ (?=:)/g, "\u00a0")

function Parts({ parts, lang }: { parts: TextPart[]; lang: Locale }) {
  return (
    <>
      <PageSchema lang={lang} path="retreats" />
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

export default async function RetreatsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const c = exclusive[lang]
  const r = retreats[lang]
  const meta = pageMetadata(lang, "retreats")
  const description = typeof meta.description === "string" ? meta.description : ""

  const venueSchema = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: "Lama di Luna Biomasseria",
    url: `${SITE_URL}/${lang}/retreats`,
    description,
    maximumAttendeeCapacity: 27,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(venueSchema) }} />
      <SiteNav locale={lang} variant="overlay" />
      <BackLink href={`/${lang}`} label={HOME[lang]} tone="light" />

      <section className="exp-hero exp-hero--exclusive">
        <h1 className="sr-only">{c.title}</h1>
      </section>

      <section className="statement statement--exclusive">
        <div className="statement-grid statement-grid--stacked">
          <div>
            <h2>{c.statementTitle}</h2>
            <div className="statement-body">
              <p>{c.statementBody.join(" ")}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="section-label exclusive-label">
        <WaveLine side="left" />
        <span>{{ en: "Retreats", it: "Ritiri", fr: "Retraites", de: "Retreats" }[lang]}</span>
        <WaveLine side="right" />
      </div>

      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>{c.retreatsText}</p>
            <a href="#enquire" className="scopri">
              {c.bookingCta}
              <span className="diamond" />
            </a>
          </div>
        </div>
      </section>

      <div className="section-label exclusive-label">
        <h2>{r.practice.title}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={r.practice.text} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <section className="story-split">
        <div
          className="story-split-img"
          role="img"
          aria-label={r.alt.partner}
          style={{ backgroundImage: "url('/whatsapp/20261016_170231_948891278295936.jpg')", backgroundPosition: "center 45%" }}
        />
        <div className="story-split-img story-split-img--tilt" role="img" aria-label={r.alt.prayer}>
          <div
            className="story-split-tilt"
            style={{ backgroundImage: "url('/whatsapp/20261016_170301_1640209704278679.jpg')", backgroundPosition: "center 32%" }}
          />
        </div>
      </section>

      <section>
        <div
          className="full-photo"
          role="img"
          aria-label={r.alt.tree}
          style={{ backgroundImage: "url('/whatsapp/20261016_170402_1043492342046071.jpg')", backgroundPosition: "center 45%" }}
        />
      </section>

      <div className="section-label exclusive-label">
        <h2>{r.sleep.title}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={r.sleep.text} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <div className="section-label exclusive-label">
        <h2>{r.eat.title}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={r.eat.text} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <section>
        <div
          className="full-photo"
          role="img"
          aria-label={r.alt.salad}
          style={{ backgroundImage: "url('/whatsapp/20261016_171639_1125112026602459.jpg')", backgroundPosition: "center 55%" }}
        />
      </section>

      <div className="section-label exclusive-label">
        <h2>{r.between.title}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={r.between.text} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <section>
        <div
          className="full-photo"
          role="img"
          aria-label={r.alt.circle}
          style={{ backgroundImage: "url('/whatsapp/20261016_170251_1143278934896797.jpg')", backgroundPosition: "40% center" }}
        />
      </section>

      <div className="section-label exclusive-label">
        <h2>{r.getting.title}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={r.getting.text} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <div className="section-label exclusive-label">
        <h2>{r.before.title}</h2>
      </div>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={r.before.text} lang={lang} />
            </p>
          </div>
        </div>
      </section>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <a href="#enquire" className="scopri">
              {c.bookingCta}
              <span className="diamond" />
            </a>
          </div>
        </div>
      </section>

      <div className="section-label exclusive-label">
        <WaveLine side="left" />
        <span>{{ en: "Family Gatherings", it: "Riunioni di famiglia", fr: "Réunions de famille", de: "Familientreffen" }[lang]}</span>
        <WaveLine side="right" />
      </div>

      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>{c.gatheringsText}</p>
            <a href="#enquire" className="scopri">
              {c.bookingCta}
              <span className="diamond" />
            </a>
            <div>
              <Scopri href={`/${lang}/whole-masseria`}>{wholeMasseria[lang].linkFromRetreats}</Scopri>
            </div>
          </div>
        </div>
      </section>

      <section className="story-split exclusive-split">
        <div
          className="story-split-img"
          role="img"
          aria-label={{ en: "Two women drinking spritz and rosé at sunset", it: "Due donne bevono spritz e rosato al tramonto", fr: "Deux femmes buvant un spritz et du rosé au coucher du soleil", de: "Zwei Frauen trinken Spritz und Rosé bei Sonnenuntergang" }[lang]}
          style={{
            backgroundImage: "url('/whatsapp/20261016_172602_1427118046225898.jpg')",
            backgroundPosition: "45% center",
          }}
        />
        <div
          className="story-split-img"
          role="img"
          aria-label={{ en: "The red setter in front of the stone house", it: "Il setter rosso davanti alla casa di pietra", fr: "Le setter roux devant la maison en pierre", de: "Der rote Setter vor dem Steinhaus" }[lang]}
          style={{
            backgroundImage: "url('/whatsapp/20261016_173131_1811619126525486.jpg')",
            backgroundPosition: "45% center",
          }}
        />
      </section>

      <section>
        <div
          className="full-photo"
          role="img"
          aria-label={{ en: "The pizza maker tossing dough in front of the wood-fired oven", it: "Il pizzaiolo lancia l'impasto davanti al forno a legna", fr: "Le pizzaïolo fait tourner la pâte devant le four à bois", de: "Der Pizzabäcker wirbelt den Teig vor dem Holzofen" }[lang]}
          style={{
            backgroundImage: "url('/whatsapp/20261016_175033_1666387138399659.jpg')",
            backgroundPosition: "center 40%",
          }}
        />
      </section>

      <section className="story-split">
        <div
          className="story-split-img"
          role="img"
          aria-label={{ en: "Two children stroking a horse at sunset", it: "Due bambini accarezzano un cavallo al tramonto", fr: "Deux enfants caressent un cheval au coucher du soleil", de: "Zwei Kinder streicheln bei Sonnenuntergang ein Pferd" }[lang]}
          style={{
            backgroundImage: "url('/whatsapp/20261016_172701_1655107209547771.jpg')",
            backgroundPosition: "55% center",
          }}
        />
        <div
          className="story-split-img"
          role="img"
          aria-label={{ en: "Guests sitting on the lawn", it: "Gli ospiti seduti sul prato", fr: "Les invités assis sur la pelouse", de: "Gäste sitzen auf dem Rasen" }[lang]}
          style={{
            backgroundImage: "url('/whatsapp/20261016_172717_1032419336533992.jpg')",
            backgroundPosition: "45% center",
          }}
        />
      </section>

      <section className="wd-section wd-section--alt" id="enquire">
        <div className="wd-wrap wd-narrow">
          <h2 className="wd-center">{c.bookingTitle}</h2>
          <p className="wd-center">{c.bookingText}</p>
          <RetreatForm foundUs={foundUs[lang]} privacyHref={`/${lang}/privacy`} labels={retreatForm[lang]} />
        </div>
      </section>

      <NewsletterBlock lang={lang} />

      <SiteFooter locale={lang} />
    </>
  )
}
