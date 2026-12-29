"use client"

import { CountUp } from "@/components/motion/count-up"
import { SplitHeading } from "@/components/motion/split-heading"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import { useEffect, useRef } from "react"

export function CodingVideoSection({
  eyebrow,
  title,
  subtitle,
  stats,
}: {
  eyebrow: string
  title: string
  subtitle: string
  stats: { value: string; label: string }[]
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // The frame grows to its full width as it scrolls in, while the footage inside settles back.
  useGsapScope(sectionRef, (gsap, root, isDesktop) => {
    const enter = { trigger: root, start: "top 95%", end: isDesktop ? "top 8%" : "top 35%", scrub: 0.5 }
    gsap.fromTo(
      "[data-video-frame]",
      { scale: isDesktop ? 0.72 : 0.88, y: 60 },
      { scale: 1, y: 0, ease: "none", scrollTrigger: enter },
    )
    gsap.fromTo(
      "video",
      { scale: 1.35 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
    )
    gsap.from("[data-video-stat]", {
      y: 40,
      opacity: 0,
      stagger: 0.12,
      duration: 0.9,
      ease: "power4.out",
      scrollTrigger: { trigger: "[data-video-stats]", start: "top 92%", once: true },
    })
  })

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      video.removeAttribute("autoplay")
      video.pause()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          void video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { rootMargin: "80px", threshold: 0.15 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="overflow-x-clip py-14 md:py-20">
      <div className="mx-auto max-w-[110rem] px-3 sm:px-4">
        <div
          data-video-frame
          className="relative isolate overflow-hidden rounded-[2rem] bg-[#0b0a1f] text-white shadow-[0_50px_120px_-40px_rgb(30_27_107/0.6)] will-change-transform sm:rounded-[3rem]"
        >
          <video
            ref={videoRef}
            src="/media/coding.mp4"
            aria-hidden="true"
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 -z-20 h-full w-full object-cover brightness-[0.7] saturate-150"
          />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_50%_110%,rgb(163_0_152/0.55),transparent_70%),linear-gradient(180deg,rgb(11_10_31/0.55),rgb(11_10_31/0.72))]" />

          <div className="flex flex-col items-center justify-center gap-12 px-4 py-16 text-center sm:px-8 md:min-h-[88svh] md:gap-16 md:py-24">
            <div className="mx-auto w-full max-w-5xl">
              <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
                <span className="size-2 shrink-0 animate-pulse rounded-full bg-brand-purple-light" />
                <span className="truncate">{eyebrow}</span>
              </span>
              <SplitHeading
                text={title}
                className="mt-6 text-balance text-[clamp(2.25rem,1.2rem+4.8vw,6rem)] font-bold leading-[1.02] tracking-[-0.04em] rtl:text-[clamp(2rem,1.2rem+3.6vw,4.5rem)] rtl:leading-[1.4] rtl:tracking-normal"
              />
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/80 sm:text-xl sm:leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div data-video-stats className="grid w-full max-w-4xl grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  data-video-stat
                  key={stat.label}
                  className={index > 0 ? "border-s border-white/20 px-2 sm:px-6" : "px-2 sm:px-6"}
                >
                  <CountUp value={stat.value} className="text-2xl font-bold tracking-tight sm:text-5xl md:text-6xl" />
                  <div className="mt-2 text-balance text-xs leading-snug text-white/75 sm:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
