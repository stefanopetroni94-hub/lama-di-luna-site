import Link from "next/link"
import type { Locale } from "@/lib/i18n"
import { linksFrom } from "@/lib/traffic-pages"

/** A plain line of links to the pages of the growth engine that belong after this page. Nothing when there are none. */
export function TrafficLinks({ from, lang }: { from: string; lang: Locale }) {
  const links = linksFrom(from, lang)
  if (!links.length) return null
  return (
    <section className="exclusive-text traffic-links">
      <div className="statement-inner">
        <div className="statement-body">
          <p>
            {links.map((l, i) => (
              <span key={l.path}>
                {i > 0 ? " · " : ""}
                <Link href={`/${lang}/${l.path}`} className="title-link whole-link">
                  {l.text}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
