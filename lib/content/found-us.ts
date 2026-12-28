import type { Locale } from "@/lib/i18n"

// The one optional line on the contact and retreat forms. Free text, a few words.
// It travels inside the page note of the lead (lib/send-lead.ts), so the Sheet gets no new column.
export const foundUs: Record<Locale, string> = {
  en: "How did you find us? (optional)",
  it: "Come ci hai conosciuti? (facoltativo)",
  fr: "Comment nous avez-vous connus ? (facultatif)",
  de: "Wie sind Sie auf uns aufmerksam geworden? (optional)",
}

export const FOUND_US_MAX = 80
