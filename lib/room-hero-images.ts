// Written by scripts/make-images.mjs. Big photo of a room page to the widths of its webp copies (public/rooms/hero).
export const ROOM_HERO_IMAGES: Record<string, { base: string; widths: number[] }> = {
  "/rooms/coloni-1.jpg": {
    "base": "/rooms/hero/rooms-coloni-1",
    "widths": [
      480,
      768,
      1080,
      1238
    ]
  },
  "/rooms/murgia-1.jpg": {
    "base": "/rooms/hero/rooms-murgia-1",
    "widths": [
      480,
      768,
      1080,
      1600
    ]
  },
  "/rooms/family-suite-4.jpg": {
    "base": "/rooms/hero/rooms-family-suite-4",
    "widths": [
      480,
      768,
      1080,
      1600
    ]
  },
  "/whatsapp/20261215_074928_1613064297515563.jpg": {
    "base": "/rooms/hero/whatsapp-20261215_074928_1613064297515563",
    "widths": [
      480,
      768,
      1080,
      1600
    ]
  },
  "/whatsapp/20261015_124756_1833059958451387.jpg": {
    "base": "/rooms/hero/whatsapp-20261015_124756_1833059958451387",
    "widths": [
      480,
      768,
      1080,
      1600
    ]
  }
}
