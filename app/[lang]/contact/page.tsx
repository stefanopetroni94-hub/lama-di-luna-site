import { notFound } from "next/navigation"
import { PageSchema, HomeSchema, hotelRoom } from "@/lib/schema"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { foundUs } from "@/lib/content/found-us"
import { ContactForm } from "@/components/contact-form"
import { QuickSearch } from "@/components/quick-search"
import { MapCard } from "@/components/map-card"
import { BackLink } from "@/components/back-link"
import { HOME, isLocale } from "@/lib/i18n"
import { contact } from "@/lib/content/contact"
import { book } from "@/lib/content/book"
import { home } from "@/lib/content/home"
import { castelDelMonte } from "@/lib/content/castel-del-monte"
import { gettingHere } from "@/lib/content/getting-here"
import { Scopri } from "@/components/scopri"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { TrafficLinks } from "@/components/traffic-links"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "contact")
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const c = contact[lang]
  const h = home[lang]

  return (
    <>
      <PageSchema lang={lang} path="contact" />
      <SiteNav locale={lang} variant="solid" />
      <BackLink href={`/${lang}`} label={HOME[lang]} />

      <section className="page-header">
        <h1>{c.title}</h1>
        <p>{c.intro}</p>
      </section>

      <div className="quick-search availability-placement availability-placement--contact">
        <QuickSearch labels={book[lang]} formBelow />
      </div>

      <section id="write" className="contact-section">
        <div className="contact-grid contact-grid--stacked">
          <ContactForm
            foundUs={foundUs[lang]}
            privacyHref={`/${lang}/privacy`}
            labels={{
              formEyebrow: c.formEyebrow,
              formTitle: c.formTitle,
              nameLabel: c.nameLabel,
              surnameLabel: c.surnameLabel,
              privacyLabel: c.privacyLabel,
              emailFieldLabel: c.emailFieldLabel,
              phoneFieldLabel: c.phoneFieldLabel,
              datesLabel: c.datesLabel,
              messageLabel: c.messageLabel,
              sendLabel: c.sendLabel,
              sendNote: c.sendNote,
              successMessage: c.successMessage,
            }}
          />
        </div>
      </section>

      <section className="find-us-intro find-us-intro--left">
        <div className="find-us-title">{c.findLabel}</div>
        <p>
          {h.mapText.join(" ")} {c.mapBody}
        </p>
        <div className="find-us-title">{c.directionsTitle}</div>
        <p>{c.directions}</p>
        <div className="cdm-from-link">
          <Scopri href={`/${lang}/castel-del-monte`}>{castelDelMonte[lang].linkFromContact}</Scopri>
        </div>
        <div className="cdm-from-link">
          <Scopri href={`/${lang}/getting-here`}>{gettingHere[lang].linkFromContact}</Scopri>
        </div>
      </section>

      <section className="map-wrap">
        <div className="gmap-frame">
          <iframe
            className="gmap"
            src="https://www.google.com/maps?q=Lama+di+Luna,+Andria,+Italy&z=8&output=embed"
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lama di Luna on Google Maps"
          />
        </div>
        <MapCard
          title={{ en: "Location & contact", it: "Posizione e contatti", fr: "Adresse et contact", de: "Adresse und Kontakt" }[lang]}
          address={c.addressValue}
          phone={c.phoneValue}
          email={c.emailValue}
        />
      </section>

      <TrafficLinks from="contact" lang={lang} />

      <SiteFooter locale={lang} />
    </>
  )
}
