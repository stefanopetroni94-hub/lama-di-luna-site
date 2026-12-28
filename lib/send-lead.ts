import { stat } from "@/lib/stat"

// Shared by the contact and newsletter forms: posts to /api/lead.
export async function sendLead(fields: Record<string, string>): Promise<boolean> {
  const ok = await post(fields)
  // only which form it was and whether it went through, never what was written
  const kind = /^(WEDDING|RETREAT|WHOLE MASSERIA) ENQUIRY/.exec(fields.message ?? "")?.[1].toLowerCase().replace(" ", "-") ?? fields.type ?? "contact"
  // the hidden field is only ever filled by a machine
  if (!fields.website) stat(ok ? "enquiry_sent" : "enquiry_failed", { kind })
  return ok
}

async function post(fields: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...fields,
        lang: document.documentElement.lang,
        page: window.location.pathname,
      }),
    })
    return res.ok
  } catch {
    return false
  }
}

const ERROR: Record<string, string> = {
  en: "Sorry, it did not send. Please write to info@lamadiluna.com",
  it: "Invio non riuscito. Scrivici a info@lamadiluna.com",
  fr: "L'envoi a échoué. Écrivez-nous à info@lamadiluna.com",
  de: "Senden fehlgeschlagen. Bitte schreiben Sie an info@lamadiluna.com",
}

export const leadError = () => ERROR[document.documentElement.lang] ?? ERROR.en
