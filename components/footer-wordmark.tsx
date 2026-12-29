"use client"

import { useLayoutEffect, useRef } from "react"
import type { Locale } from "@/lib/i18n"
import { loadGsap, prefersReducedMotion } from "@/lib/motion"

/** The name in full width at the foot of every page, rising letter by letter with the scroll (whole word in Persian and Arabic). */
export function FooterWordmark({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null)
  const latin = locale === "en"
  const parts = latin ? Array.from("Lastaar") : ["لستار"]

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let revert: (() => void) | undefined
    let cancelled = false
    void loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        const ctx = gsap.context(() => {
          gsap.fromTo(
            "[data-letter]",
            { yPercent: 105 },
            {
              yPercent: 0,
              stagger: 0.06,
              duration: 1.3,
              ease: "power4.out",
              scrollTrigger: { trigger: el, start: "top 96%", toggleActions: "play none none reverse" },
            },
          )
        }, el)
        revert = () => ctx.revert()
      })
      .catch(() => {})
    return () => {
      cancelled = true
      revert?.()
    }
  }, [locale])

  return (
    <div
      ref={ref}
      aria-hidden
      dir={latin ? "ltr" : "rtl"}
      className={
        latin
          ? "mt-8 flex select-none justify-center overflow-hidden text-[clamp(5rem,23vw,23rem)] font-extrabold leading-[0.95] tracking-[-0.06em]"
          : "mt-4 flex select-none justify-center overflow-hidden text-[clamp(6rem,24vw,24rem)] font-extrabold leading-[1.35]"
      }
    >
      {parts.map((part, i) => (
        <span
          key={i}
          data-letter
          className="inline-block bg-gradient-to-b from-brand-purple to-brand-navy bg-clip-text pe-[0.06em] -me-[0.06em] text-transparent dark:from-brand-purple-light dark:to-brand-purple/40"
        >
          {part}
        </span>
      ))}
    </div>
  )
}
