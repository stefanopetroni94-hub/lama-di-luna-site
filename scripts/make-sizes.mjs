// Makes the small webp copies the site serves for every jpg in public/, and the list that names them.
// Runs by itself before every build and dev start (package.json), so a new or swapped jpg needs nothing by hand.
//   node scripts/make-sizes.mjs
//  - public/s/<path>-<hash>-<width>.webp   copies from 480 to 2560 wide (only widths below the original, plus the original width up to 2560)
//  - public/s/<path>-<hash>-<width>.avif   the same, a third lighter, only for the first picture of a page (it decides how fast the page feels)
//  - lib/sized-images.json                 jpg path to [content hash, width / height, avif 0 or 1, ...widths]; read by lib/pic.ts
// Both are ignored by git: a local build leaves the tree clean, and lib/sized-images.d.ts lets tsc run before the first build.
// The hash is in the file name: a swapped photo with the same name gets new copies, the old ones are removed, a browser never keeps a stale one.
// Copies are kept in .next/cache/lama-sizes (survives the live build sync), so a build only encodes what is new.
// The jpg itself is never touched or removed: old addresses, share pictures (public/og) and Google keep using it.
// A jpg that cannot be read, or whose copies would not be smaller, is left out of the list: the page then shows the jpg as before.
// This script never fails the build: whatever goes wrong, the list only names copies that exist on disk.
import { createRequire } from "node:module"
import { createHash } from "node:crypto"
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, statSync, rmSync, renameSync } from "node:fs"
import { join, dirname } from "node:path"

const LADDER = [480, 768, 1100, 1400, 1600, 1920, 2560]
const QUALITY = 74
const AVIF_QUALITY = 50 // measured: same error against the original as webp 74
// folders whose pictures are not page pictures: share pictures, the older sized copies, the shop (offline), our own output
const SKIP = ["public/og/", "public/s/", "public/rooms/hero/", "public/rooms/gallery/", "public/retreats/hero/", "public/shop/"]
// the hash also covers these settings: change the widths or the quality and every copy is made again
const SETTINGS = JSON.stringify([LADDER, QUALITY, AVIF_QUALITY])
const OUT = "public/s"
const CACHE = ".next/cache/lama-sizes"
const LIST = "lib/sized-images.json"

const require = createRequire(import.meta.url)
function loadSharp() {
  try {
    return require(join(process.cwd(), "node_modules/sharp"))
  } catch {}
  try {
    const d = readdirSync("node_modules/.pnpm").find((x) => x.startsWith("sharp@"))
    return require(join(process.cwd(), "node_modules/.pnpm", d, "node_modules/sharp"))
  } catch {}
  return null
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))

// a file is only trusted when it is there and not empty
const whole = (f) => {
  try {
    return statSync(f).size > 0
  } catch {
    return false
  }
}

// Written under another name and renamed when complete: a build killed halfway never leaves half a picture under the real name.
const complete = async (f, write) => {
  mkdirSync(dirname(f), { recursive: true })
  const part = `${f}.${process.pid}.part`
  try {
    await write(part)
    renameSync(part, f)
  } finally {
    rmSync(part, { force: true })
  }
}

// The first picture of each page: the src of every <Photo priority> in app/, and the hero of every page of the growth engine.
// One that is missed here still has its webp copies.
function firstPictures() {
  const found = new Set()
  const read = (dir, ext) => walk(dir).filter((f) => ext.test(f)).map((f) => readFileSync(f, "utf8"))
  for (const text of read("app", /\.tsx$/))
    for (const [tag] of text.matchAll(/<Photo\b[^>]*>/g)) if (/\bpriority\b/.test(tag)) found.add(tag.match(/\bsrc="([^"]+)"/)?.[1])
  for (const text of read("lib", /\.json$/)) for (const m of text.matchAll(/"hero"\s*:\s*"([^"]+)"/g)) found.add(m[1])
  return found
}

const widthsFor = (w) => {
  const out = LADDER.filter((x) => x < w)
  if (!out.length || out[out.length - 1] < w) out.push(Math.min(w, LADDER[LADDER.length - 1]))
  return [...new Set(out)]
}

// Whatever breaks, the build goes on and the list is emptied: every picture then shows its jpg, as before this script existed.
process.on("uncaughtException", (e) => {
  console.warn(`make-sizes: stopped (${e?.message ?? e}), pictures stay as jpg`)
  try {
    writeFileSync(LIST, "{}\n")
  } catch {}
  process.exit(0)
})

const t0 = Date.now()
const sharp = loadSharp()
if (!sharp) console.warn("make-sizes: sharp not found, only the copies already on disk are listed")
const sources = walk("public").filter((f) => /\.jpe?g$/i.test(f) && !SKIP.some((s) => f.startsWith(s)))
const list = {}
const wanted = new Set()
let made = 0
let cached = 0
let kept = 0
let skipped = 0

const firsts = firstPictures()

for (const file of sources) {
  const url = "/" + file.slice("public/".length)
  try {
    const buf = readFileSync(file)
    const hash = createHash("sha1").update(buf).update(SETTINGS).digest("hex").slice(0, 8)
    const base = `${OUT}/${url.slice(1).replace(/\.\w+$/, "")}-${hash}`
    const types = firsts.has(url) ? ["webp", "avif"] : ["webp"]
    const files = (widths) => types.flatMap((t) => widths.map((w) => `${base}-${w}.${t}`))
    // does everything for this exact picture already exist? (the list is not trusted, the disk is)
    let widths
    let ratio
    const known = knownList()[url]
    if (known && known[0] === hash && files(known.slice(3)).every(whole)) {
      widths = known.slice(3)
      ratio = known[1]
      kept++
    } else {
      if (!sharp) continue
      const meta = await sharp(buf, { failOn: "none" }).metadata()
      const sideways = (meta.orientation ?? 1) >= 5
      const W = sideways ? meta.height : meta.width
      const H = sideways ? meta.width : meta.height
      if (!W || !H || W < 200) {
        skipped++
        continue
      }
      widths = widthsFor(W)
      ratio = Math.round((W / H) * 1000) / 1000
      for (const type of types)
        for (const w of widths) {
          const out = `${base}-${w}.${type}`
          if (whole(out)) continue
          const c = `${CACHE}/${hash}-${w}.${type}`
          if (whole(c)) {
            await complete(out, (part) => copyFileSync(c, part))
            cached++
            continue
          }
          const pic = sharp(buf, { failOn: "none" }).rotate().resize({ width: w, withoutEnlargement: true })
          const sized = type === "avif" ? pic.avif({ quality: AVIF_QUALITY, effort: 4 }) : pic.webp({ quality: QUALITY, effort: 5 })
          await complete(out, (part) => sized.toFile(part))
          await complete(c, (part) => copyFileSync(out, part))
          made++
        }
      // copies that are not clearly smaller than the jpg are no use: leave this picture out
      const biggest = statSync(`${base}-${widths[widths.length - 1]}.webp`).size
      if (biggest >= buf.length * 0.9) {
        for (const f of files(widths)) rmSync(f, { force: true })
        skipped++
        continue
      }
    }
    list[url] = [hash, ratio, types.includes("avif") ? 1 : 0, ...widths]
    for (const f of files(widths)) wanted.add(f)
  } catch (e) {
    skipped++
    console.warn(`make-sizes: ${file} left as it is (${e.message})`)
  }
}

// copies of pictures that changed or went away
if (existsSync(OUT)) {
  for (const f of walk(OUT)) if (!wanted.has(f)) rmSync(f, { force: true })
}
const text = JSON.stringify(Object.fromEntries(Object.entries(list).sort(([a], [b]) => (a < b ? -1 : 1)))) + "\n"
let current = ""
try {
  current = readFileSync(LIST, "utf8")
} catch {}
if (current !== text) writeFileSync(LIST, text)
console.log(`make-sizes: ${Object.keys(list).length} pictures listed, ${made} made, ${cached} from cache, ${kept} already there, ${skipped} left as jpg, ${((Date.now() - t0) / 1000).toFixed(1)} s`)

function knownList() {
  if (knownList.v) return knownList.v
  try {
    knownList.v = JSON.parse(readFileSync(LIST, "utf8"))
  } catch {
    knownList.v = {}
  }
  return knownList.v
}
