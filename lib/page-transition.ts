/**
 * State of the page transition: a curtain rises, the Lastaar L draws itself, the curtain lifts off the new page.
 *
 * It lives in this module, not in React, because switching language replaces the whole root layout:
 * the overlay that mounts with the new layout picks the transition up where the old one left it.
 */

/** Milliseconds. The CSS in globals.css reads the same values from the overlay's style. */
export const COVER_MS = 380
export const DRAW_MS = 760
export const REVEAL_MS = 560

export type PageTransitionState = {
  phase: "idle" | "cover" | "reveal"
  href: string
  /** performance.now() when the current phase began. */
  since: number
  /** The router has been asked for the new page. */
  pushed: boolean
}

export const IDLE: PageTransitionState = { phase: "idle", href: "", since: 0, pushed: false }

let state = IDLE
const listeners = new Set<() => void>()

export const getPageTransition = () => state

export function setPageTransition(next: PageTransitionState) {
  state = next
  listeners.forEach((listener) => listener())
}

export function subscribePageTransition(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Takes over a navigation and returns true, or returns false when the caller should navigate as usual:
 * same page (hash or filter links), another site, reduced motion, or no overlay to play it.
 */
export function startPageTransition(href: string) {
  if (listeners.size === 0) return false
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false

  const target = new URL(href, window.location.href)
  if (target.origin !== window.location.origin || target.pathname === window.location.pathname) return false

  // Already on the way somewhere: ignore the extra click.
  if (state.phase !== "cover") setPageTransition({ phase: "cover", href, since: performance.now(), pushed: false })
  return true
}
