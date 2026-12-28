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
  // The picture is scaled to cover a box 65vh tall (80vh on a computer), so a landscape photo is drawn wider than the screen.
  // sizes follows that drawn width (same breakpoint and heights as .room-hero in globals.css), so the browser never picks a file too small.
  const sizes = `(max-width: 700px) max(100vw, calc(max(65vh, 380px) * ${set.ratio})), max(100vw, calc(max(80vh, 460px) * ${set.ratio}))`
  const srcSet = set.widths.map((w) => `${set.base}-${w}.webp ${w}w`).join(", ")
  const fallback = `${set.base}-${set.widths.includes(1080) ? 1080 : set.widths[set.widths.length - 1]}.webp`
  preload(fallback, { as: "image", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high", type: "image/webp" })
  return (
    <section className="room-hero" role="img" aria-label={label}>
      <img className="room-hero-img" src={fallback} srcSet={srcSet} sizes={sizes} alt="" fetchPriority="high" decoding="async" />
    </section>
  )
}
