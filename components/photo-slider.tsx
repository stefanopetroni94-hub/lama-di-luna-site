"use client"

import { PicSources } from "@/components/photo"
import { picOf } from "@/lib/pic"
import { useEffect, useState } from "react"

type Photo = { src: string; alt: string; position?: string }

/** Two photos side by side, each half of the page. Round arrows move through the photos and they also change by themselves.
 *  The left half shows photo n and the right half photo n+1, so five photos make five different pairs.
 *  The photos are real images with a description, so Google can read them. The right half repeats the same photos,
 *  so it is hidden from screen readers and search engines (empty description). */
export function PhotoSlider({
  photos,
  label,
  prevLabel,
  nextLabel,
  interval = 4000,
}: {
  photos: Photo[]
  label: string
  prevLabel: string
  nextLabel: string
  interval?: number
}) {
  const n = photos.length
  const [index, setIndex] = useState(0)

  // changes by itself; a click on an arrow restarts the countdown
  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i + 1) % n), interval)
    return () => clearTimeout(id)
  }, [index, n, interval])

  const go = (step: number) => setIndex((i) => (i + step + n) % n)

  return (
    <div className="story-split photo-slider" role="group" aria-roledescription="carousel" aria-label={label}>
      {[0, 1].map((slot) => (
        <div className="story-split-img photo-slider-half" key={slot} aria-hidden={slot === 1 ? true : undefined}>
          {photos.map((p, i) => (
            <div key={p.src} className={`crossfade-layer${(index + slot) % n === i ? " is-active" : ""}`}>
              <SliderImg src={p.src} alt={slot === 0 ? p.alt : ""} position={p.position} />
            </div>
          ))}
        </div>
      ))}
      <button type="button" className="photo-slider-arrow photo-slider-arrow--prev" aria-label={prevLabel} onClick={() => go(-1)}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button type="button" className="photo-slider-arrow photo-slider-arrow--next" aria-label={nextLabel} onClick={() => go(1)}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

/** One slide: the same picture as before (fills the half, cover), with sized webp copies when the jpg has them. */
function SliderImg({ src, alt, position }: { src: string; alt: string; position?: string }) {
  const pic = picOf(src)
  // a half is the full width on a phone and half the page on a computer; a landscape photo in a square-ish box is drawn wider than the box
  const grow = pic ? Math.min(2, Math.max(1, pic.ratio)) : 1
  const sizes = pic ? `(max-width: 800px) ${Math.round(100 * grow)}vw, ${Math.round(50 * grow)}vw` : undefined
  return (
    <PicSources pic={pic} sizes={sizes}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        srcSet={pic?.srcSet}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: position ?? "center", color: "transparent" }}
      />
    </PicSources>
  )
}
