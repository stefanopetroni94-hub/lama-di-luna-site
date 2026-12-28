import { NewsletterForm } from "@/components/newsletter-form"
import { home } from "@/lib/content/home"
import { newsletterNote } from "@/lib/content/newsletter-note"
import type { Locale } from "@/lib/i18n"

/** The newsletter box with the words of the home page, in the language of the page. Used on the home page and, above the footer, on whole masseria, retreats and Castel del Monte. */
export function NewsletterBlock({ lang }: { lang: Locale }) {
  const c = home[lang]
  return (
    <NewsletterForm
      namePlaceholder={{ en: "Name", it: "Nome", fr: "Prénom", de: "Vorname" }[lang]}
      placeholder={c.newsletterPlaceholder}
      button={c.newsletterButton}
      consent={c.newsletterConsent}
      note={{ ...newsletterNote[lang], href: `/${lang}/privacy` }}
    />
  )
}
