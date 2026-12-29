import SIZED from "./sized-images.json"

// The sized copies of a jpg (made by scripts/make-sizes.mjs before every build).
// jpg path to [content hash, width / height, 1 when there are avif copies too, ...widths]
const LIST = SIZED as unknown as Record<string, [string, number, number, ...number[]]>

// The widest copy a phone is offered. Phone screens are so dense that they would take the widest file there is,
// for a photo of which they show a third: 1600 wide is the detail the site has always aimed at on a phone.
const PHONE_MAX = 1600

export type Pic = {
  /** srcset of the webp copies, "<path> <width>w, ..." */
  srcSet: string
  /** the same without the widths over 1600, only when there are such widths */
  phone?: string
  /** srcsets of the avif copies, only for the first picture of a page */
  avif?: string
  avifPhone?: string
  /** width / height of the photo */
  ratio: number
}

/** A jpg that has no copies (not listed) returns null: the caller then shows the jpg itself, as before. */
export function picOf(src: string): Pic | null {
  const e = LIST[src]
  if (!e) return null
  const [hash, ratio, avif, ...widths] = e
  const base = `/s${src.replace(/\.\w+$/, "")}-${hash}`
  const set = (type: string, list: number[]) => list.map((w) => `${base}-${w}.${type} ${w}w`).join(", ")
  const small = widths.filter((w) => w <= PHONE_MAX)
  const wider = small.length > 0 && small.length < widths.length
  return {
    srcSet: set("webp", widths),
    phone: wider ? set("webp", small) : undefined,
    avif: avif ? set("avif", widths) : undefined,
    avifPhone: avif && wider ? set("avif", small) : undefined,
    ratio,
  }
}
