"use client"

import { useRef, type ReactNode } from "react"
import { useGsapScope } from "@/hooks/use-gsap-scope"

/** A paragraph whose words (marked by `scrubWords`) fill in one after another as the reader scrolls. */
export function ScrubText({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)

  useGsapScope(ref, (gsap, el) => {
    gsap.fromTo(
      "[data-scrub]",
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 86%", end: "bottom 52%", scrub: 0.6 },
      },
    )
  })

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  )
}
