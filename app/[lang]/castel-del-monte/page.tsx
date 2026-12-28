import { notFound } from "next/navigation"
import Link from "next/link"
import { SiteNav } from "@/components/site-nav"
import { NewsletterBlock } from "@/components/newsletter-block"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { BookLink } from "@/components/book-link"
import { HOME, chrome, isLocale, type Locale } from "@/lib/i18n"
import { castelDelMonte, type TextPart } from "@/lib/content/castel-del-monte"
import { bookingUrl } from "@/lib/booking"
import { Scopri } from "@/components/scopri"
import { wholeMasseria } from "@/lib/content/whole-masseria"
import type { Metadata } from "next"
import { SITE_URL, pageMetadata } from "@/lib/seo"
import { OG_IMAGES } from "@/lib/og-images"

// For couples and families who look for a place to sleep near Castel del Monte. One address in every language.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "castel-del-monte")
}

// Plain descriptions of the photos, in every language.
const ALT: Record<string, Record<Locale, string>> = {
  hero: {
    en: "A dog with its front paws on a dry stone wall, looking over the olive groves of the estate near Andria, Puglia",
    it: "Un cane con le zampe anteriori su un muretto a secco guarda gli uliveti della tenuta vicino ad Andria, in Puglia",
    fr: "Un chien, les pattes avant posées sur un muret en pierres sèches, regarde les oliveraies du domaine près d'Andria, dans les Pouilles",
    de: "Ein Hund mit den Vorderpfoten auf einer Trockenmauer blickt über die Olivenhaine des Gutes bei Andria in Apulien",
  },
  castle: {
    en: "Castel del Monte, the octagonal castle near Andria in Puglia, among pine trees",
    it: "Castel del Monte, il castello ottagonale vicino ad Andria, in Puglia, tra i pini",
    fr: "Castel del Monte, le château octogonal près d'Andria, dans les Pouilles, parmi les pins",
    de: "Castel del Monte, das achteckige Kastell bei Andria in Apulien, zwischen Kiefern",
  },
  horse: {
    en: "Two children stroking a horse over a wooden fence at sunset",
    it: "Due bambini accarezzano un cavallo al tramonto oltre uno steccato di legno",
    fr: "Deux enfants caressent un cheval au coucher du soleil par-dessus une clôture en bois",
    de: "Zwei Kinder streicheln bei Sonnenuntergang über einen Holzzaun hinweg ein Pferd",
  },
  coloni: {
    en: "The Coloni room, a double room with stone walls and a low wooden bed",
    it: "La camera Coloni, una camera doppia con muri di pietra e un letto basso in legno",
    fr: "La chambre Coloni, une chambre double aux murs de pierre avec un lit bas en bois",
    de: "Das Zimmer Coloni, ein Doppelzimmer mit Steinwänden und einem niedrigen Holzbett",
  },
  murgia: {
    en: "The Murgia room, with a vaulted ceiling, a brass bed and a white fireplace",
    it: "La camera Murgia, con soffitto a volta, letto in ottone e camino bianco",
    fr: "La chambre Murgia, avec un plafond voûté, un lit en laiton et une cheminée blanche",
    de: "Das Zimmer Murgia mit Gewölbedecke, Messingbett und weißem Kamin",
  },
}

// The only photo on this page that is not ours. The licence asks for the credit under it, with both links.
const CASTLE_PHOTO = {
  author: "Berthold Werner",
  source: "https://commons.wikimedia.org/wiki/File:Castel_del_Monte_BW_2016-10-14_13-16-07.jpg",
  licence: "CC BY-SA 3.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
}

// Keeps : ; ? ! (French writes a space before them) and "m²" on the same line as the word or number before them.
const joined = (s: string) => s.replace(/ (?=[:;?!]|m²)/g, " ")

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

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label exclusive-label">
      <h2 className="cdm-h2">{children}</h2>
    </div>
  )
}

export default async function CastelDelMontePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const c = castelDelMonte[lang]
  const t = chrome[lang]
  const meta = pageMetadata(lang, "castel-del-monte")
  const description = typeof meta.description === "string" ? meta.description : ""
  const og = OG_IMAGES["castel-del-monte"]
  const url = `${SITE_URL}/${lang}/castel-del-monte`

  // Name, address (same as the home page), eleven rooms, the questions and answers.
  // The picture named here is ours, never the photo of the castle.
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LodgingBusiness",
        name: "Lama di Luna Biomasseria",
        url,
        description,
        ...(og ? { image: `${SITE_URL}${og}` } : {}),
        numberOfRooms: 11,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Contrada Lama di Luna, SN, Frazione Montegrosso",
          addressLocality: "Andria",
          postalCode: "76123",
          addressRegion: "BT",
          addressCountry: "IT",
        },
      },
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
      <SiteNav locale={lang} variant="overlay" />
      <BackLink href={`/${lang}`} label={HOME[lang]} tone="light" />

      <section className="hero hero--cdm" role="img" aria-label={ALT.hero[lang]}>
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

      <Heading>{c.castleTitle}</Heading>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={c.castleText} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <figure className="cdm-figure">
        <div className="full-photo cdm-castle" role="img" aria-label={ALT.castle[lang]} />
        <figcaption className="cdm-credit">
          {joined(c.photoWord)}{" "}
          <a href={CASTLE_PHOTO.source} target="_blank" rel="noopener noreferrer">
            {CASTLE_PHOTO.author}
          </a>
          ,{" "}
          <a href={CASTLE_PHOTO.licenceUrl} target="_blank" rel="license noopener noreferrer">
            {CASTLE_PHOTO.licence}
          </a>
        </figcaption>
      </figure>

      <Heading>{c.outsideTitle}</Heading>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={c.outsideText} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <section>
        <div
          className="full-photo cdm-horse"
          role="img"
          aria-label={ALT.horse[lang]}
          style={{ backgroundImage: "url('/whatsapp/20261016_172701_1655107209547771.jpg')" }}
        />
      </section>

      <Heading>{c.backTitle}</Heading>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>
              <Parts parts={c.backText} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      <Heading>{c.roomsTitle}</Heading>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>{c.roomsText}</p>
            <ul className="cdm-rooms">
              {c.rooms.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${lang}/rooms/${r.slug}`} className="title-link cdm-link">
                    {r.name}
                  </Link>
                  . {r.sleeps}, {joined(r.size)}. {r.fact}.
                </li>
              ))}
            </ul>
            <div>
              <Scopri href={`/${lang}/whole-masseria`}>{wholeMasseria[lang].linkFromRooms}</Scopri>
            </div>
          </div>
        </div>
      </section>

      <section className="story-split">
        <div
          className="story-split-img"
          role="img"
          aria-label={ALT.coloni[lang]}
          style={{ backgroundImage: "url('/rooms/coloni-1.jpg')", backgroundPosition: "center 55%" }}
        />
        <div
          className="story-split-img"
          role="img"
          aria-label={ALT.murgia[lang]}
          style={{ backgroundImage: "url('/rooms/murgia-1.jpg')", backgroundPosition: "35% center" }}
        />
      </section>

      <Heading>{c.questionsTitle}</Heading>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            {c.questions.map((x) => (
              <div className="cdm-qa" key={x.q}>
                <h3 className="cdm-q">{joined(x.q)}</h3>
                <p>{x.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="booking-callout">
        <div className="booking-callout-inner">
          <h2>{c.bookTitle}</h2>
          <p>{c.bookText}</p>
          <BookLink href={bookingUrl(lang)} className="btn-primary btn-primary--pill">
            {c.bookCta}
          </BookLink>
        </div>
      </section>

      <NewsletterBlock lang={lang} />

      <SiteFooter locale={lang} />
    </>
  )
}
