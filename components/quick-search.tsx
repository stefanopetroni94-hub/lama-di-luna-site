"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BookingHelp, FIVE_OR_MORE } from "@/components/booking-help"
import { OPEN_BOOKING_EVENT } from "@/components/booking-sheet"
import { firstBookableDay } from "@/lib/booking"
import { isLocale } from "@/lib/i18n"

type Labels = {
  checkIn: string
  checkOut: string
  guests: string
  guestsValue: string
  addDate: string
  searchCta: string
}

// yyyy-mm-dd in local time, the format <input type="date"> uses
function isoDay(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${m}-${day}`
}

function nextDay(iso: string, days = 1) {
  const [y, m, d] = iso.split("-").map(Number)
  return isoDay(new Date(y, m - 1, d + days))
}

/** formBelow: the contact page, where the quiet line points at the form under the search */
export function QuickSearch({ labels, formBelow }: { labels: Labels; formBelow?: boolean }) {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [adults, setAdults] = useState("2")
  const params = useParams<{ lang?: string }>()
  const router = useRouter()
  const locale = isLocale(params?.lang ?? "") ? (params.lang as "en" | "it" | "fr" | "de") : "en"
  // the pickers start on today, or on the first open day while today is before it. Read in the browser:
  // these pages are built ahead, so a day written at build time would stay in the page and go stale
  const [today, setToday] = useState<string>()
  useEffect(() => setToday(firstBookableDay(isoDay(new Date()))), [])

  return (
    <>
    <form
      className="qs-card"
      onSubmit={(e) => {
        e.preventDefault()
        // 5 or more people: the whole masseria page, not the engine (it takes up to 4 here)
        if (adults === "5+") return router.push(`/${locale}/whole-masseria`)
        const valid = !!checkIn && !!checkOut && checkOut > checkIn
        window.dispatchEvent(
          new CustomEvent(OPEN_BOOKING_EVENT, {
            detail: valid ? { start_date: checkIn, end_date: checkOut, adults } : undefined,
          })
        )
      }}
    >
      <div className="qs-field">
        <label htmlFor="qs-checkin">{labels.checkIn}</label>
        <input
          id="qs-checkin"
          type="date"
          min={today}
          className={`val${checkIn ? "" : " placeholder"}`}
          value={checkIn}
          onChange={(e) => {
            const v = e.target.value
            setCheckIn(v)
            // the search opens on 2 nights: check out follows check in by 2 nights, one night can still be chosen by hand
            // and an emptied check in empties check out
            setCheckOut(v ? nextDay(v, 2) : "")
          }}
        />
      </div>
      <div className="qs-field">
        <label htmlFor="qs-checkout">{labels.checkOut}</label>
        <input
          id="qs-checkout"
          type="date"
          min={checkIn ? nextDay(checkIn) : today}
          className={`val${checkOut ? "" : " placeholder"}`}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>
      <div className="qs-field">
        <label htmlFor="qs-guests">{labels.guests}</label>
        <select id="qs-guests" className="val" value={adults} onChange={(e) => setAdults(e.target.value)}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5+">{FIVE_OR_MORE[locale]}</option>
        </select>
      </div>
      <button type="submit" className="qs-submit">
        {labels.searchCta}
      </button>
    </form>
    <BookingHelp locale={locale} formBelow={formBelow} />
    </>
  )
}
