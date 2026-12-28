// Writes lib/lastmod.json: for every page of the sitemap, the date of the last git commit that touched
// the files the page is made of (its page file and its content file). The build has no git access, so
// this runs by hand and the result is committed:   node scripts/update-lastmod.mjs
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
  contact: [page("contact"), content("contact")],
  booking: [page("booking"), content("book")],
  privacy: [page("privacy")],
  "rooms/*": ["app/[lang]/rooms/[slug]/page.tsx", content("rooms")],
  "experiences/*": ["app/[lang]/experiences/[slug]/page.tsx", content("experiences"), content("experience-details")],
  "shop/*": [page("shop"), "app/[lang]/shop/[slug]/page.tsx", content("shop")],
}

const out = {}
for (const [path, files] of Object.entries(FILES)) {
  const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], { encoding: "utf8" }).trim()
  if (date) out[path] = date
}
writeFileSync("lib/lastmod.json", JSON.stringify(out, null, 2) + "\n")
console.log(out)
