export const locales = ["en", "it", "fr", "de"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

// Label of the "back to home" link at the top left of every page.
export const HOME: Record<Locale, string> = { en: "Home", it: "Home", fr: "Accueil", de: "Startseite" }

// Main navigation menu (opens in the full-screen overlay).
// `slug` is null for sections that don't have a page yet.
export type MenuItem = { label: string; slug: string | null }

export const menu: Record<Locale, MenuItem[]> = {
  en: [
    { label: "Rooms", slug: "rooms" },
    { label: "Kitchen", slug: "restaurant" },
    { label: "Farm", slug: "farm" },
    { label: "Story", slug: "story" },
    { label: "Experiences", slug: "experiences" },
    { label: "Weddings", slug: "weddings" },
    { label: "Retreats", slug: "retreats" },
    { label: "Shop", slug: "shop" },
    { label: "Contact", slug: "contact" },
  ],
  it: [
    { label: "Camere", slug: "rooms" },
    { label: "Cucina", slug: "restaurant" },
    { label: "Fattoria", slug: "farm" },
    { label: "Storia", slug: "story" },
    { label: "Esperienze", slug: "experiences" },
    { label: "Matrimoni", slug: "weddings" },
    { label: "Ritiri", slug: "retreats" },
    { label: "Shop", slug: "shop" },
    { label: "Contatti", slug: "contact" },
  ],
  fr: [
    { label: "Chambres", slug: "rooms" },
    { label: "Cuisine", slug: "restaurant" },
    { label: "Ferme", slug: "farm" },
    { label: "Histoire", slug: "story" },
    { label: "Expériences", slug: "experiences" },
    { label: "Mariages", slug: "weddings" },
    { label: "Retraites", slug: "retreats" },
    { label: "Boutique", slug: "shop" },
    { label: "Contact", slug: "contact" },
  ],
  de: [
    { label: "Zimmer", slug: "rooms" },
    { label: "Küche", slug: "restaurant" },
    { label: "Bauernhof", slug: "farm" },
    { label: "Geschichte", slug: "story" },
    { label: "Erlebnisse", slug: "experiences" },
    { label: "Hochzeiten", slug: "weddings" },
    { label: "Retreats", slug: "retreats" },
    { label: "Shop", slug: "shop" },
    { label: "Kontakt", slug: "contact" },
  ],
}

// Shared chrome strings (nav + footer) used on every page.
export const chrome = {
  en: {
    menu: "Menu",
    book: "Book",
    scroll: "Scroll",
    close: "Close",
    menuTitle: "Explore",
    press: "As featured in",
    footer: {
      instagram: "Instagram",
      facebook: "Facebook",
      tripadvisor: "Tripadvisor",
      instagramUrl: "https://www.instagram.com/lamadiluna/",
      facebookUrl: "https://www.facebook.com/LamaDiLunaBiomasseria/",
      tripadvisorUrl: "https://www.tripadvisor.ca/Hotel_Review-g1050419-d623125-Reviews-Lama_di_Luna_Biomasseria-Andria_Province_of_Barletta_Andria_Trani_Puglia.html",
      privacy: "Privacy",
      cookies: "Cookies",
      cin: "CIN: IT110001B500020950",
      copyright: "© 2026 Lama di Luna · Andria, BT",
    },
  },
  it: {
    menu: "Menù",
    book: "Prenota",
    scroll: "Scorri",
    close: "Chiudi",
    menuTitle: "Esplora",
    press: "Dicono di noi",
    footer: {
      instagram: "Instagram",
      facebook: "Facebook",
      tripadvisor: "Tripadvisor",
      instagramUrl: "https://www.instagram.com/lamadiluna/",
      facebookUrl: "https://www.facebook.com/LamaDiLunaBiomasseria/",
      tripadvisorUrl: "https://www.tripadvisor.ca/Hotel_Review-g1050419-d623125-Reviews-Lama_di_Luna_Biomasseria-Andria_Province_of_Barletta_Andria_Trani_Puglia.html",
      privacy: "Privacy",
      cookies: "Cookies",
      cin: "CIN: IT110001B500020950",
      copyright: "© 2026 Lama di Luna · Andria, BT",
    },
  },
  fr: {
    menu: "Menu",
    book: "Réserver",
    scroll: "Défiler",
    close: "Fermer",
    menuTitle: "Explorer",
    press: "On parle de nous",
    footer: {
      instagram: "Instagram",
      facebook: "Facebook",
      tripadvisor: "Tripadvisor",
      instagramUrl: "https://www.instagram.com/lamadiluna/",
      facebookUrl: "https://www.facebook.com/LamaDiLunaBiomasseria/",
      tripadvisorUrl: "https://www.tripadvisor.ca/Hotel_Review-g1050419-d623125-Reviews-Lama_di_Luna_Biomasseria-Andria_Province_of_Barletta_Andria_Trani_Puglia.html",
      privacy: "Confidentialité",
      cookies: "Cookies",
      cin: "CIN: IT110001B500020950",
      copyright: "© 2026 Lama di Luna · Andria, BT",
    },
  },
  de: {
    menu: "Menü",
    book: "Buchen",
    scroll: "Scrollen",
    close: "Schließen",
    menuTitle: "Entdecken",
    press: "Bekannt aus",
    footer: {
      instagram: "Instagram",
      facebook: "Facebook",
      tripadvisor: "Tripadvisor",
      instagramUrl: "https://www.instagram.com/lamadiluna/",
      facebookUrl: "https://www.facebook.com/LamaDiLunaBiomasseria/",
      tripadvisorUrl: "https://www.tripadvisor.ca/Hotel_Review-g1050419-d623125-Reviews-Lama_di_Luna_Biomasseria-Andria_Province_of_Barletta_Andria_Trani_Puglia.html",
      privacy: "Datenschutz",
      cookies: "Cookies",
      cin: "CIN: IT110001B500020950",
      copyright: "© 2026 Lama di Luna · Andria, BT",
    },
  },
} as const
