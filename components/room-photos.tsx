"use client"

import { useRef, useState } from "react"
import { Photo } from "@/components/photo"

/** The photo of a room card on the home page. The photos of the room slide sideways: with the finger on a phone, like on
 *  Instagram, and with two round arrows on a computer. Small dots under the photo show which one it is. */
export function RoomPhotos({ images, name, alts = [] }: { images: string[]; name: string; alts?: string[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const n = images.length

  // the arrows never disappear: after the last photo comes the first one again, and before the first comes the last
  const go = (step: number) => (e: React.MouseEvent) => {
    // the card is a link: the arrows must not open the room page
    e.preventDefault()
    e.stopPropagation()
    const el = track.current
    if (!el) return
    const now = Math.round(el.scrollLeft / el.clientWidth)
    const next = (now + step + n) % n
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" })
  }

  return (
    <div className="room-img-wrap room-slider-wrap">
      <div
        className="room-slider"
        ref={track}
        onScroll={() => {
          const el = track.current
          if (el && el.clientWidth) setCurrent(Math.round(el.scrollLeft / el.clientWidth))
        }}
      >
        {images.map((src, i) => (
          <div key={src} className="room-img room-slide photo-wrap">
            <Photo src={src} alt={alts[i] || `${name}, photo ${i + 1}`} />
          </div>
        ))}
      </div>
      {images.length > 1 ? (
        <>
          <button type="button" className="room-arrow room-arrow--prev" aria-label="Previous photo" onClick={go(-1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="room-arrow room-arrow--next" aria-label="Next photo" onClick={go(1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="room-dots" aria-hidden="true">
            {images.map((src, i) => (
              <span key={src} className={i === current ? "is-active" : ""} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
