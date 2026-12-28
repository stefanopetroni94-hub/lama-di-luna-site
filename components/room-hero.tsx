import { preload } from "react-dom"
import { ROOM_HERO_IMAGES } from "@/lib/room-hero-images"

/** The big photo at the top of a room page. Same photo and same crop as before (cover, centred), but the browser
 *  picks a sized webp copy for its screen instead of the full camera file, and the first copy is preloaded. */
export function RoomHero({ src, label }: { src: string; label: string }) {
  const set = ROOM_HERO_IMAGES[src]
  if (!set) {
    // a photo without sized copies keeps the old way
    return <section className="room-hero" role="img" aria-label={label} style={{ backgroundImage: `url('${src}')` }} />
  }
  const srcSet = set.widths.map((w) => `${set.base}-${w}.webp ${w}w`).join(", ")
  const fallback = `${set.base}-${set.widths.includes(1080) ? 1080 : set.widths[set.widths.length - 1]}.webp`
  preload(fallback, { as: "image", imageSrcSet: srcSet, imageSizes: "100vw", fetchPriority: "high", type: "image/webp" })
  return (
    <section className="room-hero" role="img" aria-label={label}>
      <img className="room-hero-img" src={fallback} srcSet={srcSet} sizes="100vw" alt="" fetchPriority="high" decoding="async" />
    </section>
  )
}
