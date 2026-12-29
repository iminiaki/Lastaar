"use client"

import { useLayoutEffect, type RefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * Runs a GSAP setup scoped to `ref` and cleans it up on unmount.
 * Skipped entirely under reduced motion, so sections must look finished without it.
 */
export function useGsapScope(
  ref: RefObject<HTMLElement | null>,
  setup: (g: typeof gsap, root: HTMLElement, isDesktop: boolean) => void | (() => void),
  deps: unknown[] = [],
) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const mm = gsap.matchMedia(root)
    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
      (ctx) => {
        if (!ctx.conditions?.motion) return
        return setup(gsap, root, Boolean(ctx.conditions.desktop))
      },
    )
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
