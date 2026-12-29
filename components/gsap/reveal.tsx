"use client"

import type React from "react"

import { useLayoutEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { EASE_OUT, loadGsap, prefersReducedMotion } from "@/lib/motion"

type Props = {
  children: React.ReactNode
  y?: number
  duration?: number
  /** When true, animates each `[data-animate]` descendant, row by row as the rows scroll in. */
  staggerChildren?: boolean
  stagger?: number
  className?: string
  /**
   * Viewport line (as "top N%") the container must cross before it animates in.
   * Only the percentage is used.
   */
  start?: string
  /** @deprecated Ignored. Kept so existing call sites compile. */
  end?: string
  /** @deprecated Ignored. Reveals are always one-shot. */
  toggleActions?: string
}

function startPercent(start: string) {
  const match = /(\d+(?:\.\d+)?)%/.exec(start)
  return match ? Math.min(100, Math.max(0, Number(match[1]))) : 85
}

/**
 * Rise-and-settle reveal on scroll, driven by GSAP ScrollTrigger.
 *
 * Content is fully visible in the server HTML. Only containers that start below
 * the fold are hidden (just before first paint, in a layout effect), so above-the-fold
 * content such as a hero never waits for JavaScript. That keeps LCP fast and the page
 * readable with JavaScript disabled or for crawlers.
 */
export function RevealOnScroll({
  children,
  y = 48,
  duration = 1,
  staggerChildren = false,
  stagger = 0.09,
  className,
  start = "top 85%",
}: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const targets: HTMLElement[] = staggerChildren
      ? Array.from(el.querySelectorAll<HTMLElement>("[data-animate]"))
      : [el]
    if (targets.length === 0) return

    const line = startPercent(start)
    // Already on screen at load: leave it alone so it paints immediately.
    if (el.getBoundingClientRect().top < window.innerHeight * (line / 100)) return

    const show = () => {
      for (const target of targets) {
        target.style.opacity = ""
        target.style.transition = ""
      }
    }
    for (const target of targets) {
      target.style.opacity = "0"
      // Hover transitions on the element itself would fight the tween.
      target.style.transition = "none"
    }

    let revert: (() => void) | undefined
    let cancelled = false
    loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return
        const ctx = gsap.context(() => {
          gsap.set(targets, { y, scale: 0.97, transformOrigin: "50% 100%" })
          ScrollTrigger.batch(targets, {
            start: `top ${Math.max(line, 85)}%`,
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration,
                stagger,
                ease: EASE_OUT,
                overwrite: true,
                clearProps: "opacity,transform,transformOrigin,transition",
              }),
          })
        }, el)
        revert = () => ctx.revert()
      })
      .catch(show)

    return () => {
      cancelled = true
      revert?.()
      show()
    }
  }, [y, duration, staggerChildren, stagger, start])

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  )
}
