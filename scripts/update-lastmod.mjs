// Writes lib/lastmod.json: for every page of the sitemap, the date of the last git commit that touched
// the files the page is made of (its page file and its content file). The build has no git access, so
// this runs by hand and the result is committed:   node scripts/update-lastmod.mjs
// Commits that only change how a page is built (markup, alt text, image tags) are not a content change and are skipped:
// the ones listed below, and any commit whose message has a line "Lastmod: skip".
// A page whose files are not in git yet gets no date, and the sitemap leaves lastmod out for it.
import { execFileSync } from "node:child_process"
import { writeFileSync } from "node:fs"

const page = (dir) => `app/[lang]/${dir}/page.tsx`
const content = (name) => `lib/content/${name}.ts`

// sitemap path (after /lang, "" is the home page) -> files that make the page
const FILES = {
  "": ["app/[lang]/page.tsx", content("home")],
  rooms: [page("rooms"), content("rooms")],
  restaurant: [page("restaurant"), content("restaurant")],
  farm: [page("farm"), content("farm")],
  story: [page("story"), content("story")],
  experiences: [page("experiences"), content("experiences"), content("experience-details")],
  weddings: [page("weddings"), content("weddings"), content("wedding-gallery")],
  retreats: [page("retreats"), content("retreats"), content("retreat-form")],
  "whole-masseria": [page("whole-masseria"), content("whole-masseria"), content("retreat-form")],
  stay: [page("stay"), content("stay")],
  "castel-del-monte": [page("castel-del-monte"), content("castel-del-monte")],
  "getting-here": [page("getting-here"), content("getting-here")],
  contact: [page("contact"), content("contact")],
  booking: [page("booking"), content("book")],
  privacy: [page("privacy")],
  "rooms/*": ["app/[lang]/rooms/[slug]/page.tsx", content("rooms")],
  "experiences/*": ["app/[lang]/experiences/[slug]/page.tsx", content("experiences"), content("experience-details")],
  "shop/*": [page("shop"), "app/[lang]/shop/[slug]/page.tsx", content("shop")],
}

const SKIP = [
  "Lastmod: skip",
  "Structured data: one shared lodging entity, HotelRoom for the five rooms",
  "Main pictures as real img tags with true alt text",
  "404: global not found page for every unmatched address",
]
const skip = ["--fixed-strings", "--invert-grep", ...SKIP.map((s) => `--grep=${s}`)]

const out = {}
for (const [path, files] of Object.entries(FILES)) {
  const date = execFileSync("git", ["log", "-1", "--format=%cs", ...skip, "--", ...files], { encoding: "utf8" }).trim()
  if (date) out[path] = date
}
writeFileSync("lib/lastmod.json", JSON.stringify(out, null, 2) + "\n")
console.log(out)
