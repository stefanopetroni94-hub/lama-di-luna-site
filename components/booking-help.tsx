import Link from "next/link"
import type { Locale } from "@/lib/i18n"

// One quiet line for the dead ends of the search: no room on the dates, or more than 4 people.
// Same WhatsApp number as the round button, and the contact page.
const WHATSAPP = "https://wa.me/390883569505"

const TEXT: Record<Locale, { lead: string; wa: string; mid: string; contact: string; end: string }> = {
  en: { lead: "No room on your dates, or more than 4 of you? Write to us on ", wa: "WhatsApp", mid: " or through the ", contact: "contact page", end: "." },
  it: { lead: "Nessuna camera per le tue date, o siete più di 4? Scrivici su ", wa: "WhatsApp", mid: " o dalla ", contact: "pagina contatti", end: "." },
  fr: { lead: "Pas de chambre à vos dates, ou plus de 4 personnes ? Écrivez-nous sur ", wa: "WhatsApp", mid: " ou via la ", contact: "page contact", end: "." },
  de: { lead: "Kein Zimmer zu Ihren Daten, oder mehr als 4 Personen? Schreiben Sie uns über ", wa: "WhatsApp", mid: " oder die ", contact: "Kontaktseite", end: "." },
}

export function BookingHelp({ locale, className }: { locale: Locale; className?: string }) {
  const t = TEXT[locale] ?? TEXT.en
  return (
    <p className={`booking-help${className ? ` ${className}` : ""}`}>
      {t.lead}
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
        {t.wa}
      </a>
      {t.mid}
      <Link href={`/${locale}/contact`}>{t.contact}</Link>
      {t.end}
    </p>
  )
}

/** The last entry of the guest list: 5 or more people go to the whole masseria page, not to the engine. */
export const FIVE_OR_MORE: Record<Locale, string> = { en: "5 or more", it: "5 o più", fr: "5 ou plus", de: "5 oder mehr" }
