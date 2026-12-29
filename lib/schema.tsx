import { HOME, chrome, menu, type Locale } from "@/lib/i18n"
import { SITE_URL, pageMetadata } from "@/lib/seo"
import { rooms } from "@/lib/content/rooms"
import { stay } from "@/lib/content/stay"
import { gettingHere } from "@/lib/content/getting-here"
import { OG_IMAGES } from "@/lib/og-images"
import { trafficText } from "@/lib/traffic-pages"

// Structured data (schema.org). One lodging entity with one shared @id on every page:
// the home page carries the full version, every other page points at it.
// No rating and no price markup, on purpose.
export const LODGING_ID = `${SITE_URL}/#lodging`

// Coordinates already shown on the contact page map card (components/map-card.tsx).
// Checked 28 Dec 2026: OpenStreetMap places them about 3 km from Montegrosso, the frazione of the address.
const GEO = { "@type": "GeoCoordinates", latitude: 41.146255, longitude: 16.1537627 }

// Only things the site itself states: the pool, The Veranda restaurant, a fireplace and wifi and AC in the rooms,
// the library, the cinema room and the bicycles to rent.
const AMENITIES: Record<Locale, string[]> = {
  en: ["Swimming pool", "Restaurant (The Veranda)", "Fireplace in every room", "Wifi", "Air conditioning", "Library", "Cinema room", "Bicycle rental"],
  it: ["Piscina", "Ristorante (La Veranda)", "Camino in ogni camera", "Wifi", "Aria condizionata", "Biblioteca", "Sala cinema", "Noleggio biciclette"],
  fr: ["Piscine", "Restaurant (La Véranda)", "Cheminée dans chaque chambre", "Wifi", "Climatisation", "Bibliothèque", "Salle de cinéma", "Location de vélos"],
  de: ["Pool", "Restaurant (Die Veranda)", "Kamin in jedem Zimmer", "WLAN", "Klimaanlage", "Bibliothek", "Kinoraum", "Fahrradverleih"],
}

const EXPERIENCES_NAME: Record<Locale, string> = { en: "Experiences", it: "Esperienze", fr: "Expériences", de: "Erlebnisse" }
const BOOKING_NAME: Record<Locale, string> = { en: "Book", it: "Prenota", fr: "Réserver", de: "Buchen" }

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Contrada Lama di Luna, SN, Frazione Montegrosso",
  addressLocality: "Andria",
  postalCode: "76123",
  addressRegion: "BT",
  addressCountry: "IT",
}

/** The full lodging entity. Only the home page prints it. */
export function lodgingEntity(lang: Locale) {
  const og = OG_IMAGES[""]
  const f = chrome[lang].footer
  const description = pageMetadata(lang, "").description
  return {
    "@type": "Hotel",
    "@id": LODGING_ID,
    name: "Lama di Luna Biomasseria",
    url: `${SITE_URL}/${lang}`,
    description: typeof description === "string" ? description : undefined,
    ...(og ? { image: `${SITE_URL}${og}` } : {}),
    email: "info@lamadiluna.com",
    telephone: "+39 0883569505",
    address: ADDRESS,
    geo: GEO,
    legalName: "Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria",
    vatID: "IT03729280721",
    checkinTime: "16:00",
    checkoutTime: "11:00",
    petsAllowed: true,
    numberOfRooms: 11,
    maximumAttendeeCapacity: 27,
    amenityFeature: AMENITIES[lang].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    sameAs: [f.instagramUrl, f.facebookUrl, f.tripadvisorUrl],
  }
}

const ref = { "@id": LODGING_ID }

// The line of the facts that names the bed, never the one that counts the bedrooms ("Due camere da letto").
const BED_LINE: Record<Locale, RegExp> = { en: /\bbeds?\b/i, it: /^lett[oi]\b/i, fr: /^lits?\b/i, de: /bett(en)?\b/i }

/** A room, as the room page states it: name, size, how many sleep, the bed. */
export function hotelRoom(lang: Locale, slug: string) {
  const room = rooms[lang].list.find((r) => r.slug === slug)
  const en = rooms.en.list.find((r) => r.slug === slug)
  if (!room || !en) return null
  const size = /(\d+) m²/.exec(en.details[0])?.[1]
  const sleeps = /Sleeps (\d+)/.exec(en.details[0])?.[1]
  const bed = room.details.find((d) => BED_LINE[lang].test(d))
  return {
    "@type": "HotelRoom",
    "@id": `${SITE_URL}/${lang}/rooms/${slug}#room`,
    name: room.name,
    url: `${SITE_URL}/${lang}/rooms/${slug}`,
    containedInPlace: ref,
    ...(size ? { floorSize: { "@type": "QuantitativeValue", value: Number(size), unitCode: "MTK" } } : {}),
    ...(sleeps ? { occupancy: { "@type": "QuantitativeValue", maxValue: Number(sleeps) } } : {}),
    ...(bed ? { bed: { "@type": "BedDetails", typeOfBed: bed } } : {}),
  }
}

/** Name of a section as the breadcrumb shows it. */
function sectionName(lang: Locale, slug: string) {
  const fromMenu = menu[lang].find((m) => m.slug === slug)?.label
  if (fromMenu) return fromMenu
  if (slug === "experiences") return EXPERIENCES_NAME[lang]
  if (slug === "stay") return stay[lang].linkFromFooter
  if (slug === "castel-del-monte") return "Castel del Monte"
  if (slug === "getting-here") return gettingHere[lang].shortName
  if (slug === "booking") return BOOKING_NAME[lang]
  if (slug === "privacy") return chrome[lang].footer.privacy
  const engine = trafficText(slug, lang)
  if (engine) return engine.h1
  return slug
}

/**
 * JSON-LD of an inner page: the page, a breadcrumb trail, and a pointer to the one lodging entity.
 * `path` is the part after /{lang}: "whole-masseria", "rooms/coloni". `name` is the last crumb for a page below a section.
 */
export function PageSchema({ lang, path, name, extra = [] }: { lang: Locale; path: string; name?: string; extra?: object[] }) {
  const [section, child] = path.split("/")
  const url = `${SITE_URL}/${lang}/${path}`
  const trail = [{ name: HOME[lang], url: `${SITE_URL}/${lang}` }, { name: sectionName(lang, section), url: `${SITE_URL}/${lang}/${section}` }]
  if (child) trail.push({ name: name ?? child, url })
  const graph = [
    { "@type": "WebPage", "@id": `${url}#page`, url, inLanguage: lang, about: ref, breadcrumb: { "@id": `${url}#breadcrumb` } },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: t.url })),
    },
    ...extra,
  ]
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} />
}

export function HomeSchema({ lang }: { lang: Locale }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [lodgingEntity(lang)] }) }}
    />
  )
}
