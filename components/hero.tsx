"use client"

import Link from "next/link"
import { useRef } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroIntegrations } from "@/components/hero-integrations"
import { CountUp } from "@/components/motion/count-up"
import { Magnetic } from "@/components/motion/magnetic"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import type { Locale } from "@/lib/i18n"

export function Hero({
  locale,
  eyebrow,
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  stats,
  scroll,
  baseHref = "",
}: {
  locale: Locale
  eyebrow: string
  title: string
  subtitle: string
  ctaPrimary: string
  ctaSecondary: string
  stats: { value: string; label: string }[]
  scroll: string
  baseHref?: string
}) {
  const rootRef = useRef<HTMLDivElement>(null)

  useGsapScope(rootRef, (gsap, root, isDesktop) => {
    // The H1 and subtitle are the LCP candidates: they paint straight from the server HTML
    // and are never hidden by the intro. Only the stroke under the highlighted words is drawn in.
    gsap
      .timeline({ defaults: { ease: "power4.out" } })
      .from("[data-hero-eyebrow]", { y: 24, autoAlpha: 0, duration: 0.8 })
      .from("[data-hero-ctas] > *", { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.8 }, 0.15)
      .from("[data-hero-stats] > *", { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.8 }, 0.3)
      .from("[data-hero-visual]", { y: 80, rotateX: 24, scale: 0.9, autoAlpha: 0, duration: 1.4, transformPerspective: 1100 }, 0.1)
      .fromTo("[data-hero-stroke]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 0.35)

    gsap.to("[data-hero-drift]", {
      xPercent: (i) => [14, -18, 12][i % 3],
      yPercent: (i) => [18, -12, -16][i % 3],
      scale: (i) => [1.15, 1.25, 0.9][i % 3],
      duration: (i) => 9 + i * 2,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    })
    gsap.fromTo("[data-hero-scroll]", { yPercent: -100 }, { yPercent: 200, duration: 1.8, ease: "power2.inOut", repeat: -1 })

    // Leaving the hero: the copy and the diagram drift apart at different speeds.
    const out = { trigger: root, start: "top top", end: "bottom top", scrub: true }
    gsap.to("[data-hero-copy]", { y: isDesktop ? 120 : 40, ease: "none", scrollTrigger: out })
    if (isDesktop) {
      gsap.to("[data-hero-stage]", { y: -60, rotateX: -14, scale: 0.94, transformPerspective: 1100, ease: "none", scrollTrigger: out })
    }
    gsap.to("[data-hero-glow]", { yPercent: 30, opacity: 0.3, ease: "none", scrollTrigger: out })

    if (window.matchMedia("(pointer: coarse)").matches) return
    // quickTo avoids spawning a new tween on every mousemove.
    const blobs = gsap.utils.toArray<HTMLElement>("[data-hero-blob]").map((el, i) => ({
      x: gsap.quickTo(el, "x", { duration: 1.2 + i * 0.3, ease: "power2.out" }),
      y: gsap.quickTo(el, "y", { duration: 1.2 + i * 0.3, ease: "power2.out" }),
      reach: [70, -55, 40][i % 3],
    }))
    const onMove = (e: MouseEvent) => {
      const rect = root.getBoundingClientRect()
      const rx = (e.clientX - rect.left) / rect.width - 0.5
      const ry = (e.clientY - rect.top) / rect.height - 0.5
      for (const b of blobs) {
        b.x(rx * b.reach)
        b.y(ry * b.reach)
      }
    }
    root.addEventListener("mousemove", onMove, { passive: true })
    return () => root.removeEventListener("mousemove", onMove)
  })

  // The closing words carry the promise in every language: "business", «رشد واقعی», «أعمالك».
  const words = title.split(" ")
  const accentCount = locale === "fa" ? 2 : 1
  const lead = words.slice(0, -accentCount).join(" ")
  const accent = words.slice(-accentCount).join(" ")

  return (
    <section ref={rootRef} className="relative isolate flex min-h-[100svh] items-center overflow-hidden">

      {/* ── Background layers ─────────────────────────────────── */}
      <div
        data-hero-glow
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(#000_55%,transparent)]"
      >
        <div
          className="absolute inset-0 opacity-[0.05] dark:opacity-[0.09]"
          style={{
            backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Brand light: each patch drifts on its own and leans towards the pointer. */}
        <div data-hero-blob className="absolute -top-[22rem] -start-[12rem]">
          <div data-hero-drift className="size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(163_0_152/0.34),transparent_66%)] dark:bg-[radial-gradient(circle,rgb(163_0_152/0.5),transparent_66%)]" />
        </div>
        <div data-hero-blob className="absolute -end-[14rem] top-[6rem]">
          <div data-hero-drift className="size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(58_48_220/0.26),transparent_66%)] dark:bg-[radial-gradient(circle,rgb(58_48_220/0.42),transparent_66%)]" />
        </div>
        <div data-hero-blob className="absolute -top-[14rem] start-[42%]">
          <div data-hero-drift className="size-[32rem] rounded-full bg-[radial-gradient(circle,rgb(195_89_188/0.28),transparent_66%)]" />
        </div>
      </div>

      {/* ── Main grid ─────────────────────────────────────────── */}
      <div className="container relative mx-auto grid items-center gap-14 px-4 pt-32 pb-24 lg:grid-cols-[1.12fr_1fr] lg:gap-12 lg:pt-28 lg:pb-20">

        {/* Left column — copy */}
        <div data-hero-copy className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-start">

          {/* Eyebrow badge */}
          <span
            data-hero-eyebrow
            className="inline-flex items-center gap-2 rounded-full border border-brand-purple/25 bg-brand-purple/8 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-accent dark:border-brand-purple-light/30 dark:bg-brand-purple/20"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            {eyebrow}
          </span>

          {/* Headline */}
          <h1
            data-hero-title
            className="text-balance text-[clamp(2.7rem,1.6rem+3.9vw,5.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em] rtl:text-[clamp(2.4rem,1.4rem+3.5vw,4.75rem)] rtl:leading-[1.35] rtl:tracking-normal"
          >
            {lead}{" "}
            <span className="relative inline-block whitespace-nowrap text-brand-accent">
              {accent}
              <svg
                aria-hidden
                viewBox="0 0 300 18"
                preserveAspectRatio="none"
                fill="none"
                className="absolute inset-x-0 -bottom-[0.1em] -z-10 h-[0.18em] w-full overflow-visible rtl:-scale-x-100"
              >
                <path
                  data-hero-stroke
                  d="M3 13C60 5 150 2 297 8"
                  pathLength={1}
                  strokeDasharray="1"
                  stroke="var(--brand-purple-light)"
                  strokeOpacity="0.55"
                  strokeWidth="7"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            data-hero-subtitle
            className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl lg:leading-relaxed rtl:leading-loose"
          >
            {subtitle}
          </p>

          {/* CTA buttons */}
          <div data-hero-ctas className="flex flex-col gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
            <Button asChild size="lg" className="group h-13 w-full gap-2 px-7 text-base sm:w-auto">
              <Link href={`${baseHref}/contact`}>
                {ctaPrimary}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </Button>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Button asChild size="lg" variant="outline" className="h-13 w-full px-7 text-base sm:w-auto">
                <Link href={`${baseHref}/services`}>{ctaSecondary}</Link>
              </Button>
            </Magnetic>
          </div>

          {/* Stats strip */}
          <div
            data-hero-stats
            className="mt-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-foreground/10 pt-6 sm:gap-x-10 lg:justify-start"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-0.5 lg:items-start">
                <CountUp value={s.value} className="text-3xl font-bold tracking-tight sm:text-4xl" />
                <span className="text-xs font-medium text-muted-foreground">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div data-hero-stage>
          <HeroIntegrations />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 select-none flex-col items-center gap-2 lg:flex">
        <span className="text-xs text-muted-foreground">{scroll}</span>
        <div className="h-9 w-px overflow-hidden bg-foreground/10">
          <div data-hero-scroll className="h-1/2 w-full bg-brand-purple dark:bg-brand-purple-light" />
        </div>
      </div>
    </section>
  )
}
