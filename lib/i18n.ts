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
    { label: "Story", slug: "story" },
    { label: "Rooms", slug: "rooms" },
    { label: "Table", slug: "restaurant" },
    { label: "Farm", slug: "farm" },
    { label: "Weddings", slug: "weddings" },
    { label: "Whole masseria", slug: "whole-masseria" },
    { label: "Retreats", slug: "retreats" },
    { label: "Shop", slug: "shop" },
    { label: "Contact", slug: "contact" },
  ],
  it: [
    { label: "Storia", slug: "story" },
    { label: "Camere", slug: "rooms" },
    { label: "Tavola", slug: "restaurant" },
    { label: "Fattoria", slug: "farm" },
    { label: "Matrimoni", slug: "weddings" },
    { label: "Intera masseria", slug: "whole-masseria" },
    { label: "Ritiri", slug: "retreats" },
    { label: "Shop", slug: "shop" },
    { label: "Contatti", slug: "contact" },
  ],
  fr: [
    { label: "Histoire", slug: "story" },
    { label: "Chambres", slug: "rooms" },
    { label: "Table", slug: "restaurant" },
    { label: "Ferme", slug: "farm" },
    { label: "Mariages", slug: "weddings" },
    { label: "Masseria entière", slug: "whole-masseria" },
    { label: "Retraites", slug: "retreats" },
    { label: "Boutique", slug: "shop" },
    { label: "Contact", slug: "contact" },
  ],
  de: [
    { label: "Geschichte", slug: "story" },
    { label: "Zimmer", slug: "rooms" },
    { label: "Genuss", slug: "restaurant" },
    { label: "Bauernhof", slug: "farm" },
    { label: "Hochzeiten", slug: "weddings" },
    { label: "Ganze Masseria", slug: "whole-masseria" },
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
      wholeMasseria: "Whole masseria",
      castelDelMonte: "Castel del Monte",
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
      wholeMasseria: "Intera masseria",
      castelDelMonte: "Castel del Monte",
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
      wholeMasseria: "Masseria entière",
      castelDelMonte: "Castel del Monte",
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
      wholeMasseria: "Ganze Masseria",
      castelDelMonte: "Castel del Monte",
      privacy: "Datenschutz",
      cookies: "Cookies",
      cin: "CIN: IT110001B500020950",
      copyright: "© 2026 Lama di Luna · Andria, BT",
    },
  },
} as const
