import { notFound } from "next/navigation"
import { headers } from "next/headers"
import type { Metadata } from "next"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { PhotoSlider } from "@/components/photo-slider"
import { WeddingForm } from "@/components/wedding-form"
import { HOME, chrome, isLocale } from "@/lib/i18n"
import { weddings } from "@/lib/content/weddings"
import { WEDDING_GALLERY } from "@/lib/content/wedding-gallery"

// PRIVATE PAGE for the couples who receive the link: wedding guide with the rates 2027 and the menu.
// It is not in the menu, not in the sitemap and Google is told not to index it. It opens only with the secret code at the
// end of the address (/en/weddings/guide/<code>); any other code shows "page not found".
// Optional: add ?for=Anna%20%26%20Marco to the link to write the names of the couple at the top.
const SECRET_CODE = "7k3q9xm2vz"

export const metadata: Metadata = {
  title: { absolute: "Wedding guide 2027 | Lama di Luna" },
  robots: { index: false, follow: false, nocache: true },
}

const INTRO = [
  {
    title: "For twenty-five years, we have been welcoming love stories",
    body: "Masseria Lama di Luna is a historic residence set within an organic estate of over 200 hectares: an authentic and timeless place where you can celebrate an intimate, elegant wedding deeply connected to nature. Every event is conceived as an exclusive experience, where spaces, silences, landscape and hospitality become an integral part of your special day.",
  },
  {
    title: "The elegance of nature",
    body: "We celebrate the refinement of simplicity, where every detail speaks of harmony and balance. At Lama di Luna, each wedding is born from the meeting of your vision and the authentic soul of the masseria.",
  },
  {
    title: "The masseria, exclusively yours",
    body: "1,400 square meters of indoor spaces within a private 4.4-hectare area, in the heart of a 200-hectare organic estate. Eight double rooms, three suites, a panoramic saltwater pool, and indoor and outdoor spaces for events of up to 150 guests.",
  },
]

const FACTS = [
  { value: "150", label: "Guests at dinner" },
  { value: "1,400 m²", label: "Indoor spaces" },
  { value: "200 ha", label: "Organic estate" },
  { value: "190 kW", label: "Photovoltaic system" },
]

const SITE_TEXT = [
  "The 1,400 sqm masseria is located within a fenced area of approximately 4.4 hectares, of which 3.4 hectares are available to the masseria and approximately 1 hectare is reserved for agricultural activity.",
  "The masseria is sustainable and powered by a 190 kW photovoltaic system. All of this is positioned at the center of a 200-hectare organic estate, of which 100 hectares are cultivated and 100 hectares are natural landscape, at 300 meters above sea level.",
]

const DISTANCES = [
  { place: "Castel del Monte", value: "20 km, 20 min" },
  { place: "Canosa di Puglia", value: "17 km, 20 min" },
  { place: "Minervino Murge", value: "16 km, 20 min" },
  { place: "Andria", value: "19 km, 25 min" },
  { place: "Trani", value: "35 km, 40 min" },
]

const INCLUDED = [
  "6 double Coloni rooms of 25 sqm each",
  "2 double Murgia rooms of 35 sqm each",
  "1 family suite of 50 sqm with two double rooms and one bathroom",
  "1 family suite of 50 sqm with an entrance, two double rooms, one hammam, and a bathroom with hydromassage",
  "1 deluxe masseria suite of 60 sqm with a mini pool, hammam cave, bathroom and private veranda of 35 sqm",
  "Cinema room of 100 sqm with video library, Sky and internet connection (Netflix, Prime, etc.)",
  "Yoga room of approximately 120 sqm",
  "Reference office for any issue and request",
  "Library of 50 sqm",
  "Underfloor heating and air conditioning throughout the masseria",
  "Panoramic swimming pool of 200 sqm with brackish water",
  "Restaurant with 30 indoor seats and 30 seats on a 70 sqm veranda, with 2 kitchens",
  "Electric car charging 20 kW",
  "Parking",
  "Free Wi-Fi in all rooms and throughout the property",
]

const RATES = [
  { stay: "Stay 3 nights", low: "€ 13,450", high: "€ 15,050" },
  { stay: "Stay 7 nights", low: "€ 29,700", high: "€ 32,780" },
]

const MENU = [
  { title: "Our perfumed water", lines: ["Orange & cinnamon", "Lime & ginger"] },
  {
    title: "Aperitif after the ceremony",
    lines: [
      "Prosecco & wine",
      "Beers",
      "Cocktail no-alcohol",
      "Fried vegetables served with cartouche",
      "Apulian bruschettas",
      "Olives, Apulian taralli and salted almonds",
    ],
  },
  { title: "A glass of Prosecco", lines: [] },
  {
    title: "Served at table",
    lines: [
      "To be decided during the food tasting",
      "One pasta dish",
      "One main course with side dishes",
      "Tiramisù or tetta della monaca, or lemon sorbet in the lemon",
    ],
  },
  {
    title: "The wedding cake",
    lines: [
      "The cutting of the wedding cake is one of the most important moments of the wedding. It should be given great prominence, with attention and an effective decoration.",
      "Alternatives for intolerances or specific diets are included.",
    ],
  },
  { title: "Wine list", lines: ["To be decided during the food tasting"] },
]

const OFFER_INCLUDES = [
  "Buffet equipment",
  "Tables and chairs for the dinner area",
  "Tablecloths",
  "Mise en place included in the menu",
  "Waiting staff and chefs",
  "7 hours of service (for each additional hour consider € 10 per person more)",
]

const EXTRAS = [
  { label: "Panzerotto live prepared corner", price: "€ 500 + VAT 10%" },
  { label: "Casaro stand with mozzarella live prepared", price: "€ 10 + VAT 10% per person" },
  { label: "Chairs for ceremony", price: "€ 5 + VAT 10% per person" },
  { label: "3 hours cocktail bar for the after party", price: "€ 25 + VAT 10% per person" },
  { label: "Spritz cart for the aperitif", price: "€ 600 + VAT 10%" },
  { label: "Gelato cart", price: "€ 500 + VAT 10%" },
]

export default async function WeddingGuidePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string; code: string }>
  searchParams: Promise<{ for?: string }>
}) {
  const { lang, code } = await params
  if (!isLocale(lang) || lang !== "en" || code !== SECRET_CODE) notFound()
  // NOT PUBLISHED: on the real site (lamadiluna.com) this page always shows "page not found", even if the code of the
  // page goes online. It opens only on the preview links and on a local computer. To publish it, remove these two lines.
  const host = (await headers()).get("host") ?? ""
  if (host === "lamadiluna.com" || host.endsWith(".lamadiluna.com")) notFound()
  const { for: couple } = await searchParams
  const names = typeof couple === "string" ? couple.trim().slice(0, 60) : ""
  const t = chrome[lang]
  const c = weddings[lang]

  return (
    <>
      <SiteNav locale={lang} variant="overlay" hideLanguages />
      <BackLink href={`/${lang}`} label={HOME[lang]} tone="light" />

      <section className="hero hero--wedding wd-hero">
        <div className="hero-scroll">{t.scroll}</div>
      </section>

      <section className="wd-intro">
        <div className="wd-wrap">
          {names ? <p className="wd-guide-for">Prepared for {names}</p> : null}
          <h1>Wedding at Lama di Luna 2027</h1>
          <p className="wd-intro-text">A place where time slows down. Where nature embraces you. Where your wedding becomes a memory.</p>
        </div>
      </section>

      <section className="wd-section">
        <div className="wd-wrap">
          <dl className="wd-stats">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wd-section wd-section--tight">
        <div className="wd-wrap">
          {INTRO.map((s) => (
            <div key={s.title} className="wd-guide-block">
              <h2 className="wd-title-detail">{s.title}</h2>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <PhotoSlider
          photos={WEDDING_GALLERY.map((p, i) => ({ ...p, alt: c.galleryAlts[i] }))}
          label={c.galleryLabel}
          prevLabel={c.galleryPrev}
          nextLabel={c.galleryNext}
        />
      </section>

      <section className="wd-section wd-section--dark">
        <div className="wd-wrap">
          <h2 className="wd-title-detail">The masseria</h2>
          <div className="wd-two">
            <div>
              {SITE_TEXT.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ul className="wd-prices wd-prices--light">
                {DISTANCES.map((d) => (
                  <li key={d.place}>
                    <span>{d.place}</span>
                    <span>{d.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="wd-label">The part to be rented includes</div>
              <ul className="wd-guide-list">
                {INCLUDED.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p>Within the masseria there is, independently and totally discreetly, the residence of the Petroni family, owners of the entire estate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wd-section">
        <div className="wd-wrap">
          <h2 className="wd-title-detail">Rates 2027</h2>
          <p className="wd-vat">Catering service excluded</p>
          <ul className="wd-prices">
            <li className="wd-rates-head">
              <span />
              <span>Low season</span>
              <span>High season*</span>
            </li>
            {RATES.map((r) => (
              <li key={r.stay} className="wd-rates-row">
                <span>{r.stay}</span>
                <span>{r.low} + VAT 10%</span>
                <span>{r.high} + VAT 10%</span>
              </li>
            ))}
          </ul>
          <p className="wd-vat">* High season: July, August</p>
          <div className="wd-two wd-guide-notes">
            <div>
              <h3>For events over 100 guests</h3>
              <p>Supplement € 30 / € 35* per person. Extra beds available: € 50 per person.</p>
            </div>
            <div>
              <h3>Confirmation and method of payment</h3>
              <p>
                To confirm and book the dates on our calendar, we require a non-refundable deposit equal to 30% of the total amount via bank transfer. The remaining part of the total payment must be paid in full at least 30 days before check-in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wd-section wd-section--alt">
        <div className="wd-wrap">
          <div className="wd-label">The restaurant menu in exclusive use</div>
          <h2 className="wd-title-detail">Menù l&apos;Ulivo</h2>
          <div className="wd-guide-menu">
            {MENU.map((m) => (
              <div key={m.title}>
                <h3>{m.title}</h3>
                {m.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wd-section">
        <div className="wd-wrap wd-two">
          <div>
            <h2 className="wd-title-detail">The offer includes</h2>
            <ul className="wd-guide-list wd-guide-list--dark">
              {OFFER_INCLUDES.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <h3>Not included</h3>
            <p>Extra equipment and floral equipment.</p>
          </div>
          <div>
            <h2 className="wd-title-detail">Extra</h2>
            <ul className="wd-prices">
              {EXTRAS.map((e) => (
                <li key={e.label}>
                  <span>{e.label}</span>
                  <span>{e.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wd-section wd-section--tight">
        <div className="wd-wrap">
          <h2 className="wd-title-detail">Cost per person: € 160 + VAT 10%</h2>
          <p>Staff and children 50%.</p>
          <h3>Minimum guaranteed: 80 adults</h3>
          <p>100 adults for Saturday. In the case of lower numbers, an extra fee will be applied, to be defined in the contractual phase.</p>
          <a href="#enquire" className="scopri wd-stats-cta">
            Plan your visit
            <span className="diamond" />
          </a>
        </div>
      </section>

      <section className="wd-section wd-section--alt" id="enquire">
        <div className="wd-wrap wd-narrow">
          <h2 className="wd-center">{c.enquireTitle}</h2>
          <p className="wd-center">{c.enquireText}</p>
          <WeddingForm privacyHref={`/${lang}/privacy`} labels={c.form} />
        </div>
      </section>

      <SiteFooter locale={lang} />
    </>
  )
}
