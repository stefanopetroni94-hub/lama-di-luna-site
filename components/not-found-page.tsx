"use client"

import { usePathname } from "next/navigation"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Scopri } from "@/components/scopri"
import { HOME, isLocale, menu, type Locale } from "@/lib/i18n"

const TEXT: Record<Locale, { title: string; text: string }> = {
  en: { title: "We could not find this page", text: "The address may have changed, or it may be a typing mistake. These are good places to go next." },
  it: { title: "Non abbiamo trovato questa pagina", text: "L'indirizzo potrebbe essere cambiato, oppure c'è un errore di battitura. Ecco dove puoi andare." },
  fr: { title: "Nous n'avons pas trouvé cette page", text: "L'adresse a peut-être changé, ou il s'agit d'une faute de frappe. Voici où vous pouvez aller." },
  de: { title: "Wir haben diese Seite nicht gefunden", text: "Die Adresse hat sich vielleicht geändert, oder es ist ein Tippfehler. Hier können Sie weitergehen." },
}

// Where a lost visitor most likely wants to go.
const LINKS = ["rooms", "weddings", "whole-masseria", "retreats", "contact"]

/** The 404 page, in the language of the address when it starts with one (/it/..., /fr/...), English otherwise. */
export function NotFoundPage() {
  const first = (usePathname() || "").split("/")[1] ?? ""
  const lang: Locale = isLocale(first) ? first : "en"
  const t = TEXT[lang]
  return (
    <>
      <SiteNav locale={lang} variant="solid" hideLanguages />
      <section className="page-header">
        <h1>{t.title}</h1>
        <p>{t.text}</p>
      </section>
      <div className="rooms-cta rooms-cta--whole" style={{ flexDirection: "column", alignItems: "center", paddingBottom: "6rem" }}>
        {LINKS.map((slug) => (
          <Scopri key={slug} href={`/${lang}/${slug}`}>
            {menu[lang].find((m) => m.slug === slug)?.label ?? slug}
          </Scopri>
        ))}
        <Scopri href={`/${lang}`}>{HOME[lang]}</Scopri>
      </div>
      <SiteFooter locale={lang} />
    </>
  )
}
