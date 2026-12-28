"use client"

import { useEffect, useRef, useState } from "react"

// A picture that only starts to load when it is about one screen height from view,
// so the first picture of the page does not share the line with the ones far below.
// Until then the img holds an empty pixel: with no src at all the browser would write the alt text on the page.
// Without script the plain img inside noscript shows it.
const EMPTY = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

export function LazyPic({ src, className, alt = "" }: { src: string; className?: string; alt?: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") {
      setOn(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true)
          io.disconnect()
        }
      },
      { rootMargin: "300px 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={ref} className={className} src={on ? src : EMPTY} alt={alt} decoding="async" />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={className} src={src} alt={alt} />
      </noscript>
    </>
  )
}
