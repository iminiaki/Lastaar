"use client"

import Link from "next/link"
import { Fragment, useMemo, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import { motion, useMotionValueEvent, useSpring, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import { HeroTiles } from "@/components/hero-tiles"
import { HeroTunnel, TUNNEL_START } from "@/components/hero-tunnel"
import { CountUp } from "@/components/motion/count-up"
import { Magnetic } from "@/components/motion/magnetic"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe"
import type { Locale } from "@/lib/i18n"

/** A headline word that rises out of its line as the page paints. */
function HeroWord({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="word-mask">
      <span className="hero-word" style={{ "--d": `${delay}s` } as CSSProperties}>
        {children}
      </span>
    </span>
  )
}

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

  const reduced = useReducedMotionSafe()
  const tunnel = useMemo(() => ({ ...TUNNEL_START }), [])
  // Where the pointer is, -1 to 1. Every layer reads it and moves by its own depth.
  const x = useSpring(0, { stiffness: 60, damping: 18 })
  const y = useSpring(0, { stiffness: 60, damping: 18 })
  const copyX = useTransform(x, (v) => v * 10)
  const copyY = useTransform(y, (v) => v * 8)
  useMotionValueEvent(x, "change", (v) => void (tunnel.x = v))
  useMotionValueEvent(y, "change", (v) => void (tunnel.y = -v))

  const look = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return
    x.set((e.clientX / window.innerWidth) * 2 - 1)
    y.set((e.clientY / window.innerHeight) * 2 - 1)
  }

  // The copy arrives with CSS (.hero-word, .hero-in in globals.css) from the first paint, before this runs.
  useGsapScope(rootRef, (gsap, root, isDesktop) => {
    // The layers close in around the headline, then keep drifting towards the viewer.
    const zoom = { intro: TUNNEL_START.zoom, out: 1 }
    const turn = { intro: TUNNEL_START.turn, out: 0 }
    const travel = { drift: 0, out: 0 }
    const apply = () => {
      tunnel.zoom = zoom.intro * zoom.out
      tunnel.turn = turn.intro + turn.out
      tunnel.travel = travel.drift + travel.out
    }
    gsap.ticker.add(apply)
    gsap.to(zoom, { intro: 1, duration: 2.2, ease: "expo.out" })
    gsap.to(turn, { intro: 0, duration: 2.8, ease: "expo.out" })
    gsap.to(travel, { drift: "+=100", duration: 700, ease: "none", repeat: -1 })
    gsap.fromTo("[data-hero-scroll]", { yPercent: -100 }, { yPercent: 200, duration: 1.8, ease: "power2.inOut", repeat: -1 })

    // Scrolling flies through the tunnel: the nearest things pass first, and only the open centre is left.
    const out = gsap.timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: { trigger: root, start: "top top", end: isDesktop ? "bottom bottom" : "bottom top", scrub: 0.6 },
    })
    out
      .to(zoom, { out: isDesktop ? 8 : 2.6, ease: "power2.in" }, 0)
      .to(turn, { out: 0.7 }, 0)
      .to(travel, { out: 1.5 }, 0)
      .to("[data-hero-more]", { opacity: 0, duration: 0.15 }, 0)
    gsap.utils.toArray<HTMLElement>("[data-hero-tile]").forEach((el) => {
      const depth = Number(el.dataset.heroTile)
      const box = el.getBoundingClientRect()
      const from = box.left + box.width / 2 - window.innerWidth / 2
      const up = box.top + box.height / 2 - window.innerHeight / 2
      out.to(el.querySelector("[data-fly]"), { x: from * depth * 0.9, y: up * depth * 0.9, scale: 1 + depth, rotate: depth * 14, duration: 0.8, ease: "power1.in" }, 0)
    })
    if (isDesktop) out.to("[data-hero-copy]", { scale: 1.5, ease: "power2.in", duration: 0.75 }, 0)
      .to("[data-hero-copy]", { opacity: 0, duration: 0.25 }, 0.32)
      .set("[data-hero-copy]", { pointerEvents: "none" }, 0.55)

    return () => gsap.ticker.remove(apply)
  })

  // The closing words carry the promise in every language: "business", «رشد واقعی», «أعمالك».
  const words = title.split(" ")
  const accentCount = locale === "fa" ? 2 : 1
  const lead = words.slice(0, -accentCount)
  const accent = words.slice(-accentCount)

  return (
    <section ref={rootRef} onPointerMove={look} className="hero-track relative isolate">
      <div className="hero-screen relative flex min-h-[100svh] items-center overflow-hidden">
        <HeroTunnel state={tunnel} still={reduced} className="absolute inset-0 -z-10 size-full" />

        <motion.div style={{ x: copyX, y: copyY }} className="container relative mx-auto px-4 pt-44 pb-32 lg:pt-24 lg:pb-16">
        <div data-hero-copy className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center lg:gap-[min(1.5rem,2.6svh)]">

          {/* Eyebrow badge */}
          <span
            data-hero-eyebrow
            style={{ "--d": "0.05s" } as CSSProperties}
            className="hero-in inline-flex items-center gap-2 rounded-full border border-brand-purple/25 bg-brand-purple/8 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-accent dark:border-brand-purple-light/30 dark:bg-brand-purple/20"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            {eyebrow}
          </span>

          {/* Headline */}
          <h1
            data-hero-title
            className="text-balance text-[clamp(2.7rem,1.6rem+3.9vw,5.5rem)] lg:text-[min(1rem+4.9vw,6.5rem,12svh)] lg:rtl:text-[min(1rem+4.6vw,6rem,11.5svh)] font-extrabold leading-[1.02] tracking-[-0.04em] rtl:text-[clamp(2.4rem,1.4rem+3.5vw,4.75rem)] rtl:leading-[1.35] rtl:tracking-normal"
          >
            {lead.map((word, i) => (
              <Fragment key={i}>
                <HeroWord delay={i * 0.07}>{word}</HeroWord>{" "}
              </Fragment>
            ))}
            <span className="relative inline-block whitespace-nowrap text-brand-accent">
              {accent.map((word, i) => (
                <Fragment key={i}>
                  <HeroWord delay={(lead.length + i) * 0.07}>{word}</HeroWord>
                  {i < accent.length - 1 ? " " : null}
                </Fragment>
              ))}
              <svg
                aria-hidden
                viewBox="0 0 300 18"
                preserveAspectRatio="none"
                fill="none"
                className="absolute inset-x-0 -bottom-[0.1em] -z-10 h-[0.18em] w-full overflow-visible rtl:-scale-x-100"
              >
                <path
                  className="hero-stroke"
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
            className="max-w-2xl text-pretty text-base leading-relaxed text-foreground/75 sm:text-lg lg:text-xl lg:leading-relaxed rtl:leading-loose"
          >
            {subtitle}
          </p>

          {/* CTA buttons */}
          <div data-hero-ctas style={{ "--d": "0.45s" } as CSSProperties} className="hero-in flex flex-col gap-3 sm:flex-row">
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
            style={{ "--d": "0.6s" } as CSSProperties}
            className="hero-in mt-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-foreground/10 pt-6 sm:gap-x-10"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-0.5">
                <CountUp value={s.value} className="text-3xl font-bold tracking-tight sm:text-4xl" />
                <span className="text-xs font-medium text-foreground/70">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        </motion.div>

        <HeroTiles x={x} y={y} />

      {/* Scroll indicator */}
      <div data-hero-more className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 select-none flex-col items-center gap-2 lg:flex [@media(max-height:720px)]:hidden">
        <span className="text-xs font-medium text-foreground/70">{scroll}</span>
        <div className="h-9 w-px overflow-hidden bg-foreground/10">
          <div data-hero-scroll className="h-1/2 w-full bg-brand-purple dark:bg-brand-purple-light" />
        </div>
      </div>
      </div>
    </section>
  )
}
