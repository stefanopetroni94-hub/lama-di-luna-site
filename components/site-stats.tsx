"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { OPEN_BOOKING_EVENT } from "@/components/booking-sheet"
import { engineUrl } from "@/lib/booking"
import { STAT_EVENT, type Stat } from "@/lib/stat"

// Counts visits without cookies and without personal details. Nothing is stored on the visitor's device:
// the visit number lives only while the page is open. Refusing "Statistics" in the cookie panel switches it off.
// Everything goes to our own address, ld.lamadiluna.com, and never what a visitor types.
const ENDPOINT = "https://ld.lamadiluna.com/e"
const CONSENT_KEY = "ldl-cookie-consent"
const STAFF_KEY = "ldl-staff"
const STAFF_WORD = "murgia-7f3k9"

const ENGINE_STEPS: Record<string, string> = {
  view_item_list: "booking_rooms_seen",
  add_to_cart: "booking_room_chosen",
  begin_checkout: "booking_checkout",
  purchase: "booking_paid",
}

type Landing = { v: string; r: string; u: { s: string; m: string; c: string } }
let landing: Landing | null = null
let load = 0

// Only the name of the site someone came from, never the full address.
function cameFrom() {
  try {
    const u = new URL(document.referrer)
    return `${u.protocol}//${u.hostname}/`
  } catch {
    return ""
  }
}

function visit(): Landing {
  if (landing) return landing
  const q = new URLSearchParams(window.location.search)
  const id = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, "0")).join("")
  landing = {
    v: id,
    r: cameFrom(),
    u: { s: q.get("utm_source") ?? "", m: q.get("utm_medium") ?? "", c: q.get("utm_campaign") ?? "" },
  }
  return landing
}

function read(key: string) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function allowed() {
  if (window.location.hostname !== "www.lamadiluna.com" || navigator.webdriver) return false
  try {
    const choice = JSON.parse(read(CONSENT_KEY) ?? "null")
    return !(choice && choice.statistics === false)
  } catch {
    return true
  }
}

function send(name: string, props?: Stat["props"], path = window.location.pathname) {
  try {
    if (!allowed()) return
    const body = JSON.stringify({ n: name, p: path, d: props, s: read(STAFF_KEY) ? 1 : 0, ...visit() })
    if (!navigator.sendBeacon?.(ENDPOINT, body)) {
      void fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => {})
    }
  } catch {
    // counting must never disturb the page
  }
}

const nightsBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)

function formKind(form: Element | null) {
  if (!form) return null
  if (form.querySelector("#wd-more")) return "wedding"
  if (form.querySelector("#rt-more")) return "retreat"
  if (form.querySelector("#wm-more")) return "whole-masseria"
  if (form.querySelector("#message")) return "contact"
  return null
}

export function SiteStats() {
  const pathname = usePathname()
  const started = useRef(new Set<string>())

  // Each page: seen, 10 seconds of attention, half read, read to the end, time spent.
  useEffect(() => {
    // ?staff=<the word above> marks this device as ours, ?staff=0 undoes it, so our own visits are left out of the numbers.
    const staff = new URLSearchParams(window.location.search).get("staff")
    try {
      if (staff === STAFF_WORD) window.localStorage.setItem(STAFF_KEY, "1")
      if (staff === "0") window.localStorage.removeItem(STAFF_KEY)
    } catch {}

    send("pageview", { load: ++load })

    const here = window.location.pathname
    let secs = 0
    let left = false
    const reached = new Set<number>()
    const tick = window.setInterval(() => {
      if (document.visibilityState !== "visible") return
      secs += 1
      if (secs === 10) send("engaged", undefined, here)
    }, 1000)
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight
      if (room < 200) return
      const pct = (window.scrollY / room) * 100
      for (const mark of [50, 90]) {
        if (pct >= mark && !reached.has(mark)) {
          reached.add(mark)
          send("scroll", { pct: mark }, here)
        }
      }
    }
    const leave = () => {
      if (left) return
      left = true
      send("leave", { secs }, here)
    }
    const onHide = () => {
      if (document.visibilityState === "hidden") leave()
      else left = false
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    document.addEventListener("visibilitychange", onHide)
    window.addEventListener("pagehide", leave) // Safari on iPhone, tab closed
    return () => {
      leave()
      window.clearInterval(tick)
      window.removeEventListener("scroll", onScroll)
      document.removeEventListener("visibilitychange", onHide)
      window.removeEventListener("pagehide", leave)
    }
  }, [pathname])

  // Clicks, forms and the booking engine, once for the whole site.
  useEffect(() => {
    const engineOrigin = new URL(engineUrl()).origin

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!a) return
      const href = a.href
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) send("contact_click", { kind: "whatsapp" })
      else if (href.startsWith("tel:")) send("contact_click", { kind: "phone" })
      else if (href.startsWith("mailto:")) send("contact_click", { kind: "email" })
      else if (/^https?:/.test(href) && a.hostname !== window.location.hostname) send("out_click", { to: a.hostname })
    }
    const onFocus = (e: FocusEvent) => {
      const kind = formKind((e.target as Element | null)?.closest?.("form") ?? null)
      const key = `${kind} ${window.location.pathname}`
      if (!kind || started.current.has(key)) return
      started.current.add(key)
      send("enquiry_start", { kind })
    }
    const onBooking = (e: Event) => {
      const stay = (e as CustomEvent<{ start_date?: string; end_date?: string; adults?: string } | undefined>).detail
      if (!stay?.start_date || !stay.end_date) return send("booking_open")
      const today = new Date().toISOString().slice(0, 10)
      send("booking_open", {
        nights: nightsBetween(stay.start_date, stay.end_date),
        lead: nightsBetween(today, stay.start_date),
        adults: Number(stay.adults) || 2,
      })
    }
    const onStat = (e: Event) => {
      const { name, props } = (e as CustomEvent<Stat>).detail
      send(name, props)
    }
    // The booking engine tells the page around it about each step (Amenitiz article 674383).
    const onEngine = (e: MessageEvent) => {
      if (e.origin !== engineOrigin || e.data?.source !== "amenitiz-booking-engine") return
      const key = String(e.data.event ?? e.data.name ?? e.data.type ?? "")
      if (!Object.hasOwn(ENGINE_STEPS, key)) return
      const step = ENGINE_STEPS[key]
      const box = e.data.ecommerce ?? e.data.data?.ecommerce ?? e.data.data ?? e.data.payload ?? e.data
      if (step !== "booking_paid") return send(step)
      send(step, {
        id: String(box?.transaction_id ?? ""),
        value: Number(box?.value) || 0,
        currency: String(box?.currency ?? ""),
        nights: Number(box?.nights) || 0,
      })
    }

    // counting must never disturb the page
    const safe = <T,>(f: (e: T) => void) => (e: T) => {
      try {
        f(e)
      } catch {}
    }
    const click = safe(onClick)
    const engine = safe(onEngine)
    document.addEventListener("click", click, true)
    document.addEventListener("focusin", onFocus)
    window.addEventListener(OPEN_BOOKING_EVENT, onBooking)
    window.addEventListener(STAT_EVENT, onStat)
    window.addEventListener("message", engine)
    return () => {
      document.removeEventListener("click", click, true)
      document.removeEventListener("focusin", onFocus)
      window.removeEventListener(OPEN_BOOKING_EVENT, onBooking)
      window.removeEventListener(STAT_EVENT, onStat)
      window.removeEventListener("message", engine)
    }
  }, [])

  return null
}
