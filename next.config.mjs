// Old Amenitiz URLs (52 in its sitemap, read 2026-10-30) to their page on this site.
// One permanent (308) hop each, no chains. German now has its own pages, so /de URLs go to /de.
// Keep these at least a year after launch.
const rooms = {
  masseria: ["room/masseria-family-suite", "fr/chambre/suite-familiale-masseria", "it/camera/family-suite-493aac2c-4fb5-415c-8bc5-cb476853b43d", "de/zimmer/masseria-familiensuite"],
  "suite-deluxe-masseria": ["room/suite-deluxe-masseria", "fr/chambre/suite-masseria-de-luxe", "it/camera/deluxe-suite-con-sauna", "de/zimmer/luxus-suite-masseria"],
  "family-suite": ["room/family-suite-557ecc4c-6bd6-43e2-bd47-7121af374f75", "fr/chambre/suite-familiale", "it/camera/camera-matrimoniale-4d6ffc67-d000-4b3c-a5fd-8caac6bf3db5", "de/zimmer/familiensuite"],
  murgia: ["room/double-room-murgia", "fr/chambre/chambre-double-murgia", "it/camera/camera-matrimoniale-superior-d3eafc87-eaa1-4203-a540-bbe1338faf83", "de/zimmer/doppelzimmer-murgia"],
  coloni: ["room/double-coloni-room", "fr/chambre/chambre-double-coloni", "it/camera/suite-con-2-camere-da-letto-e-sauna", "de/zimmer/doppelzimmer-coloni"],
}

// Old path prefix to the language it now lives under.
const langOf = (path) => (path.startsWith("fr/") ? "fr" : path.startsWith("it/") ? "it" : path.startsWith("de/") ? "de" : "en")

const pages = {
  // old path: new path
  "": "/en",
  // Old home page files. Straight to /en, because / itself is only another hop to /en.
  "index.html": "/en",
  "index2.html": "/en",
  "index3.html": "/en",
  "home.html": "/en",
  // Old static pages other sites still link to (backlink audit, 31 Dec 2026): terraevita.edagricole.it, thepositive.co
  "biomasseria.html": "/it/farm",
  "tariffe.html": "/en/rooms",
  rooms: "/en/rooms",
  "it/camere": "/it/rooms",
  "fr/chambres": "/fr/rooms",
  "de/zimmer": "/de/rooms",
  "page/history": "/en/story",
  "it/pagina/la-storia": "/it/story",
  "fr/page/l-histoire": "/fr/story",
  "de/seite/geschichte": "/de/story",
  contact: "/en/contact",
  "it/contatto": "/it/contact",
  "de/kontakt": "/de/contact",
  "page/services": "/en/experiences",
  "it/pagina/servizi": "/it/experiences",
  "fr/page/services": "/fr/experiences",
  "de/seite/dienstleistungen": "/de/experiences",
  // The old gallery had no content, torretta and biomasseria were empty Italian stubs.
  "page/galleria": "/en",
  "it/pagina/galleria": "/it",
  "fr/page/galleria": "/fr",
  "de/seite/galleria": "/de",
  "room/biomasseria-lama-di-luna": "/en/whole-masseria",
  "it/camera/biomasseria-lama-di-luna": "/it/whole-masseria",
  "fr/chambre/biomasseria-lama-di-luna": "/fr/whole-masseria",
  "de/zimmer/biomasseria-lama-di-luna": "/de/whole-masseria",
  "room/camera-torretta": "/en/rooms",
  "it/camera/camera-torretta": "/it/rooms",
  "fr/chambre/camera-torretta": "/fr/rooms",
  "de/zimmer/camera-torretta": "/de/rooms",
  ...Object.fromEntries(
    Object.entries(rooms).flatMap(([slug, olds]) => olds.map((old) => [old, `/${langOf(old)}/rooms/${slug}`])),
  ),
}

// Addresses typed or linked without a language. One 308 hop straight to the English page (the default language).
// /exclusive goes straight to whole-masseria, which is where /en/exclusive ends, so it is still one hop.
const bare = [
  "weddings", "retreats", "whole-masseria", "stay", "castel-del-monte", "getting-here", "farm", "story",
  "restaurant", "experiences", "booking", "privacy",
]
const bareRedirects = [
  ...bare.map((p) => ({ source: `/${p}`, destination: `/en/${p}`, permanent: true })),
  { source: "/exclusive", destination: "/en/whole-masseria", permanent: true },
  // Google still asks for these (Search Console, 29 Dec 2026). They never had their own page here.
  { source: "/:lang(en|it|fr|de)/booking/room", destination: "/:lang/booking", permanent: true },
  { source: "/:lang(en|it|fr|de)/experiences/pets", destination: "/:lang/experiences", permanent: true },
  // page names only, never a dot: the photo files live in public/rooms/ and must not be redirected
  { source: "/rooms/:slug([a-z0-9-]+)", destination: "/en/rooms/:slug", permanent: true },
  { source: "/experiences/:slug([a-z0-9-]+)", destination: "/en/experiences/:slug", permanent: true },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // app/global-not-found.tsx: the 404 page for every address that matches no page
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      ...Object.entries(pages).map(([source, destination]) => ({
        source: `/${source}`,
        destination,
        permanent: true,
      })),
      ...bareRedirects,
    ]
  },
}

export default nextConfig
