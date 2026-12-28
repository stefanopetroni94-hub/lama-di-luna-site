// Sized webp copies of the first picture of the retreats page and of the rooms page, made the way scripts/make-images.mjs makes the room ones.
// Run from the site folder:  node scripts/make-retreats-hero.mjs
// Writes public/retreats/hero/<name>-<width>.webp, public/rooms/hero/<name>-<width>.webp and lib/retreats-hero-images.ts.
import { createRequire } from "node:module"
import { readdirSync, mkdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const require = createRequire(import.meta.url)
const sharpDir = readdirSync("node_modules/.pnpm").find((d) => d.startsWith("sharp@"))
const sharp = require(join(process.cwd(), "node_modules/.pnpm", sharpDir, "node_modules/sharp"))

const PICTURES = {
  RETREATS_HERO: { src: "/whatsapp/20261127_144026_951361567912638.jpg", dir: "/retreats/hero" },
  // the first card of the rooms page
  ROOMS_FIRST: { src: "/room-coloni.jpg", dir: "/rooms/hero" },
}
const WIDTHS = [480, 768, 1080, 1600]
let file = "// Written by scripts/make-retreats-hero.mjs. The first picture of the retreats page and of the rooms page, with the widths of their webp copies.\n"
for (const [key, { src, dir }] of Object.entries(PICTURES)) {
  const meta = await sharp(join("public", src)).rotate().metadata()
  const widths = WIDTHS.filter((w) => w < meta.width)
  if (!widths.length || widths[widths.length - 1] < meta.width) widths.push(Math.min(meta.width, 1600))
  const base = `${dir}/${src.replace(/^\//, "").replace(/\.\w+$/, "").replace(/\//g, "-")}`
  mkdirSync(`public${dir}`, { recursive: true })
  for (const w of widths) {
    await sharp(join("public", src)).rotate().resize({ width: w }).webp({ quality: 74, effort: 6 }).toFile(`public${base}-${w}.webp`)
  }
  const out = { src, base, widths: [...new Set(widths)], ratio: Math.round((meta.width / meta.height) * 1000) / 1000 }
  file += `export const ${key} = ${JSON.stringify(out, null, 2)}\n`
  console.log(key, out)
}
writeFileSync("lib/retreats-hero-images.ts", file)
