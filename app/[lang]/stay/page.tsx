import { notFound } from "next/navigation"
import Link from "next/link"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { BookLink } from "@/components/book-link"
import { HOME, chrome, isLocale, type Locale } from "@/lib/i18n"
import { stay, type TextPart } from "@/lib/content/stay"
import { wholeMasseria } from "@/lib/content/whole-masseria"
import { bookingUrl } from "@/lib/booking"
import type { Metadata } from "next"
import { SITE_URL, pageMetadata } from "@/lib/seo"
import { OG_IMAGES } from "@/lib/og-images"

// The page for a couple, a family or friends who come to sleep at the masseria for a few nights. One address in every language.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "stay")
}

// Plain descriptions of the photos, in the words people search with, in every language.
const ALT: Record<string, Record<Locale, string>> = {
  hero: {
    en: "The pool of the masseria at sunset, looking over the olive groves in Puglia",
    it: "La piscina della masseria al tramonto, che guarda gli uliveti in Puglia",
    fr: "La piscine de la masseria au coucher du soleil, face aux oliveraies des Pouilles",
    de: "Der Pool der Masseria bei Sonnenuntergang, mit Blick auf die Olivenhaine in Apulien",
  },
  coloni: {
    en: "The Coloni room, with a bed with white linen against a plaster wall and stone pillars",
    it: "La camera Coloni, con un letto dalle lenzuola bianche contro un muro intonacato e pilastri di pietra",
    fr: "La chambre Coloni, avec un lit aux draps blancs contre un mur enduit et des piliers de pierre",
    de: "Das Zimmer Coloni, mit einem Bett mit weißer Wäsche vor einer verputzten Wand und Steinpfeilern",
  },
  murgia: {
    en: "The Murgia room, with a vaulted ceiling, a brass bed and a fireplace",
    it: "La camera Murgia, con il soffitto a volta, un letto in ottone e il camino",
    fr: "La chambre Murgia, avec un plafond voûté, un lit en laiton et une cheminée",
    de: "Das Zimmer Murgia, mit Gewölbedecke, Messingbett und Kamin",
  },
  dinner: {
    en: "Guests having dinner on the stone terrace of the masseria, over the olive grove at sunset",
    it: "Ospiti a cena sulla terrazza di pietra della masseria, sopra l'uliveto al tramonto",
    fr: "Des hôtes dînent sur la terrasse en pierre de la masseria, au dessus de l'oliveraie au coucher du soleil",
    de: "Gäste beim Abendessen auf der Steinterrasse der Masseria, über dem Olivenhain bei Sonnenuntergang",
  },
  lawn: {
    en: "Guests sitting together on the lawn of the masseria",
    it: "Ospiti seduti insieme sul prato della masseria",
    fr: "Des hôtes assis ensemble sur la pelouse de la masseria",
    de: "Gäste sitzen gemeinsam auf dem Rasen der Masseria",
  },
}

// Keeps a colon (French writes a space before it) and "m²" on the same line as the word or number before them.
const joined = (s: string) => s.replace(/ (?=[:;?!]|m²)/g, " ")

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

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label exclusive-label">
      <h2>{children}</h2>
    </div>
  )
}

function Text({ paras, lang }: { paras: TextPart[][]; lang: Locale }) {
  return (
    <section className="exclusive-text">
      <div className="statement-inner">
        <div className="statement-body">
          {paras.map((p, i) => (
            <p key={i}>
              <Parts parts={p} lang={lang} />
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function StayPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const c = stay[lang]
  const t = chrome[lang]
  const meta = pageMetadata(lang, "stay")
  const description = typeof meta.description === "string" ? meta.description : ""
  const og = OG_IMAGES["stay"]

  // Name, address and rooms, the same as the whole masseria page.
  const schema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Lama di Luna Biomasseria",
    url: `${SITE_URL}/${lang}/stay`,
    description,
    ...(og ? { image: `${SITE_URL}${og}` } : {}),
    numberOfRooms: 11,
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

      <section className="hero hero--stay" role="img" aria-label={ALT.hero[lang]}>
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

      <Heading>{c.roomsTitle}</Heading>
      <section className="exclusive-text">
        <div className="statement-inner">
          <div className="statement-body">
            <p>{c.roomsText}</p>
            <ul className="whole-rooms">
              {wholeMasseria[lang].rooms.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${lang}/rooms/${r.slug}`} className="title-link whole-link">
                    {r.name}
                  </Link>
                  . {r.sleeps}, {joined(r.size)}. {r.fact}.
                </li>
              ))}
            </ul>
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

      <Heading>{c.dayTitle}</Heading>
      <Text paras={c.dayText} lang={lang} />

      <section>
        <div
          className="full-photo stay-dinner"
          role="img"
          aria-label={ALT.dinner[lang]}
          style={{ backgroundImage: "url('/whatsapp/20261013_140321_1096551306575408.jpg')" }}
        />
      </section>

      <Heading>{c.eatTitle}</Heading>
      <Text paras={c.eatText} lang={lang} />

      <Heading>{c.whereTitle}</Heading>
      <Text paras={c.whereText} lang={lang} />

      <Heading>{c.familyTitle}</Heading>
      <Text paras={c.familyText} lang={lang} />

      <section className="booking-callout">
        <div className="booking-callout-inner">
          <h2>{c.bookTitle}</h2>
          <p>{c.bookText}</p>
          <BookLink href={bookingUrl(lang)} className="btn-primary btn-primary--pill">
            {c.bookCta}
          </BookLink>
          <p className="stay-contact">
            <Parts parts={c.contactText} lang={lang} />
          </p>
        </div>
      </section>

      <SiteFooter locale={lang} />
    </>
  )
}
