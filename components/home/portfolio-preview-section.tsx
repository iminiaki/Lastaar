"use client"

import Link from "next/link"
import { Children, useEffect, useLayoutEffect, useRef, type ReactNode } from "react"
import gsap from "gsap"
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import { ArrowRight } from "lucide-react"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { Magnetic } from "@/components/motion/magnetic"
import { SplitHeading } from "@/components/motion/split-heading"
import { Button } from "@/components/ui/button"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import { isRTL, type Locale } from "@/lib/i18n"

type Props = {
  locale: Locale
  title: string
  subtitle: string
  viewAll: string
  baseHref: string
  children: ReactNode
}

export function PortfolioPreviewSection({ locale, title, subtitle, viewAll, baseHref, children }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const rtl = isRTL(locale)
  const slideCount = Children.count(children)
  const reduced = useReducedMotion()
  const rawProgress = useMotionValue(0)
  const smoothProgress = useSpring(rawProgress, { stiffness: 220, damping: 32 })

  // How far along the row is, and a small parallax of each picture inside its frame.
  useEffect(() => {
    const row = scrollRef.current
    if (!row) return
    const images = Array.from(row.querySelectorAll<HTMLElement>("[data-portfolio-image]"))
    let frame = 0
    const update = () => {
      frame = 0
      const max = row.scrollWidth - row.clientWidth
      const visible = row.scrollWidth > 0 ? row.clientWidth / row.scrollWidth : 1
      rawProgress.set(visible + (max > 0 ? Math.abs(row.scrollLeft) / max : 0) * (1 - visible))
      if (reduced) return
      const { left, width } = row.getBoundingClientRect()
      const centers = images.map((img) => {
        const r = img.parentElement!.getBoundingClientRect()
        return (r.left + r.width / 2 - left) / width - 0.5
      })
      images.forEach((img, i) => (img.style.translate = `${Math.max(-1, Math.min(1, centers[i])) * -7}% 0`))
    }
    const request = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    row.addEventListener("scroll", request, { passive: true })
    window.addEventListener("resize", request)
    return () => {
      cancelAnimationFrame(frame)
      row.removeEventListener("scroll", request)
      window.removeEventListener("resize", request)
    }
  }, [slideCount, reduced, rawProgress])

  // Mouse drag with a throw: let go and the row glides on, then settles on the nearest project.
  useLayoutEffect(() => {
    const row = scrollRef.current
    if (!row) return
    let active = false
    let moved = false
    let startX = 0
    let startScroll = 0
    let lastX = 0
    let lastT = 0
    let speed = 0
    let glide: gsap.core.Tween | undefined

    const free = (on: boolean) => {
      row.style.scrollSnapType = on ? "none" : ""
    }
    const onDown = (e: MouseEvent) => {
      if (e.button !== 0) return
      glide?.kill()
      active = true
      moved = false
      speed = 0
      startX = lastX = e.pageX
      lastT = e.timeStamp
      startScroll = row.scrollLeft
    }
    const onMove = (e: MouseEvent) => {
      if (!active) return
      const walk = e.pageX - startX
      if (!moved && Math.abs(walk) < 6) return
      if (!moved) {
        moved = true
        free(true)
        row.classList.add("cursor-grabbing")
      }
      e.preventDefault()
      const dt = Math.max(1, e.timeStamp - lastT)
      speed = speed * 0.6 + ((e.pageX - lastX) / dt) * 0.4
      lastX = e.pageX
      lastT = e.timeStamp
      row.scrollLeft = startScroll - walk
    }
    const onUp = (e: MouseEvent) => {
      if (!active) return
      active = false
      row.classList.remove("cursor-grabbing")
      if (!moved) return
      if (e.timeStamp - lastT > 80) speed = 0
      const wanted = row.scrollLeft - speed * 260
      const rowBox = row.getBoundingClientRect()
      const edge = parseFloat(getComputedStyle(row).paddingInlineStart) || 0
      const stops = (Array.from(row.children) as HTMLElement[]).map((slide) => {
        const box = slide.getBoundingClientRect()
        return row.scrollLeft + (rtl ? box.right - rowBox.right + edge : box.left - rowBox.left - edge)
      })
      const max = row.scrollWidth - row.clientWidth
      const [lo, hi] = rtl ? [-max, 0] : [0, max]
      const target = gsap.utils.clamp(lo, hi, gsap.utils.snap(stops, wanted))
      glide = gsap.to(row, {
        scrollLeft: target,
        duration: reduced ? 0 : 0.9,
        ease: "power3.out",
        onComplete: () => free(false),
      })
    }
    const onClick = (e: MouseEvent) => {
      if (!moved) return
      e.preventDefault()
      e.stopPropagation()
      moved = false
    }
    const noGhost = (e: DragEvent) => e.preventDefault()

    row.addEventListener("mousedown", onDown)
    row.addEventListener("click", onClick, true)
    row.addEventListener("dragstart", noGhost)
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
    return () => {
      glide?.kill()
      row.removeEventListener("mousedown", onDown)
      row.removeEventListener("click", onClick, true)
      row.removeEventListener("dragstart", noGhost)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
  }, [rtl, reduced, slideCount])

  // The projects slide in from the side, each frame opening as it arrives.
  useGsapScope(
    sectionRef,
    (g) => {
      const slides = g.utils.toArray<HTMLElement>("[data-portfolio-slide]").slice(0, 4)
      g.timeline({ scrollTrigger: { trigger: scrollRef.current, start: "top 84%", once: true }, defaults: { ease: "power4.out" } })
        .from(slides, { x: rtl ? -260 : 260, opacity: 0, duration: 1.3, stagger: 0.1, clearProps: "transform,opacity" })
        .from(
          slides.map((s) => s.querySelector("[data-portfolio-frame]")).filter(Boolean),
          { clipPath: "inset(16% 12% 16% 12% round 2rem)", duration: 1.3, stagger: 0.1, clearProps: "clipPath" },
          0,
        )
    },
    [slideCount, rtl],
  )

  return (
    <section ref={sectionRef} className="overflow-x-clip py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SplitHeading text={title} className="section-title" />
            <RevealOnScroll>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">{subtitle}</p>
            </RevealOnScroll>
          </div>
          <Magnetic className="shrink-0">
            <Button asChild variant="outline" size="lg" className="group h-12 px-6">
              <Link href={`${baseHref}/portfolio`}>
                {viewAll}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </Button>
          </Magnetic>
        </div>
      </div>

      <div
        ref={scrollRef}
        dir={rtl ? "rtl" : "ltr"}
        className="bleed-row mt-10 flex cursor-grab touch-pan-x touch-pan-y snap-x snap-mandatory select-none gap-4 overflow-x-auto overscroll-x-contain pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:mt-14 md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child, index) => (
          <div key={index} data-portfolio-slide className="w-[84%] max-w-[36rem] shrink-0 snap-start sm:w-[60%] lg:w-[42%]">
            {child}
          </div>
        ))}
      </div>

      {/* Position indicator only: every project is reachable by swiping, dragging, or tabbing through the cards. */}
      <div aria-hidden className="container mx-auto mt-8 px-4">
        <div className="h-0.5 overflow-hidden rounded-full bg-border">
          <motion.div
            className="h-full origin-left rounded-full bg-brand-purple rtl:origin-right dark:bg-brand-purple-light"
            style={{ scaleX: smoothProgress }}
          />
        </div>
      </div>
    </section>
  )
}
