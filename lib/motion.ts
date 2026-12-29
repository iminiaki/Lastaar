/** Shared helpers for the site's scroll animations. */

export const EASE_OUT = "power4.out"

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

type GsapBundle = {
  gsap: typeof import("gsap")["gsap"]
  ScrollTrigger: typeof import("gsap/ScrollTrigger")["ScrollTrigger"]
}

let bundle: Promise<GsapBundle> | null = null

/** GSAP as its own chunk, so pages whose animations all sit below the fold don't load it with the first paint. */
export function loadGsap(): Promise<GsapBundle> {
  bundle ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger)
    return { gsap, ScrollTrigger }
  })
  return bundle
}
