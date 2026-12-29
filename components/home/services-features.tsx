"use client"

import Image from "next/image"
import Link from "@/components/transition-link"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { SplitHeading } from "@/components/motion/split-heading"
import { Tilt } from "@/components/motion/tilt"
import { Button } from "@/components/ui/button"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import type { Locale } from "@/lib/i18n"
import { SERVICE_ICONS } from "@/lib/service-icons"
import { cn } from "@/lib/utils"

type Item = {
  title: string
  desc: string
  href: string
  cta: string
}

export function ServicesFeatures({
  locale,
  title,
  subtitle,
  items,
}: {
  locale: Locale
  title: string
  subtitle: string
  items: Item[]
}) {
  const sectionRef = useRef<HTMLElement | null>(null)

  // The glass icons float through their cards at their own pace while the section scrolls by.
  useGsapScope(sectionRef, (gsap) => {
    gsap.utils.toArray<HTMLElement>("[data-service-icon]").forEach((icon, i) => {
      gsap.fromTo(
        icon,
        { y: 46, rotate: i % 2 ? -12 : 12 },
        {
          y: -34,
          rotate: i % 2 ? 6 : -6,
          ease: "none",
          scrollTrigger: { trigger: icon.closest("li"), start: "top bottom", end: "bottom top", scrub: 0.8 },
        },
      )
    })
    // The icon that faded out of the hero lands on its own card, and leaves again when you scroll back up.
    gsap.utils.toArray<HTMLElement>("[data-service-land]").forEach((icon) => {
      const card = icon.closest("li")
      gsap
        .timeline({ scrollTrigger: { trigger: card, start: "top 62%", toggleActions: "play none none reverse" } })
        .fromTo(icon, { y: -190, scale: 0.35, rotate: -50 }, { y: 0, scale: 1, rotate: 0, duration: 1.15, ease: "back.out(1.5)" }, 0)
        .fromTo(icon, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out" }, 0)
        .fromTo(card!.querySelector("[data-service-flash]"), { opacity: 0, scale: 0.3 }, { keyframes: { opacity: [0, 0.9, 0], scale: [0.3, 1, 1.5] }, duration: 1.2, ease: "power2.out" }, 0.25)
    })
  })

  return (
    <section ref={sectionRef} id="features" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid items-end gap-5 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <SplitHeading text={title} className="section-title" />
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground lg:justify-self-end">{subtitle}</p>
        </div>
        <RevealOnScroll staggerChildren className="mt-12 md:mt-16">
          <ul className="grid gap-4 md:gap-5 lg:grid-cols-12">
            {items.map((it, i) => {
              const featured = i % 4 === 0 || i % 4 === 3
              return (
                <li
                  key={it.href}
                  data-animate
                  className={cn("list-none", featured ? "lg:col-span-7" : "lg:col-span-5")}
                >
                  <Tilt
                    max={3.5}
                    light={featured ? "rgb(255 255 255 / 0.16)" : undefined}
                    className="h-full rounded-[2rem]"
                  >
                    <GlowingEffect spread={40} glow proximity={64} inactiveZone={0.01} borderWidth={3} disabled={false} />
                    <div
                      className={cn(
                        "group relative flex h-full min-h-[21rem] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] p-6 sm:p-9 lg:min-h-[25rem]",
                        featured
                          ? i % 4 === 0
                            ? "brand-panel"
                            : "brand-panel-navy"
                          : "border bg-gradient-to-br from-brand-purple/[0.07] via-card to-card dark:from-brand-purple/25",
                      )}
                    >
                      <div
                        data-service-icon
                        className={cn("pointer-events-none absolute end-5 top-6 w-32 sm:end-9 sm:top-9 sm:w-44", featured && "lg:w-52")}
                      >
                        <span aria-hidden data-service-flash className="absolute -inset-1/4 rounded-full bg-[radial-gradient(closest-side,rgb(255_120_230/0.75),transparent)] opacity-0" />
                        <div data-service-land className="relative">
                        <Image
                          src={SERVICE_ICONS[i % SERVICE_ICONS.length]}
                          alt=""
                          width={208}
                          height={180}
                          className="h-auto w-full object-contain drop-shadow-[0_24px_40px_rgb(163_0_152/0.35)] transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110"
                        />
                        </div>
                      </div>
                      <div className="mt-auto max-w-[26rem] pt-36 sm:pt-44 lg:pt-52">
                        <h3 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl rtl:leading-snug">
                          {it.title}
                        </h3>
                        <p
                          className={cn(
                            "mt-3 text-pretty text-base leading-relaxed",
                            featured ? "text-white/80" : "text-muted-foreground",
                          )}
                        >
                          {it.desc}
                        </p>
                        <Button asChild variant="outline" className="group/cta mt-6 h-11 px-6">
                          <Link href={it.href}>
                            {it.cta}
                            <span className="sr-only">
                              {locale === "fa" ? ` درباره ${it.title}` : locale === "ar" ? ` عن ${it.title}` : ` about ${it.title}`}
                            </span>
                            <ArrowRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-1 rtl:rotate-180 rtl:group-hover/cta:-translate-x-1" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </Tilt>
                </li>
              )
            })}
          </ul>
        </RevealOnScroll>
      </div>
    </section>
  )
}
