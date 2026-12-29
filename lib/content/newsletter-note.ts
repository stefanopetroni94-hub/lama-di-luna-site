import type { Locale } from "@/lib/i18n"

// The line under the newsletter box: what the email is used for, how to leave, who holds the data.
// The privacy page (section "Newsletter") says the same in full. No frequency and no offer is promised.
export const newsletterNote: Record<Locale, { before: string; link: string; after: string }> = {
  en: {
    before: "Azienda Agricola Lama di Luna uses your email only to send you news from Lama di Luna. You can leave at any time by writing to info@lamadiluna.com. More in the ",
    link: "Privacy Policy",
    after: ".",
  },
  it: {
    before: "Azienda Agricola Lama di Luna usa la tua email solo per inviarti le novità di Lama di Luna. Puoi cancellarti in qualsiasi momento scrivendo a info@lamadiluna.com. Maggiori informazioni nella ",
    link: "Privacy Policy",
    after: ".",
  },
  fr: {
    before: "Azienda Agricola Lama di Luna utilise votre e-mail uniquement pour vous envoyer des nouvelles de Lama di Luna. Vous pouvez vous désinscrire à tout moment en écrivant à info@lamadiluna.com. Plus de détails dans la ",
    link: "politique de confidentialité",
    after: ".",
  },
  de: {
    before: "Azienda Agricola Lama di Luna verwendet Ihre E-Mail-Adresse nur, um Ihnen Neuigkeiten von Lama di Luna zu senden. Sie können sich jederzeit abmelden, indem Sie an info@lamadiluna.com schreiben. Mehr in der ",
    link: "Datenschutzerklärung",
    after: ".",
  },
}
