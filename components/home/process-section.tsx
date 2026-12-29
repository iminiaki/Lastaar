"use client"

import Link from "next/link"
import { useRef } from "react"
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

  // A line runs down the steps with the scroll, and each step lights up as the line reaches it.
  useGsapScope(sectionRef, (gsap, root) => {
    gsap.fromTo(
      "[data-process-line]",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: "[data-process-steps]", start: "top 62%", end: "bottom 62%", scrub: 0.4 },
      },
    )
    gsap.utils.toArray<HTMLElement>("[data-process-step]").forEach((step) => {
      step.dataset.on = "false"
      const q = gsap.utils.selector(step)
      gsap.from(q("[data-process-card]"), {
        x: rtl ? -70 : 70,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: step, start: "top 88%", once: true },
      })
      gsap.fromTo(
        q("[data-process-icon]"),
        { scale: 0.8 },
        {
          scale: 1,
          duration: 0.6,
          ease: "back.out(3)",
          scrollTrigger: {
            trigger: step,
            start: "top 58%",
            toggleActions: "play none none reverse",
            onEnter: () => (step.dataset.on = "true"),
            onLeaveBack: () => (step.dataset.on = "false"),
          },
        },
      )
    })
    return () => root.querySelectorAll<HTMLElement>("[data-process-step]").forEach((s) => delete s.dataset.on)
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

            <ol data-process-steps className="relative grid list-none gap-5">
              <span aria-hidden className="absolute bottom-10 start-7 top-10 w-0.5 -translate-x-1/2 rounded-full bg-border rtl:translate-x-1/2">
                <span data-process-line className="block h-full w-full origin-top rounded-full bg-gradient-to-b from-brand-navy to-brand-purple dark:from-brand-purple dark:to-brand-purple-light" />
              </span>
              {steps.map((step, index) => {
                const Icon = icons[index % icons.length]
                return (
                  <li key={step.title} data-process-step className="group relative flex gap-5 sm:gap-7">
                    <span
                      data-process-icon
                      className="relative z-10 mt-6 inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-purple text-white shadow-lg shadow-brand-purple/30 ring-8 ring-card transition-colors duration-500 group-data-[on=false]:bg-muted group-data-[on=false]:text-muted-foreground group-data-[on=false]:shadow-none"
                    >
                      <Icon className="size-6" />
                    </span>
                    <article
                      data-process-card
                      className="relative flex-1 overflow-hidden rounded-3xl border border-brand-purple/25 bg-background/80 p-6 transition-colors duration-500 group-data-[on=false]:border-border sm:p-8 dark:border-brand-purple-light/30"
                    >
                      <span
                        aria-hidden
                        className="absolute -top-3 end-4 select-none text-[6.5rem] font-extrabold leading-none tracking-tighter text-brand-purple/10 transition-colors duration-500 group-data-[on=false]:text-foreground/[0.04] dark:text-brand-purple-light/20"
                      >
                        {index + 1}
                      </span>
                      <h3 className="relative max-w-[80%] text-xl font-semibold tracking-tight sm:text-2xl">{step.title}</h3>
                      <p className="relative mt-3 text-pretty text-base leading-relaxed text-muted-foreground rtl:leading-loose">{step.body}</p>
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
