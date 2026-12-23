import type { Locale } from "@/lib/i18n"

type Piece = "film" | "kitchen"

const LEAD: Record<Piece, Record<Locale, string>> = {
  film: { en: "Film by", it: "Film di", fr: "Film réalisé par", de: "Film von" },
  kitchen: { en: "Video by", it: "Video di", fr: "Vidéo réalisée par", de: "Video von" },
}

const HREF = {
  film: "https://cleancapture.co.uk/",
  kitchen: "https://cleancapture.co.uk/food-restaurant-video-production",
}

export function FilmCredit({ locale, piece }: { locale: Locale; piece: Piece }) {
  return (
    <p className="film-credit">
      {LEAD[piece][locale]}{" "}
      <a href={HREF[piece]} target="_blank" rel="noopener">
        Clean Capture
      </a>
    </p>
  )
}
