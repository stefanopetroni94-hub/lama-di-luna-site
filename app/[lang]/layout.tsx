import type React from "react"
import type { Metadata, Viewport } from "next"
import { Lora } from "next/font/google"
import { notFound } from "next/navigation"
import { CookieConsent } from "@/components/cookie-consent"
import { BookingSheet } from "@/components/booking-sheet"
import { SiteStats } from "@/components/site-stats"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { isLocale, locales } from "@/lib/i18n"
import "../globals.css"

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Lama di Luna — Masseria in Puglia",
  description:
    "An 18th-century organic masseria in the heart of Puglia. Stay, taste, and take part in authentic countryside experiences.",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  // Vercel previews stay out of Google; only production is indexed.
  robots: process.env.VERCEL_ENV === "production" ? undefined : { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#fdfcf9",
}


// an address that does not start with one of the four languages is no page at all: it ends in app/global-not-found.tsx
export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  // This is the root layout, so each language page declares its own lang (Google reads it).
  return (
    <html lang={lang} className={lora.variable}>
      <body className="antialiased">
        <main>{children}</main>
        <CookieConsent locale={lang} />
        <BookingSheet locale={lang} />
        <WhatsAppButton locale={lang} />
        <SiteStats />
      </body>
    </html>
  )
}
