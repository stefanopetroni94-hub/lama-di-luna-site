/** A picture that fills the box it sits in (same crop as a CSS cover background: object-position is the old background-position).
 *  A real img with a true alt. `priority` is for the first picture of a page: not lazy, fetchpriority high. */
export function Photo({
  src,
  alt,
  position,
  priority = false,
  className,
  srcSet,
  sizes,
}: {
  src: string
  alt: string
  position?: string
  priority?: boolean
  className?: string
  srcSet?: string
  sizes?: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`cover-img${className ? ` ${className}` : ""}`}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  )
}
