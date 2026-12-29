"use client"

import Link from "@/components/transition-link"
import { useRef, type CSSProperties } from "react"
import { ArrowRight, ClipboardList, Compass, Rocket, Sparkles } from "lucide-react"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { Button } from "@/components/ui/button"
import { isRTL, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Magnetic } from "@/components/motion/magnetic"
import { SplitHeading } from "@/components/motion/split-heading"
import { useGsapScope } from "@/hooks/use-gsap-scope"

const icons = [Compass, ClipboardList, Sparkles, Rocket] as const

type ProcessStep = {
  title: string
  body: string
}

export function ProcessSection({
  locale,
  eyebrow,
  title,
  subtitle,
  steps,
  primaryCta,
  secondaryCta,
  baseHref,
}: {
  locale: Locale
  eyebrow: string
  title: string
  subtitle: string
  steps: ProcessStep[]
  primaryCta: string
  secondaryCta: string
  baseHref: string
}) {
  const rtl = isRTL(locale)
  const sectionRef = useRef<HTMLElement | null>(null)

  // The cards are sticky (CSS). As the next ones slide over a card, it shrinks back and dims, from the
  // moment it sticks until the last card has landed on the stack.
  useGsapScope(sectionRef, (gsap) => {
    const cards = gsap.utils.toArray<HTMLElement>("[data-process-step]")
    const last = cards[cards.length - 1]
    const stuckAt = (el: HTMLElement) => parseFloat(getComputedStyle(el).top) || 0
    cards.slice(0, -1).forEach((card, i) => {
      const covered = cards.length - 1 - i
      const scrollTrigger = {
        trigger: card,
        start: () => `top ${stuckAt(card)}`,
        endTrigger: last,
        end: () => `top ${stuckAt(last)}`,
        scrub: true,
        invalidateOnRefresh: true,
      }
      gsap.to(card.querySelector("[data-process-card]"), { scale: 1 - covered * 0.045, ease: "none", scrollTrigger })
      gsap.to(card.querySelector("[data-process-shade]"), { opacity: Math.min(0.5, covered * 0.16), ease: "none", scrollTrigger })
    })
    // Each icon springs up as its card comes in.
    cards.forEach((card) => {
      gsap.from(card.querySelector("[data-process-icon]"), {
        scale: 0.3,
        rotate: rtl ? 60 : -60,
        duration: 0.9,
        ease: "back.out(2.4)",
        scrollTrigger: { trigger: card, start: "top 72%", toggleActions: "play none none reverse" },
      })
    })
  }, [steps.length, rtl])

  return (
    <section ref={sectionRef} className="py-16 md:py-24" dir={rtl ? "rtl" : "ltr"}>
      <div className="container mx-auto px-4">
        <div className="relative overflow-clip rounded-[2rem] border bg-card/60 px-5 py-12 sm:rounded-[3rem] sm:p-12 lg:p-20">
          <div aria-hidden className="absolute -end-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(163_0_152/0.18),transparent_66%)] dark:bg-[radial-gradient(circle,rgb(163_0_152/0.35),transparent_66%)]" />
          <div aria-hidden className="absolute -bottom-40 -start-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(58_48_220/0.13),transparent_66%)] dark:bg-[radial-gradient(circle,rgb(58_48_220/0.3),transparent_66%)]" />
          <div className="relative grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="lg:sticky lg:top-36 lg:self-start">
              <RevealOnScroll>
                <p className="text-base font-medium text-brand-accent">{eyebrow}</p>
              </RevealOnScroll>
              <SplitHeading text={title} className="section-title mt-4 !text-[clamp(2.1rem,1.3rem+2.4vw,3.5rem)]" />
              <RevealOnScroll>
                <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed">{subtitle}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Magnetic>
                    <Button asChild size="lg" className="h-12 px-6">
                      <Link href={`${baseHref}/contact`}>
                        {primaryCta}
                        <ArrowRight className={cn("h-4 w-4", rtl && "rotate-180")} />
                      </Link>
                    </Button>
                  </Magnetic>
                  <Magnetic>
                    <Button asChild size="lg" variant="outline" className="h-12 px-6">
                      <Link href={`${baseHref}/services`}>{secondaryCta}</Link>
                    </Button>
                  </Magnetic>
                </div>
              </RevealOnScroll>
            </div>

            <ol className="grid list-none gap-6 lg:gap-10">
              {steps.map((step, index) => {
                const Icon = icons[index % icons.length]
                return (
                  <li
                    key={step.title}
                    data-process-step
                    style={{ "--i": index } as CSSProperties}
                    className="sticky top-[calc(6rem+var(--i)*0.85rem)] lg:top-[calc(8.5rem+var(--i)*1.25rem)]"
                  >
                    <article
                      data-process-card
                      className={cn(
                        "relative flex min-h-[17rem] origin-top flex-col justify-between gap-10 overflow-hidden rounded-[2rem] p-6 shadow-[0_-14px_40px_-18px_rgb(20_10_70/0.55)] ring-1 ring-white/15 sm:p-9 lg:min-h-[21rem]",
                        index % 2 ? "brand-panel-navy" : "brand-panel",
                      )}
                    >
                      <span
                        aria-hidden
                        className="absolute -bottom-10 end-4 select-none text-[13rem] font-extrabold leading-none tracking-tighter text-white/10 sm:text-[17rem]"
                      >
                        {(index + 1).toLocaleString(locale === "fa" ? "fa-IR" : locale === "ar" ? "ar-EG" : "en")}
                      </span>
                      <span data-process-icon className="inline-flex size-14 items-center justify-center rounded-2xl bg-white text-brand-purple shadow-lg shadow-black/20 sm:size-16">
                        <Icon className="size-7" />
                      </span>
                      <div className="relative">
                        <h3 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl rtl:leading-snug rtl:tracking-normal">{step.title}</h3>
                        <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-white/85 rtl:leading-loose">{step.body}</p>
                      </div>
                      <span aria-hidden data-process-shade className="absolute inset-0 bg-[#0b0820] opacity-0" />
                    </article>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
