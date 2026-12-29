// Makes the small pictures the site serves and the two lists that name them.
// Run from the site folder:  node scripts/make-images.mjs
// Needs sharp, which pnpm already installs for Next.js (no new dependency).
//  1. public/rooms/hero/<name>-<width>.webp   sized copies of the big photo of each room page
//  2. public/og/<name>.jpg                    1200 x 630 share pictures, one per page picture
//  3. public/rooms/gallery/<name>.webp        1280 wide copies of the other photos of each room page
//  4. lib/room-hero-images.ts, lib/room-gallery-images.ts, lib/og-images.ts   the lists the code reads
import { createRequire } from "node:module"
import { readdirSync, mkdirSync, writeFileSync, readFileSync } from "node:fs"
import { join } from "node:path"

const require = createRequire(import.meta.url)
const sharpDir = readdirSync("node_modules/.pnpm").find((d) => d.startsWith("sharp@"))
const sharp = require(join(process.cwd(), "node_modules/.pnpm", sharpDir, "node_modules/sharp"))

// the infinity pool photo is hosted outside the repo: this is the address the site itself uses for it (IMG.wine in lib/content/experiences.ts)
const POOL_URL = "https://res.cloudinary.com/amenitiz/image/upload/w_1200,q_auto:best,f_auto,c_fill/v1748365479/bao85el3tzzrazwmnjtl.jpg"
const POOL = process.env.POOL_SOURCE || Buffer.from(await (await fetch(POOL_URL)).arrayBuffer())
const W = (f) => `/whatsapp/${f}.jpg`
const HOME_PIC = "/lamadiluna-courtyard-stars.jpg"

// crop anchor where the centre cuts a head off
// story: portrait, head sits at 23 to 45 percent of the height, so cut the window from 14 percent down
const TOP_FRAC = { story: 0.14 }

// page path (after /lang) -> picture already used on that page
const PAGES = {
  "": HOME_PIC,
  rooms: "/room-coloni.jpg",
  restaurant: W("20261013_140321_1096551306575408"),
  farm: W("20261013_182249_950122334388222"),
  story: W("20261030_075504_982971887620842"),
  experiences: W("20261028_065214_1516459033640755"),
  retreats: W("20261127_144026_951361567912638"),
  "whole-masseria": "/hero-masseria-centered.jpg",
  stay: "/pool-sunset.jpg",
  "castel-del-monte": W("20261013_154528_1242395578095023"),
  "getting-here": W("20261127_144026_951361567912638"),
  contact: HOME_PIC,
  booking: HOME_PIC,
  privacy: HOME_PIC,
  book: HOME_PIC,
  "rooms/coloni": "/rooms/coloni-1.jpg",
  "rooms/murgia": "/rooms/murgia-1.jpg",
  "rooms/family-suite": "/rooms/family-suite-4.jpg",
  "rooms/masseria": W("20261215_074928_1613064297515563"),
  "rooms/suite-deluxe-masseria": W("20261015_124756_1833059958451387"),
  "experiences/olive-harvest": W("20261028_065214_1516459033640755"),
  "experiences/cooking-class": W("20261028_070629_1807431347066448"),
  "experiences/massages": W("20261028_085225_1143956144719914"),
  "experiences/bicycle-ride": W("20261029_053110_2058236084866524"),
  "experiences/cinema-room": W("20261029_053509_1420378746847456"),
  "experiences/yoga": W("20261016_170301_1640209704278679"),
  "experiences/infinity-pool": "POOL",
  "experiences/estate-walk": W("20261029_055849_1760907208350015"),
  "experiences/golf": W("20261029_055055_2502652003555281"),
  "experiences/library": W("20261029_060653_2451806448686458"),
  "experiences/horse-riding": W("20261016_172701_1655107209547771"),
}

const stem = (src) => src.replace(/^\//, "").replace(/\.\w+$/, "").replace(/[\/]/g, "-")
const og = {}
mkdirSync("public/og", { recursive: true })
const done = new Set()
for (const [page, src] of Object.entries(PAGES)) {
  const name = src === "POOL" ? "infinity-pool" : stem(src)
  const out = `public/og/${name}.jpg`
  if (!done.has(out)) {
    done.add(out)
    const input = src === "POOL" ? POOL : join("public", src)
    let img = sharp(input).rotate()
    if (TOP_FRAC[page] !== undefined) {
      const full = await img.resize({ width: 1200 }).toBuffer({ resolveWithObject: true })
      img = sharp(full.data).extract({ left: 0, top: Math.round(full.info.height * TOP_FRAC[page]), width: 1200, height: 630 })
    } else img = img.resize(1200, 630, { fit: "cover", position: "centre" })
    await img.jpeg({ quality: 80, mozjpeg: true }).toFile(out)
  }
  og[page] = `/og/${name}.jpg`
}
writeFileSync(
  "lib/og-images.ts",
  `// Written by scripts/make-images.mjs. Page path (after /lang) to its share picture, a 1200 x 630 copy of a photo that page shows.\nexport const OG_IMAGES: Record<string, string> = ${JSON.stringify(og, null, 2)}\n`,
)

// Room hero pictures: same photo, several widths, webp.
const WIDTHS = [480, 768, 1080, 1600]
const heroes = {}
mkdirSync("public/rooms/hero", { recursive: true })
for (const [page, src] of Object.entries(PAGES)) {
  if (!page.startsWith("rooms/")) continue
  const meta = await sharp(join("public", src)).rotate().metadata()
  const widths = WIDTHS.filter((w) => w < meta.width)
  if (!widths.length || widths[widths.length - 1] < meta.width) widths.push(Math.min(meta.width, 1600))
  const base = `/rooms/hero/${stem(src)}`
  for (const w of widths) {
    await sharp(join("public", src)).rotate().resize({ width: w }).webp({ quality: 74, effort: 6 }).toFile(`public${base}-${w}.webp`)
  }
  heroes[src] = { base, widths: [...new Set(widths)], ratio: Math.round((meta.width / meta.height) * 1000) / 1000 }
}
writeFileSync(
  "lib/room-hero-images.ts",
  `// Written by scripts/make-images.mjs. Big photo of a room page to the widths of its webp copies (public/rooms/hero) and its width / height.\nexport const ROOM_HERO_IMAGES: Record<string, { base: string; widths: number[]; ratio: number }> = ${JSON.stringify(heroes, null, 2)}\n`,
)
// The other photos of the room pages (the grid under the text): one 1280 wide copy each.
const galleries = readFileSync("lib/content/rooms.ts", "utf8").match(/gallery: \[[^\]]*\]/g) ?? []
const gallery = {}
mkdirSync("public/rooms/gallery", { recursive: true })
for (const block of galleries) {
  for (const src of block.match(/"\/[^"]+\.jpg"/g).map((x) => x.slice(1, -1))) {
    if (gallery[src]) continue
    const out = `/rooms/gallery/${stem(src)}.webp`
    await sharp(join("public", src)).rotate().resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(`public${out}`)
    gallery[src] = out
  }
}
writeFileSync(
  "lib/room-gallery-images.ts",
  `// Written by scripts/make-images.mjs. Photo of a room page to its 1280 wide webp copy (public/rooms/gallery).\nexport const ROOM_GALLERY_IMAGES: Record<string, string> = ${JSON.stringify(gallery, null, 2)}\n`,
)
console.log("gallery", Object.keys(gallery).length)
console.log("og", Object.keys(og).length, "heroes", Object.keys(heroes).length)
