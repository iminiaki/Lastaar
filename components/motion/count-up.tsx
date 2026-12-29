"use client"

import { useLayoutEffect, useRef } from "react"
import { loadGsap, prefersReducedMotion } from "@/lib/motion"

const FA = "۰۱۲۳۴۵۶۷۸۹"

/**
 * Counts a stat such as "60+", "۵٫۰" or "100%" up to its value when it comes into view, keeping its digits
 * (Latin or Persian), decimals and signs. Values with more than one number, such as "24/7", stay still.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const persian = /[۰-۹]/.test(value)
    const latin = value.replace(/[۰-۹]/g, (d) => String(FA.indexOf(d)))
    const parts = latin.match(/^(\D*)(\d+)(?:([.٫])(\d+))?(\D*)$/)
    if (!parts) return
    const [, before, whole, sep = "", decimals = "", after] = parts
    const target = Number(`${whole}.${decimals || 0}`)
    const print = (n: number) => {
      const [w, d] = n.toFixed(decimals.length).split(".")
      const text = `${before}${w}${d ? sep + d : ""}${after}`
      el.textContent = persian ? text.replace(/\d/g, (c) => FA[Number(c)]) : text
    }

    let revert: (() => void) | undefined
    let cancelled = false
    void loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        const state = { n: 0 }
        const ctx = gsap.context(() => {
          gsap.to(state, {
            n: target,
            duration: 1.8,
            ease: "power3.out",
            onUpdate: () => print(state.n),
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          })
        })
        revert = () => ctx.revert()
      })
      .catch(() => {})
    return () => {
      cancelled = true
      revert?.()
      el.textContent = value
    }
  }, [value])

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
    </span>
  )
}
