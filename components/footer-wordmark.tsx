"use client"

import { useLayoutEffect, useRef } from "react"
import type { Locale } from "@/lib/i18n"
import { loadGsap, prefersReducedMotion } from "@/lib/motion"

/**
 * The name at the foot of every page as a neon sign in the colours of the logo. It switches on letter by
 * letter when you reach it (as a whole word in Persian and Arabic, whose letters must stay joined), and the
 * light behind it follows the pointer.
 */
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
        let off: (() => void) | undefined
        const ctx = gsap.context(() => {
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 97%", toggleActions: "play none none reverse" } })
            .fromTo("[data-letter]", { opacity: 0.12 }, { keyframes: { opacity: [0.12, 0.9, 0.25, 1, 0.55, 1] }, duration: 0.8, ease: "none", stagger: 0.09 }, 0)
            .fromTo("[data-neon]", { opacity: 0 }, { keyframes: { opacity: [0, 0.8, 0.2, 1, 0.4, 1] }, duration: 0.8, ease: "none", stagger: 0.09 }, 0)
            .fromTo("[data-floor]", { opacity: 0, scaleX: 0.3 }, { opacity: 1, scaleX: 1, duration: 1.6, ease: "power3.out" }, 0.2)

          const light = el.querySelector<HTMLElement>("[data-light]")
          if (!light || window.matchMedia("(pointer: coarse)").matches) return
          const x = gsap.quickTo(light, "x", { duration: 0.8, ease: "power3.out" })
          const move = (e: PointerEvent) => {
            const box = el.getBoundingClientRect()
            x(e.clientX - box.left - box.width / 2)
          }
          const back = () => x(0)
          el.addEventListener("pointermove", move)
          el.addEventListener("pointerleave", back)
          off = () => {
            el.removeEventListener("pointermove", move)
            el.removeEventListener("pointerleave", back)
          }
        }, el)
        revert = () => {
          off?.()
          ctx.revert()
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
      revert?.()
    }
  }, [locale])

  const word = (mark: "data-letter" | "data-neon", className: string) =>
    parts.map((part, i) => (
      <span key={i} {...{ [mark]: "" }} className={`footer-neon inline-block pe-[0.06em] -me-[0.06em] ${className}`}>
        {part}
      </span>
    ))

  return (
    <div
      ref={ref}
      aria-hidden
      dir={latin ? "ltr" : "rtl"}
      className={`relative -mx-5 mt-2 flex select-none justify-center overflow-hidden pt-4 font-extrabold sm:-mx-10 ${
        latin
          ? "pb-7 text-[clamp(3.75rem,13vw,12.5rem)] leading-[0.95] tracking-[-0.05em]"
          : "pb-5 text-[clamp(3.75rem,11vw,10.5rem)] leading-[1.3]"
      }`}
    >
      {/* The light on the floor under the sign. */}
      <div
        data-floor
        className="absolute -bottom-[0.55em] left-1/2 h-[1.1em] w-[88%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgb(255_60_150/0.55),rgb(163_0_152/0.35)_45%,transparent)] dark:bg-[radial-gradient(closest-side,rgb(255_60_150/0.6),rgb(163_0_152/0.45)_45%,transparent)]"
      />
      <div data-light className="absolute bottom-[-0.2em] left-1/2 -ms-[1.4em] h-[1.5em] w-[2.8em] bg-[radial-gradient(closest-side,rgb(90_70_255/0.38),transparent)] dark:bg-[radial-gradient(closest-side,rgb(110_90_255/0.55),transparent)]" />
      <div className="relative">
        <div className="footer-glow absolute inset-0 flex justify-center blur-[0.13em]">{word("data-neon", "")}</div>
        <div className="relative flex justify-center">{word("data-letter", "")}</div>
      </div>
      <div className="absolute inset-x-[12%] bottom-0 h-px bg-[linear-gradient(90deg,transparent,#ff3c96,#7a5cff,transparent)]" />
    </div>
  )
}
