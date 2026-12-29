import { notFound } from "next/navigation"
import Link from "next/link"
import { PageSchema, HomeSchema, hotelRoom } from "@/lib/schema"
import { roomPhotoAlt } from "@/lib/photo-alt"
import { ROOMS_FIRST } from "@/lib/retreats-hero-images"
import { Photo } from "@/components/photo"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { QuickSearch } from "@/components/quick-search"
import { rooms, type Room } from "@/lib/content/rooms"
import { book } from "@/lib/content/book"
import { BackLink } from "@/components/back-link"
import { HOME, isLocale, type Locale } from "@/lib/i18n"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { Scopri } from "@/components/scopri"
import { wholeMasseria } from "@/lib/content/whole-masseria"
import { stay } from "@/lib/content/stay"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "rooms")
}

function RoomCard({ room, c, lang, first }: { first: boolean; room: Room; c: (typeof rooms)["en"]; lang: Locale }) {
  return (
    <Link href={`/${lang}/rooms/${room.slug}`} className="room-card rooms-card">
      <div className="room-img-wrap">
        <div className="room-img photo-wrap">
          {first ? (
            // the first picture of the page: sized webp copies, not lazy
            <Photo
              priority
              src={`${ROOMS_FIRST.base}-768.webp`}
              srcSet={ROOMS_FIRST.widths.map((w) => `${ROOMS_FIRST.base}-${w}.webp ${w}w`).join(", ")}
              sizes="(max-width: 900px) 100vw, 34vw"
              alt={roomPhotoAlt(room.img, lang, room.name, 1)}
            />
          ) : (
            <Photo src={room.img} alt={roomPhotoAlt(room.img, lang, room.name, 1)} wide={34} aspect={0.8} stack={700} />
          )}
        </div>
      </div>
      <div className="room-card-name">{room.name}</div>
      <div className="room-card-meta">{room.meta}</div>
      <div className="room-card-footer">
        <div className="room-card-price">
          <small>{c.from}</small>
          {room.price} {c.perNight}
        </div>
        <span className="room-card-link">{c.viewRoom}</span>
      </div>
    </Link>
  )
}

export default async function RoomsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const c = rooms[lang]

  return (
    <>
      <PageSchema lang={lang} path="rooms" extra={rooms[lang].list.map((r) => hotelRoom(lang, r.slug)).filter((x): x is NonNullable<typeof x> => x !== null)} />
      <SiteNav locale={lang} variant="solid" />
      <BackLink href={`/${lang}`} label={HOME[lang]} />

      <div className="rooms-page">
        <section className="page-header">
          <h1>{c.title}</h1>
          <p>{c.intro}</p>
        </section>

        <div className="quick-search rooms-quick-search">
          <QuickSearch labels={book[lang]} />
        </div>

        <section className="rooms-grid">
          {c.list.map((room) => (
            <RoomCard key={room.slug} room={room} c={c} lang={lang} first={room.img === ROOMS_FIRST.src} />
          ))}
        </section>

        <div className="rooms-cta rooms-cta--whole">
          <Scopri href={`/${lang}/whole-masseria`}>{wholeMasseria[lang].linkFromRooms}</Scopri>
          <Scopri href={`/${lang}/stay`}>{stay[lang].linkFromRooms}</Scopri>
        </div>
      </div>

      <SiteFooter locale={lang} />
    </>
  )
}
