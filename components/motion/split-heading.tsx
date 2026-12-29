"use client"

import { Fragment, useLayoutEffect, useRef, type Ref } from "react"
import { cn } from "@/lib/utils"
import { EASE_OUT, loadGsap, prefersReducedMotion } from "@/lib/motion"

/**
 * A heading whose words rise out of a mask when it scrolls into view.
 * Splits on spaces only: Persian and Arabic letters must stay joined.
 * The text is plain and visible in the server HTML; only headings below the fold are animated.
 */
export function SplitHeading({
  text,
  as = "h2",
  className,
  id,
  delay = 0,
}: {
  text: string
  as?: "h1" | "h2" | "h3"
  className?: string
  id?: string
  delay?: number
}) {
  const ref = useRef<HTMLElement>(null)
  // All three are HTMLHeadingElement; naming one keeps the ref type simple.
  const Tag = as as "h2"
  const words = text.split(" ")

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) return

    const inner = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"))
    const show = () => inner.forEach((w) => (w.style.transform = ""))
    inner.forEach((w) => (w.style.transform = "translateY(125%)"))

    let revert: (() => void) | undefined
    let cancelled = false
    loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        const ctx = gsap.context(() => {
          gsap.fromTo(
            inner,
            { y: 0, yPercent: 125, rotate: 5 },
            {
              yPercent: 0,
              rotate: 0,
              duration: 1.1,
              delay,
              stagger: 0.055,
              ease: EASE_OUT,
              clearProps: "transform",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          )
        }, el)
        revert = () => ctx.revert()
      })
      .catch(show)
    return () => {
      cancelled = true
      revert?.()
      show()
    }
  }, [text, delay])

  return (
    <Tag ref={ref as Ref<HTMLHeadingElement>} id={id} className={cn(className)}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="word-mask">
            <span data-word className="inline-block origin-bottom-left will-change-transform rtl:origin-bottom-right">
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  )
}
