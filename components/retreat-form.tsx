"use client"

import { useState } from "react"
import { track } from "@vercel/analytics"
import { leadError, sendLead } from "@/lib/send-lead"
import { FOUND_US_MAX } from "@/lib/content/found-us"
import { CustomSelect } from "@/components/custom-select"
import { retreatForm, type RetreatFormLabels } from "@/lib/content/retreat-form"

// The choices are always sent in English (the value of each option), whatever language the visitor sees,
// so the emails that arrive are all written the same way.
const EN = retreatForm.en

/** Enquiry to reserve the whole masseria (retreats, company meetings, family gatherings). Same way of sending as the
 *  wedding form: /api/lead, with a "RETREAT ENQUIRY" line at the top of the message ("WHOLE MASSERIA ENQUIRY" on the whole masseria page). */
export function RetreatForm({
  privacyHref,
  labels,
  foundUs,
  kind = "retreat",
}: {
  privacyHref: string
  /** the optional "How did you find us?" line, in the language of the page */
  foundUs: string
  labels: RetreatFormLabels
  /** "whole-masseria" is the form of the whole masseria page: one choice about the gathering instead of the two retreat choices. */
  kind?: "retreat" | "whole-masseria"
}) {
  const whole = kind === "whole-masseria"
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  return (
    <form
      className="contact-form wd-form"
      onSubmit={async (e) => {
        e.preventDefault()
        const form = e.currentTarget
        const val = (id: string) => (form.elements.namedItem(id) as HTMLInputElement | null)?.value.trim() ?? ""
        const choices = whole
          ? [`Type of gathering: ${val("occasion") || "-"}`]
          : [`Type of stay: ${val("type") || "-"}`, `Type of retreat: ${val("retreat") || "-"}`]
        const message = [
          `${whole ? "WHOLE MASSERIA" : "RETREAT"} ENQUIRY | ${val("names")} | ${val("date")}`,
          "",
          `Name: ${val("names")}`,
          `Country: ${val("country")}`,
          `Preferred dates or period: ${val("date")}`,
          `Number of guests: ${val("guests")}`,
          ...choices,
          `Language of the page: ${document.documentElement.lang}`,
          "",
          val("more") || "(no further notes)",
        ].join("\n")
        setStatus("sending")
        const ok = await sendLead({
          type: "contact",
          name: val("names"),
          surname: "",
          email: val("email"),
          message,
          found: val("found"),
          website: val("website"),
        })
        setStatus(ok ? "sent" : "error")
        if (ok) {
          track(whole ? "whole_masseria_enquiry" : "retreat_enquiry")
          form.reset()
        }
      }}
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <div className="wd-form-grid">
        <input className="line-input" name="names" type="text" placeholder={labels.names} aria-label={labels.names} required />
        <input className="line-input" name="email" type="email" placeholder={labels.email} aria-label={labels.email} required />
        <input className="line-input" name="country" type="text" placeholder={labels.country} aria-label={labels.country} required />
        <input className="line-input" name="date" type="text" placeholder={labels.date} aria-label={labels.date} required />
        {/* the name of each choice is written inside the field, like the other fields; a click opens the list */}
        <CustomSelect
          name="guests"
          label={labels.guestsLabel}
          required
          options={labels.guests.map((o, i) => ({ value: EN.guests[i], label: o }))}
        />
        {whole ? (
          <CustomSelect
            name="occasion"
            label={labels.occasionLabel}
            options={labels.occasions.map((o, i) => ({ value: EN.occasions[i], label: o }))}
          />
        ) : (
          <>
            <CustomSelect name="type" label={labels.typeLabel} options={labels.types.map((o, i) => ({ value: EN.types[i], label: o }))} />
            <CustomSelect
              name="retreat"
              label={labels.retreatLabel}
              options={labels.retreats.map((o, i) => ({ value: EN.retreats[i], label: o }))}
            />
          </>
        )}
        <div className="field field--wide">
          <label htmlFor={whole ? "wm-more" : "rt-more"}>{labels.more}</label>
          <textarea className="box-input" id={whole ? "wm-more" : "rt-more"} name="more" rows={6} />
        </div>
        <div className="field--wide">
          <input
            className="line-input"
            name="found"
            type="text"
            maxLength={FOUND_US_MAX}
            autoComplete="off"
            placeholder={foundUs}
            aria-label={foundUs}
            style={{ width: "100%" }}
          />
        </div>
      </div>
      <label className="privacy-check">
        <input type="checkbox" name="privacy" value="accepted" required />
        <span>
          {labels.privacyBefore}
          <a href={privacyHref} target="_blank" rel="noopener noreferrer">
            {labels.privacyLink}
          </a>
          {labels.privacyAfter}
        </span>
      </label>
      <div className="submit">
        <button type="submit" className="submit-btn" disabled={status === "sending"}>
          {labels.button}
        </button>
        {status === "sent" || status === "error" ? (
          <div className="submit-note" role="status" aria-live="polite">
            {status === "sent" ? labels.success : leadError()}
          </div>
        ) : null}
      </div>
    </form>
  )
}
