"use client"

import { useState } from "react"
import { leadError, sendLead } from "@/lib/send-lead"

export function NewsletterForm({
  namePlaceholder,
  placeholder,
  button,
  consent,
  note,
}: {
  namePlaceholder: string
  placeholder: string
  button: string
  consent: string
  /** the line under the tick box: what the email is for, how to leave, who holds the data */
  note?: { before: string; link: string; after: string; href: string }
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle")

  return (
    <section className="newsletter">
      <form
        className="newsletter-form"
        onSubmit={async (e) => {
          e.preventDefault()
          const form = e.currentTarget
          const val = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? ""
          setStatus("sending")
          // the tick is its own box, and the request keeps proof of it in the existing message field: date, language, the words agreed to
          const agreed = `Newsletter consent given ${new Date().toISOString().slice(0, 10)} | ${document.documentElement.lang} | "${consent}"`
          const ok = await sendLead({ type: "newsletter", name: val("name"), email: val("email"), message: agreed, website: val("website") })
          setStatus(ok ? "done" : "error")
          if (ok) form.reset()
        }}
      >
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
        <div className="newsletter-fields">
          <input type="text" name="name" placeholder={namePlaceholder} aria-label={namePlaceholder} />
          <input type="email" name="email" placeholder={placeholder} required aria-label={placeholder} />
        </div>
        <label className="newsletter-checkbox">
          <input type="checkbox" required />
          <span>{consent}</span>
        </label>
        {note ? (
          <p className="newsletter-note">
            {note.before}
            <a href={note.href} target="_blank" rel="noopener noreferrer">
              {note.link}
            </a>
            {note.after}
          </p>
        ) : null}
        <button type="submit" disabled={status === "sending"}>{status === "done" ? "✓" : button}</button>
        {status === "error" ? <p className="newsletter-error" role="status">{leadError()}</p> : null}
      </form>
    </section>
  )
}
