import { stat } from "@/lib/stat"
import { requestSource } from "@/lib/visit"
import { FOUND_US_MAX } from "@/lib/content/found-us"

// What the visitor typed in "How did you find us?": one short line, never a spreadsheet formula.
// Line breaks and the | that separates the parts of the note are flattened, and leading = + - @ are dropped.
export function cleanFound(v: string) {
  return v
    .replace(/[\u0000-\u001f\u007f|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[=+\-@\s]+/, "")
    .slice(0, FOUND_US_MAX)
}

// Shared by the contact and newsletter forms: posts to /api/lead.
export async function sendLead(all: Record<string, string>): Promise<boolean> {
  // "found" is the optional "How did you find us?" line: it goes inside the page note, not as a field of its own
  const { found = "", ...fields } = all
  // only which form it was, never what was written
  const kind = /^(WEDDING|RETREAT|WHOLE MASSERIA) ENQUIRY/.exec(fields.message ?? "")?.[1].toLowerCase().replace(" ", "-") ?? fields.type ?? "contact"
  const ok = await post(fields, kind, cleanFound(found))
  // the hidden field is only ever filled by a machine
  if (!fields.website) stat(ok ? "enquiry_sent" : "enquiry_failed", { kind })
  return ok
}

// The page column of the family's sheet: the page, the type of request and where it came from.
// The email does not show it. The wedding form stays as Agostino made it: page only.
function pageNote(kind: string, found: string) {
  const page = window.location.pathname
  if (kind === "wedding" || kind === "newsletter") return page
  return [page, `type: ${kind}`, found ? `found us: ${found}` : "", requestSource()].filter(Boolean).join(" | ")
}

async function post(fields: Record<string, string>, kind: string, found: string): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...fields,
        lang: document.documentElement.lang,
        page: pageNote(kind, found),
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
