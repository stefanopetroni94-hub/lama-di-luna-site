import { LazyPic } from "@/components/lazy-pic"
import { notFound } from "next/navigation"
import { BackLink } from "@/components/back-link"
import { PageSchema, HomeSchema, hotelRoom } from "@/lib/schema"
import { roomPhotoAlt } from "@/lib/photo-alt"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { QuickSearch } from "@/components/quick-search"
import { RoomHero } from "@/components/room-hero"
import { ROOM_GALLERY_IMAGES } from "@/lib/room-gallery-images"
import { rooms } from "@/lib/content/rooms"
import { wholeMasseria } from "@/lib/content/whole-masseria"
import { Scopri } from "@/components/scopri"
import { book } from "@/lib/content/book"
import { isLocale, locales, menu } from "@/lib/i18n"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

// only the real rooms exist; any other slug is a 404 (app/global-not-found.tsx)
export const dynamicParams = false
export function generateStaticParams() {
  return locales.flatMap((lang) => rooms[lang].list.map((r) => ({ lang, slug: r.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  if (!isLocale(lang)) return {}
  const room = rooms[lang].list.find((r) => r.slug === slug)
  return pageMetadata(lang, `rooms/${slug}`, room?.name)
}

// Every room has a fireplace and opens onto the inner courtyard. The two lines are added to the facts of a room
// when its own list does not already say it, so all the rooms say the same things.
const COMMON = {
  en: ["Open fireplace", "Opens onto the inner courtyard"],
  it: ["Camino aperto", "Si affaccia sulla corte interna"],
  fr: ["Cheminée ouverte", "Donne sur la cour intérieure"],
  de: ["Offener Kamin", "Zum Innenhof gelegen"],
}

function commonDetails(details: string[], lang: "en" | "it" | "fr" | "de") {
  const has = (re: RegExp) => details.some((d) => re.test(d))
  return [
    has(/fireplace|camino|cheminée|kamin/i) ? null : COMMON[lang][0],
    has(/courtyard|corte|\bcour\b|innenhof/i) ? null : COMMON[lang][1],
  ].filter((x): x is string => x !== null)
}

// The grid photos come as 1280 wide webp copies (same photo, same crop), not as the big camera files.
const galleryUrl = (src: string) => ROOM_GALLERY_IMAGES[src] ?? src

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await params
  if (!isLocale(lang)) notFound()
  const c = rooms[lang]
  const room = c.list.find((r) => r.slug === slug)
  if (!room) notFound()

  // First photo is the big hero, the next five go below as 2 + 1 + 2.
  const [hero, ...rest] = room.gallery
  const rows: string[][] = []
  let taken = 0
  for (const size of [2, 1, 2]) {
    const row = rest.slice(taken, taken + size)
    if (row.length) rows.push(row)
    taken += size
  }

  return (
    <>
      <PageSchema lang={lang} path={`rooms/${slug}`} name={room.name} extra={[hotelRoom(lang, slug)].filter((x): x is NonNullable<typeof x> => x !== null)} />
      <SiteNav locale={lang} variant="overlay" />
      <BackLink href={`/${lang}/rooms`} label={menu[lang].find((m) => m.slug === "rooms")?.label ?? menu[lang][1].label} tone="light" />

      <RoomHero src={hero ?? room.img} label={roomPhotoAlt(hero ?? room.img, lang, room.name, 1)} />

      <article className="room-detail room-detail--hero">
        <header className="room-detail-header">
          <h1>{room.name}</h1>

          <div className="room-detail-body">
            <div className="room-detail-copy">
              <p>{room.description.join(" ")}</p>
            </div>
            <aside className="room-detail-aside">
              <div className="room-detail-facts">
                <ul>
                  {[...room.details, ...commonDetails(room.details, lang)].map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="quick-search room-quick-search">
            <QuickSearch labels={book[lang]} />
          </div>
        </header>

        <section className="room-rows" aria-label={`${room.name} gallery`}>
          {rows.flatMap((row, r) =>
            row.map((src, i) => {
              const tilted = src.includes("124829_2560467817806327")
              const cls = `room-rows-img${row.length === 1 ? " room-rows-img--wide" : ""}${tilted ? " room-rows-img--tilt" : ""}`
              return (
                <div key={`${r}-${i}`} className={cls}>
                  <LazyPic className={tilted ? "room-rows-pic room-rows-tilt" : "room-rows-pic"} src={galleryUrl(src)} alt={roomPhotoAlt(src, lang, room.name, room.gallery.indexOf(src) + 1)} />
                </div>
              )
            })
          )}
        </section>

        <div className="rooms-cta rooms-cta--whole">
          <Scopri href={`/${lang}/whole-masseria`}>{wholeMasseria[lang].linkFromRooms}</Scopri>
        </div>
      </article>

      <SiteFooter locale={lang} />
    </>
  )
}
