// How this visit began. It lives only while the page is open, nothing is stored on the visitor's device.
// Used by the visit counter (components/site-stats.tsx) and by the request forms (lib/send-lead.ts).
const CONSENT_KEY = "ldl-cookie-consent"

type Landing = { v: string; r: string; u: { s: string; m: string; c: string } }
let landing: Landing | null = null
let firstPage = ""

// Only the name of the site someone came from, never the full address.
function cameFrom() {
  try {
    const u = new URL(document.referrer)
    return `${u.protocol}//${u.hostname}/`
  } catch {
    return ""
  }
}

export function visit(): Landing {
  if (landing) return landing
  const q = new URLSearchParams(window.location.search)
  const id = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, "0")).join("")
  firstPage = window.location.pathname
  landing = {
    v: id,
    r: cameFrom(),
    u: { s: q.get("utm_source") ?? "", m: q.get("utm_medium") ?? "", c: q.get("utm_campaign") ?? "" },
  }
  return landing
}

/** False once the visitor has refused "Statistics" in the cookie panel. */
export function statisticsAllowed() {
  try {
    const choice = JSON.parse(window.localStorage.getItem(CONSENT_KEY) ?? "null")
    return !(choice && choice.statistics === false)
  } catch {
    return true
  }
}

// A campaign tag, short, and never an email address.
const tag = (v: string) => (/@|%40/.test(v) ? "" : v.replace(/[\s|]+/g, " ").trim().slice(0, 40))

/** Where a request came from, in a few words. Empty when Statistics is refused or anything goes wrong. */
export function requestSource() {
  try {
    if (!statisticsAllowed()) return ""
    const { r, u } = visit()
    const tags = [u.s, u.m, u.c].map(tag).filter(Boolean).join(" / ")
    const from = r ? new URL(r).hostname.slice(0, 60) : "direct or unknown"
    return `from: ${from}${tags ? ` | tag: ${tags}` : ""} | first page: ${firstPage.slice(0, 60)}`
  } catch {
    return ""
  }
}
