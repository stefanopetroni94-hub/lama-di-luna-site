"use client"

import Link from "next/link"
import type { Locale } from "@/lib/i18n"

// One quiet line for the dead ends of the search: no room on the dates, or more than 4 people.
// Same WhatsApp number as the round button, and the contact page.
const WHATSAPP = "https://wa.me/390883569505"

const TEXT: Record<Locale, { lead: string; wa: string; mid: string; contact: string; midBelow: string; below: string }> = {
  en: { lead: "No room on your dates, or more than 4 of you? Write to us on ", wa: "WhatsApp", mid: " or through the ", contact: "contact page", midBelow: " or with the ", below: "form below" },
  it: { lead: "Nessuna camera per le tue date, o più di 4 persone? Scrivici su ", wa: "WhatsApp", mid: " o dalla ", contact: "pagina contatti", midBelow: " o con il ", below: "modulo qui sotto" },
  fr: { lead: "Pas de chambre à vos dates, ou plus de 4 personnes\u00a0? Écrivez-nous sur ", wa: "WhatsApp", mid: " ou via la ", contact: "page contact", midBelow: " ou avec le ", below: "formulaire ci-dessous" },
  de: { lead: "Kein Zimmer zu Ihren Reisedaten frei oder mehr als 4 Personen? Schreiben Sie uns über ", wa: "WhatsApp", mid: " oder die ", contact: "Kontaktseite", midBelow: " oder das ", below: "Formular unten" },
}

type Props = {
  locale: Locale
  className?: string
  /** on the contact page itself: the words point at the form under the search */
  formBelow?: boolean
  /** runs when the guest goes to the form, so the booking sheet can close (it stays open between pages) */
  onLeave?: () => void
}

export function BookingHelp({ locale, className, formBelow, onLeave }: Props) {
  const t = TEXT[locale] ?? TEXT.en
  return (
    <p className={`booking-help${className ? ` ${className}` : ""}`}>
      {t.lead}
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
        {t.wa}
      </a>
      {formBelow ? t.midBelow : t.mid}
      <Link
        href={`/${locale}/contact#write`}
        onNavigate={() => {
          onLeave?.()
          // already on the contact page: the router does not scroll twice to the same address
          document.getElementById("write")?.scrollIntoView()
        }}
      >
        {formBelow ? t.below : t.contact}
      </Link>
      .
    </p>
  )
}

/** The last entry of the guest list: 5 or more people go to the whole masseria page, not to the engine. */
export const FIVE_OR_MORE: Record<Locale, string> = { en: "5 or more", it: "5 o più", fr: "5 ou plus", de: "5 oder mehr" }
