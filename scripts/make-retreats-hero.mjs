// Sized webp copies of the first picture of the retreats page, made the way scripts/make-images.mjs makes the room ones.
// Run from the site folder:  node scripts/make-retreats-hero.mjs
// Writes public/retreats/hero/<name>-<width>.webp and lib/retreats-hero-images.ts.
import { createRequire } from "node:module"
import { readdirSync, mkdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const require = createRequire(import.meta.url)
const sharpDir = readdirSync("node_modules/.pnpm").find((d) => d.startsWith("sharp@"))
const sharp = require(join(process.cwd(), "node_modules/.pnpm", sharpDir, "node_modules/sharp"))

const SRC = "/whatsapp/20261127_144026_951361567912638.jpg"
const WIDTHS = [480, 768, 1080, 1600]
const meta = await sharp(join("public", SRC)).rotate().metadata()
const widths = WIDTHS.filter((w) => w < meta.width)
if (!widths.length || widths[widths.length - 1] < meta.width) widths.push(Math.min(meta.width, 1600))
const name = SRC.replace(/^\//, "").replace(/\.\w+$/, "").replace(/\//g, "-")
const base = `/retreats/hero/${name}`
mkdirSync("public/retreats/hero", { recursive: true })
for (const w of widths) {
  await sharp(join("public", SRC)).rotate().resize({ width: w }).webp({ quality: 74, effort: 6 }).toFile(`public${base}-${w}.webp`)
}
const out = { src: SRC, base, widths: [...new Set(widths)], ratio: Math.round((meta.width / meta.height) * 1000) / 1000 }
writeFileSync(
  "lib/retreats-hero-images.ts",
  `// Written by scripts/make-retreats-hero.mjs. The first picture of the retreats page and the widths of its webp copies (public/retreats/hero).\nexport const RETREATS_HERO = ${JSON.stringify(out, null, 2)}\n`,
)
console.log(out)
