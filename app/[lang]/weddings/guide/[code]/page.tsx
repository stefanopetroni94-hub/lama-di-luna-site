import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { PhotoSlider } from "@/components/photo-slider"
import { HOME, chrome, isLocale } from "@/lib/i18n"
import { weddings } from "@/lib/content/weddings"
import { WEDDING_GALLERY } from "@/lib/content/wedding-gallery"

// PRIVATE PAGE for the couples who receive the link: wedding guide with the rates 2027 and the menu.
// It is not in the menu, not in the sitemap and Google is told not to index it. It opens only with the secret code at the
// end of the address (/en/weddings/guide/<code>); any other code shows "page not found".
// Optional: add ?for=Anna%20%26%20Marco to the link to write the names of the couple at the top.
const SECRET_CODE = "7k3q9xm2vz"

export const metadata: Metadata = {
  title: { absolute: "Weddings 2027 | Lama di Luna" },
  robots: { index: false, follow: false, nocache: true },
}

// one single paragraph, under the heading "For twenty-five years, we have been welcoming love stories"
const INTRO_TEXT =
  "An authentic and timeless place where you can celebrate an intimate, elegant wedding deeply connected to nature. Every event is conceived as an exclusive experience, where spaces, silences, landscape and hospitality become an integral part of your special day. We celebrate the refinement of simplicity, where every detail speaks of harmony and balance. The masseria is exclusively yours: 1,400 square meters of indoor spaces within a private 4.4-hectare area, in the heart of a 200-hectare organic estate, with eight double rooms, three suites, a panoramic saltwater pool, and indoor and outdoor spaces for events of up to 150 guests."

// the photos of the masseria, its rooms and its spaces (the filter of the site is applied by the gallery)
const MASSERIA_PHOTOS = [
  { src: "/whatsapp/20261205_085456_2042803523072495.jpg", position: "center 60%", alt: "The masseria from above at sunset, surrounded by the olive groves" },
  { src: "/whatsapp/20261205_085505_1511753067507650.jpg", position: "center 55%", alt: "A masseria room with a stone wall, an arch, a fireplace and a round tub" },
  { src: "/whatsapp/20261205_085511_2058109954891292.jpg", position: "center 50%", alt: "The living room with the lit fireplace and the bookshelves" },
  { src: "/whatsapp/20261205_085516_1679715370293282.jpg", position: "center 55%", alt: "A bright bedroom with white walls and a low bed" },
  { src: "/whatsapp/20261205_085521_1167108785708908.jpg", position: "center 50%", alt: "The gravel avenue between the two stone buildings, leading to the gate" },
  { src: "/whatsapp/20261205_085527_1174775828420079.jpg", position: "center 55%", alt: "The pool at sunset among the olive trees" },
  { src: "/whatsapp/20261205_085533_1374658911298911.jpg", position: "center 55%", alt: "A room with a brass bed under a stone vault" },
  { src: "/whatsapp/20261205_085538_1035550108937382.jpg", position: "center 55%", alt: "A bedroom with a white fireplace, a stone wall and a round window" },
  { src: "/whatsapp/20261205_085543_1895506108114325.jpg", position: "center 50%", alt: "Guests having dinner on the veranda at sunset" },
]

// Questions of the guide. The answers in [square brackets] are still to be written: tell me the text and I put it in.
const GUIDE_FAQ: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: "Catering on the wedding day",
    link: { href: "/whatsapp/20261205_091145_Il_Fagiano_Wedding_Proposals.pdf", label: "Open the menus (PDF)" },
    a: "For the wedding day we work exclusively with Il Fagiano, an Apulian catering company with more than 60 years of experience in weddings. You can choose between three menus: Menù L'Ulivo (€ 160 per person), Menù Il Trullo, with an Apulian buffet (€ 170 per person), and Menù La Masseria, with a seafood buffet and live show cooking (€ 180 per person). Prices are + VAT 10%; staff and children pay 50%. Each menu includes the welcome drinks and the aperitif after the ceremony, the dinner served at table, the wedding cake, buffet equipment, tables, chairs and tablecloths, the maître, the waiting staff and the chefs, and 7 hours of service (each additional hour € 10 per person). Extra equipment and floral decorations are not included. The minimum guaranteed is 80 adults (100 on Saturday). The final menu and the wines are chosen together at a food tasting, and alternatives for intolerances and special diets are included.",
  },
  {
    q: "Pre and post event",
    a: "For the party the evening before the wedding or the day after, Il Fagiano offers Menù Terra: a salads corner, grilled vegetables, a live gourmet pizza corner and fruit tarts, with water and soft drinks, wine and beer, coffee and spirits included. It includes buffet equipment, tables and chairs, the maître, the waiting staff and the chefs, and 3 hours of service (each additional hour € 10 per person). The cost is € 80 per person + VAT 10%, for a minimum of 70 guests, and alternatives for intolerances and special diets are included.",
  },
  { q: "Whatever the weather", a: "In case of wet weather, we can host up to 150 guests indoors, in two large indoor rooms." },
  {
    q: "Civil and religious ceremony",
    a: "Lama di Luna is an official venue for the celebration of civil weddings for the city of Andria. [RELIGIOUS CEREMONY: ANSWER TO BE ADDED]",
  },
  { q: "Wedding planner", a: "Yes, you can bring your own planner and suppliers, upon request." },
  {
    q: "Hotels and places to stay close to Lama di Luna, where to host the rest of the party",
    a: "We host 27 guests on site and suggest partner hotels nearby, with shuttles on request.",
  },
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
  "6 double Coloni rooms of 25 sqm each (sleep 2 people per room)",
  "2 double Murgia rooms of 35 sqm each (sleep 2 people per room)",
  "1 family suite of 50 sqm with two double rooms and one bathroom (sleeps 4 people)",
  "1 family suite of 50 sqm with an entrance, two double rooms, one hammam, and a bathroom with hydromassage (sleeps 4 people)",
  "1 deluxe masseria suite of 60 sqm with a mini pool, hammam cave, bathroom and private veranda of 35 sqm (sleeps 3 people)",
  "Cinema room of 100 sqm with video library, Sky and internet connection (Netflix, Prime, etc.)",
  "Yoga room of approximately 120 sqm",
  "Reference office for any issue and request",
  "Library of 50 sqm",
  "Underfloor heating and air conditioning throughout the masseria",
  "Panoramic swimming pool of 200 sqm with brackish water",
  "Restaurant with 30 indoor seats and 30 seats on a 70 sqm veranda, with 2 kitchens, exclusively operated by Lama di Luna staff",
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
          <h1>Weddings 2027</h1>
        </div>
      </section>

      <section className="wd-section wd-section--tight">
        <div className="wd-wrap">
          <h2 className="wd-title-detail">For twenty-five years, we have been welcoming love stories</h2>
          <p>{INTRO_TEXT}</p>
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
          <h2 className="wd-title-detail">Rates 2027</h2>
          <p className="wd-vat">Minimum stay of three nights required, catering services excluded</p>
          <ul className="wd-prices wd-prices--light">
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
              <h3>27 guests sleep at the masseria, included in the rental</h3>
              <p>Among our 8 double rooms and 3 suites we have room for 27 people, plus a few extra beds (extra beds available: € 50 per person).</p>
            </div>
            <div>
              <h3>For events over 100 guests</h3>
              <p>Location supplement € 30 / € 35* per person.</p>
            </div>
          </div>
          <div className="wd-guide-notes">
            <h3>Confirmation and method of payment</h3>
            <p>
              To confirm and book the dates on our calendar, we require a non-refundable deposit equal to 30% of the total amount at booking, via bank transfer. A further 20% is due six months before the event, and the remaining 50% two months before the event.
            </p>
          </div>
        </div>
      </section>

      <section className="wd-section">
        <div className="wd-wrap">
          <h2 className="wd-title-detail">The exclusive rental of the masseria includes</h2>
          <ul className="wd-guide-list wd-guide-list--dark wd-guide-list--cols">
            {INCLUDED.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p>Within the masseria there is, independently and totally discreetly, the residence of the Petroni family, owners of the entire estate.</p>
        </div>
      </section>

      <section>
        <PhotoSlider
          photos={MASSERIA_PHOTOS}
          label="The masseria"
          prevLabel={c.galleryPrev}
          nextLabel={c.galleryNext}
        />
      </section>

      <section className="wd-section">
        <div className="wd-wrap">
          <h3 className="wd-guide-sub">Close to</h3>
          {SITE_TEXT.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="wd-prices">
            {DISTANCES.map((d) => (
              <li key={d.place}>
                <span>{d.place}</span>
                <span>{d.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wd-section">
        <div className="wd-wrap">
          <h2 className="wd-title-detail">Frequently Asked</h2>
          <div className="wd-faq">
            {GUIDE_FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
                {f.link ? (
                  <p>
                    <a href={f.link.href} target="_blank" rel="noopener noreferrer">
                      {f.link.label}
                    </a>
                  </p>
                ) : null}
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter locale={lang} />
    </>
  )
}
