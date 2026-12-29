import Link from "next/link"
import { notFound } from "next/navigation"
import { altFor, roomPhotoAlt } from "@/lib/photo-alt"
import { picOf } from "@/lib/pic"
import { Photo, PicSources } from "@/components/photo"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Scopri } from "@/components/scopri"
import { FilmCredit } from "@/components/film-credit"
import { HeroVideo } from "@/components/hero-video"
import { PressStrip } from "@/components/press-strip"
import { NewsletterBlock } from "@/components/newsletter-block"
import { QuickSearch } from "@/components/quick-search"
import { chrome, isLocale } from "@/lib/i18n"
import { home } from "@/lib/content/home"
import { rooms } from "@/lib/content/rooms"
import { wholeMasseria } from "@/lib/content/whole-masseria"
import { RoomPhotos } from "@/components/room-photos"
import { book } from "@/lib/content/book"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { HomeSchema } from "@/lib/schema"

// photos in a room's gallery that are the same picture as the cover shown on the home page (under another file name),
// so they are left out of the swipe on the phone
const SAME_AS_COVER = ["/whatsapp/20261015_124906_1149838004655901.jpg"]

// two links under the experiences, to the Weddings and Retreats pages
const HOME_LINKS = {
  weddings: {
    en: { title: "Weddings at Lama di Luna", text: "Say yes in the Valley of the Moon: a whole late 1700s masseria, in exclusive, for your wedding only.", cta: "Discover our weddings", alt: "The newlyweds laughing as they leave the dovecote tower, with guests throwing rice and petals" },
    it: { title: "Matrimoni a Lama di Luna", text: "Dite sì nella Valle della Luna: un'intera masseria di fine Settecento, in esclusiva, solo per il vostro matrimonio.", cta: "Scopri i matrimoni", alt: "Gli sposi escono ridendo dalla torretta della colombaia, con gli ospiti che lanciano riso e petali" },
    fr: { title: "Mariages à Lama di Luna", text: "Dites oui dans la Vallée de la Lune : une masseria entière de la fin du XVIIIe siècle, en exclusivité, pour votre seul mariage.", cta: "Découvrir nos mariages", alt: "Les mariés sortent en riant de la tour du pigeonnier, sous une pluie de riz et de pétales" },
    de: { title: "Hochzeiten in Lama di Luna", text: "Sagen Sie Ja im Tal des Mondes: eine ganze Masseria aus dem späten 18. Jahrhundert, exklusiv, nur für Ihre Hochzeit.", cta: "Hochzeiten entdecken", alt: "Das Brautpaar verlässt lachend den Taubenturm, Gäste werfen Reis und Blütenblätter" },
  },
  retreats: {
    en: { title: "Retreats at Lama di Luna", text: "Yoga, wellness, company meetings and family gatherings: reserve the whole masseria.", cta: "Discover our retreats" },
    it: { title: "Ritiri a Lama di Luna", text: "Yoga, benessere, riunioni aziendali e di famiglia: riserva l'intera masseria.", cta: "Scopri i ritiri" },
    fr: { title: "Retraites à Lama di Luna", text: "Yoga, bien-être, réunions d'entreprise et de famille : réservez toute la masseria.", cta: "Découvrir nos retraites" },
    de: { title: "Retreats in Lama di Luna", text: "Yoga, Wellness, Firmentreffen und Familientreffen: reservieren Sie die ganze Masseria.", cta: "Retreats entdecken" },
  },
}

// One quiet passage that leads to the whole masseria page. The sentence is the one that page already says; the picture is one of its own.
const HOME_WHOLE = {
  en: { label: "The whole masseria", text: "You can reserve the whole masseria: the eleven rooms sleep up to 27 people, and the courtyard, the pool, the library, the cinema room and the refectory are for your group alone.", alt: "Guests sitting together on the lawn of the masseria" },
  it: { label: "L'intera masseria", text: "Puoi riservare l'intera masseria: le undici camere accolgono fino a 27 persone, e la corte interna, la piscina, la biblioteca, la sala cinema e il refettorio sono solo per il tuo gruppo.", alt: "Ospiti seduti insieme sul prato della masseria" },
  fr: { label: "Toute la masseria", text: "Vous pouvez réserver la masseria dans son intégralité : les onze chambres accueillent jusqu'à 27 personnes, et la cour intérieure, la piscine, la bibliothèque, la salle de cinéma et le réfectoire sont réservés à votre groupe.", alt: "Des hôtes assis ensemble sur la pelouse de la masseria" },
  de: { label: "Die ganze Masseria", text: "Sie können die Masseria komplett reservieren: Die elf Zimmer bieten Platz für bis zu 27 Personen, und der Innenhof, der Pool, die Bibliothek, der Kinoraum und das Refektorium sind nur für Ihre Gruppe da.", alt: "Gäste sitzen gemeinsam auf dem Rasen der Masseria" },
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "")
}

// the experiences photo is drawn 294 percent as wide as its box
const EXPERIENCES_SIZES = "(max-width: 900px) 294vw, 131vw"

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const c = home[lang]
  const experiencesPic = picOf(c.experiencesImg)
  const t = chrome[lang]

  return (
    <>
      <HomeSchema lang={lang} />
      <SiteNav locale={lang} variant="overlay" />

      <section className="hero hero--home">
        <Photo className="hero-img hero-img--home" priority src="/hero-masseria-centered.jpg" alt={altFor("/hero-masseria-centered.jpg", lang)} />
        <div className="hero-scroll">{t.scroll}</div>
      </section>

      <section className="statement statement--home">
        <div className="container">
          <h1>{c.statementTitle}</h1>
          <div className="statement-body">
            {c.statementBody.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <Scopri href={`/${lang}/story`}>{c.discover}</Scopri>
        </div>
      </section>

      <div className="quick-search availability-placement availability-placement--home">
        <QuickSearch labels={book[lang]} />
      </div>

      <section>
        <div className="rooms-grid">
          {c.rooms.map((room) => {
            const images = [
              room.img,
              ...(rooms[lang].list.find((r) => r.slug === room.slug)?.gallery ?? []).filter(
                (src) => src !== room.img && !SAME_AS_COVER.includes(src),
              ),
            ]
            return (
            <Link href={`/${lang}/rooms/${room.slug}`} className="room-card" key={room.name}>
              <RoomPhotos images={images} alts={images.map((src, i) => roomPhotoAlt(src, lang, room.name, i + 1))} />
              <div className="room-name">{room.name}</div>
              <p className="room-desc">{room.desc}</p>
            </Link>
            )
          })}
        </div>
        <div className="rooms-cta">
          <Scopri href={`/${lang}/rooms`}>{c.roomsCta}</Scopri>
        </div>
      </section>

      <section>
        <HeroVideo videoId="qzT1XEFQ_FM" poster="/lamadiluna-courtyard-stars.jpg" label={c.videoLabel} />
        <FilmCredit locale={lang} piece="film" />
      </section>

      <PressStrip locale={lang} />

      <section>
        <div className="text-image reverse">
          <div className="image-block image-block--zoom">
            <Photo src={c.kitchenImg} alt={altFor(c.kitchenImg, lang)} stack={900} />
          </div>
          <div className="text-block">
            <div className="room-name" style={{ marginBottom: "1rem" }}>
              <Link href={`/${lang}/restaurant`} className="title-link">
                {c.kitchenLabel}
              </Link>
            </div>
            {c.kitchenText.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <Scopri href={`/${lang}/restaurant`}>{c.kitchenCta}</Scopri>
          </div>
        </div>
      </section>

      <section>
        <div className="full-photo photo-wrap">
          <Photo src={c.fullPhoto} alt={altFor(c.fullPhoto, lang)} wide={100} />
        </div>
      </section>

      <section>
        <div className="text-image text-image--flush">
          <div className="text-block">
            <div className="room-name" style={{ marginBottom: "1rem" }}>
              <Link href={`/${lang}/experiences`} className="title-link">
                {c.experiencesLabel}
              </Link>
            </div>
            {c.experiencesText.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <Scopri href={`/${lang}/experiences`}>{c.experiencesCta}</Scopri>
          </div>
          <div className="image-block image-block--zoom">
            {/* a zoomed detail of the photo: 294 percent wide, placed like the old background (13 percent across, 64 percent down; the photo is 3:2) */}
            <PicSources pic={experiencesPic} sizes={EXPERIENCES_SIZES}>
              <img
                src={c.experiencesImg}
                srcSet={experiencesPic?.srcSet}
                sizes={EXPERIENCES_SIZES}
                alt={altFor(c.experiencesImg, lang)}
                loading="lazy"
                decoding="async"
                style={{ position: "absolute", width: "294%", maxWidth: "none", height: "auto", left: "-25.22%", top: "-36.35%" }}
              />
            </PicSources>
          </div>
        </div>
      </section>

      <section>
        <div className="text-image">
          <div className="image-block image-block--zoom">
            <Photo src="/whatsapp/20261016_172717_1032419336533992.jpg" alt={HOME_WHOLE[lang].alt} position="45% center" stack={900} />
          </div>
          <div className="text-block">
            <div className="room-name" style={{ marginBottom: "1rem" }}>
              <Link href={`/${lang}/whole-masseria`} className="title-link">
                {HOME_WHOLE[lang].label}
              </Link>
            </div>
            <p>{HOME_WHOLE[lang].text.replace(/ (?=:)/g, "\u00a0")}</p>
            <Scopri href={`/${lang}/whole-masseria`}>{wholeMasseria[lang].linkFromRooms}</Scopri>
          </div>
        </div>
      </section>

      <section className="story-split home-split">
        <div className="story-split-img photo-wrap">
          <Photo src="/whatsapp/20261015_140200_2206459426566152.jpg" alt={{ en: "Prickly pears with ripe fruit", it: "Fichi d'India con i frutti maturi", fr: "Figuiers de Barbarie aux fruits mûrs", de: "Feigenkakteen mit reifen Früchten" }[lang]} position="center 60%" />
        </div>
        <div className="story-split-img story-split-img--tilt">
          <Photo className="story-split-tilt" src="/whatsapp/20261015_132439_1101982209358279.jpg" alt={{ en: "The large sitting room with the fire lit", it: "Il grande salotto con il camino acceso", fr: "Le grand salon avec la cheminée allumée", de: "Der große Salon mit brennendem Kamin" }[lang]} position="50% 45%" />
        </div>
      </section>

      <NewsletterBlock lang={lang} />


      <SiteFooter locale={lang} />
    </>
  )
}
