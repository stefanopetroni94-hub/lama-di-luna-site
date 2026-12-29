import type { ReactElement } from "react"
import { picOf, type Pic } from "@/lib/pic"

/** The img with what the browser may take instead of it: avif for the first picture of a page, and on a phone no copy wider than 1600.
 *  The wrapper changes nothing on the page (globals.css, .pic). */
export function PicSources({ pic, sizes, wrap = false, children }: { pic: Pic | null; sizes?: string; wrap?: boolean; children: ReactElement }) {
  if (!wrap && !pic?.phone && !pic?.avif) return children
  const phone = "(max-width: 800px)"
  return (
    <picture className="pic">
      {pic?.avifPhone && <source type="image/avif" media={phone} srcSet={pic.avifPhone} sizes={sizes} />}
      {pic?.phone && <source type="image/webp" media={phone} srcSet={pic.phone} sizes={sizes} />}
      {pic?.avif && <source type="image/avif" srcSet={pic.avif} sizes={sizes} />}
      {children}
    </picture>
  )
}

/** A picture that fills the box it sits in (same crop as a CSS cover background: object-position is the old background-position).
 *  A real img with a true alt. `priority` is for the first picture of a page: not lazy, fetchpriority high.
 *  The browser picks a sized copy of the jpg for its screen (made by scripts/make-sizes.mjs, listed in lib/sized-images.json).
 *  `sizes` is how wide the picture is DRAWN in css pixels (a cover picture in a tall box is drawn wider than the box).
 *  A jpg with no copies (just added, or the copies could not be made) shows the jpg itself, as before.
 *  An explicit `srcSet` (the older sized picture of the rooms page) wins. */
export function Photo({
  src,
  alt,
  position,
  priority = false,
  className,
  srcSet,
  sizes,
  wide = 50,
  aspect = 0.85,
  stack = wide >= 100 ? 900 : 800,
}: {
  src: string
  alt: string
  position?: string
  priority?: boolean
  className?: string
  srcSet?: string
  sizes?: string
  /** width of the picture on a computer, in vw (a half-page picture is 50, a card of three is 34, a full-width one 100: its box is wide on a computer, nothing is scaled up) */
  wide?: number
  /** width / height of the box on a phone, used when the photo is wider than the box and the cover crop draws it bigger */
  aspect?: number
  /** screen width up to which the picture takes the full width: the breakpoint of its place in globals.css */
  stack?: number
}) {
  const pic = srcSet ? null : picOf(src)
  const set = srcSet ?? pic?.srcSet
  // How wide the browser DRAWS the picture (css px), not the box: cover scales a wide photo up to fill a tall box.
  // A hero fills the screen, so it is drawn at least as wide as the screen is tall times the photo ratio.
  // Everything else is 100vw on a phone and `wide` vw on a computer, times how much wider the photo is than its box.
  const grow = pic ? Math.min(2, Math.max(1, pic.ratio / aspect)) : 1
  const drawn =
    sizes ??
    (!pic
      ? undefined
      : /\bhero-img\b/.test(className ?? "")
        ? `max(100vw, calc(100vh * ${pic.ratio}))`
        : `(max-width: ${stack}px) ${Math.round(100 * grow)}vw, ${wide >= 100 ? wide : Math.round(wide * grow)}vw`)
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`cover-img${className ? ` ${className}` : ""}`}
      src={src}
      srcSet={set}
      sizes={drawn}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  )
  // A priority picture is always wrapped: React hands every bare eager img to the pages that prefetch it as a preload hint,
  // so each page then loaded the hero of every page its menu links to. Inside a picture it does not.
  return (
    <PicSources pic={pic} sizes={drawn} wrap={priority}>
      {img}
    </PicSources>
  )
}
