// A small note from any part of the site to the visit counter (components/site-stats.tsx).
export const STAT_EVENT = "ldl-stat"
export type Stat = { name: string; props?: Record<string, string | number> }

export function stat(name: string, props?: Stat["props"]) {
  window.dispatchEvent(new CustomEvent<Stat>(STAT_EVENT, { detail: { name, props } }))
}
