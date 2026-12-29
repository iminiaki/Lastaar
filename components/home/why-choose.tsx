"use client"

import { useCallback, useRef, useState } from "react"
import { motion, AnimatePresence, LayoutGroup, type PanInfo } from "motion/react"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { SplitHeading } from "@/components/motion/split-heading"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import { isRTL, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const SWIPE_THRESHOLD = 50
const STACK_OFFSET = 14
/** Card surfaces, in turn. */
const SURFACES = ["brand-panel", "brand-panel-navy"] as const

const CARD_SWITCH_SOUND_SRC = "/media/pop.mp3"

let cardSwitchAudio: HTMLAudioElement | null = null

function playCardSwitchSound() {
  if (typeof window === "undefined") return

  try {
    if (!cardSwitchAudio) {
      cardSwitchAudio = new Audio(CARD_SWITCH_SOUND_SRC)
      cardSwitchAudio.preload = "auto"
    }

    cardSwitchAudio.currentTime = 0
    void cardSwitchAudio.play()
  } catch {
    // Audio may be blocked until a user gesture occurs.
  }
}

function formatStep(index: number, locale: Locale) {
  const value = index + 1

  if (locale === "fa") {
    return value.toLocaleString("fa-IR", { minimumIntegerDigits: 2 })
  }

  if (locale === "ar") {
    return value.toLocaleString("ar-EG", { minimumIntegerDigits: 2 })
  }

  return String(value).padStart(2, "0")
}

export function WhyChoose({
  locale,
  eyebrow,
  title,
  subtitle,
  swipeHint,
  bullets,
}: {
  locale: Locale
  eyebrow: string
  title: string
  subtitle: string
  swipeHint: string
  bullets: string[]
}) {
  const rtl = isRTL(locale)
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const goToIndex = useCallback((nextIndex: number) => {
    setActiveIndex((prev) => {
      if (prev === nextIndex) return prev
      playCardSwitchSound()
      return nextIndex
    })
  }, [])

  // The deck is dealt onto the page, then turns slightly as the section scrolls past.
  useGsapScope(sectionRef, (gsap) => {
    gsap.from("[data-why-stack]", {
      y: 140,
      rotate: rtl ? -16 : 16,
      scale: 0.8,
      opacity: 0,
      duration: 1.3,
      ease: "back.out(1.4)",
      scrollTrigger: { trigger: "[data-why-deck]", start: "top 82%", once: true },
    })
    gsap.fromTo(
      "[data-why-deck]",
      { rotate: rtl ? -5 : 5 },
      {
        rotate: rtl ? 4 : -4,
        ease: "none",
        scrollTrigger: { trigger: "[data-why-deck]", start: "top bottom", end: "bottom top", scrub: 0.8 },
      },
    )
  }, [bullets.length, rtl])

  const cards = bullets.map((bullet, index) => ({
    id: String(index),
    index,
    bullet,
  }))

  const getStackOrder = () => {
    const reordered = []

    for (let i = 0; i < cards.length; i++) {
      const index = (activeIndex + i) % cards.length
      reordered.push({ ...cards[index], stackPosition: i })
    }

    return reordered.reverse()
  }

  const getStackStyles = (stackPosition: number) => {
    const offset = stackPosition * STACK_OFFSET

    return {
      top: offset,
      left: offset,
      zIndex: cards.length - stackPosition,
      rotate: (stackPosition - 1) * 2,
    }
  }

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const { offset, velocity } = info
    const direction = rtl ? -1 : 1
    const swipe = Math.abs(offset.x) * velocity.x

    if (offset.x * direction < -SWIPE_THRESHOLD || swipe * direction < -1000) {
      goToIndex((activeIndex + 1) % cards.length)
    } else if (offset.x * direction > SWIPE_THRESHOLD || swipe * direction > 1000) {
      goToIndex((activeIndex - 1 + cards.length) % cards.length)
    }

  }

  const stackSize = `calc(var(--card) + ${(cards.length - 1) * STACK_OFFSET}px)`

  return (
    <section ref={sectionRef} className="overflow-x-clip py-16 md:py-28" dir={rtl ? "rtl" : "ltr"}>
      <div className="container mx-auto min-w-0 px-4">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <RevealOnScroll>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-purple/25 bg-brand-purple/8 px-4 py-1.5 text-sm font-medium text-brand-accent dark:border-brand-purple-light/30 dark:bg-brand-purple/20">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {eyebrow}
              </div>
            </RevealOnScroll>
            <SplitHeading text={title} className="section-title mt-6" />
            <RevealOnScroll>
              <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground rtl:leading-loose">{subtitle}</p>
            </RevealOnScroll>
          </div>

            <div className="min-w-0 [--card:17rem] sm:[--card:22rem]">
              <div data-why-deck>
              <LayoutGroup>
                <motion.div
                  layout
                  data-why-stack
                  className="relative mx-auto"
                  style={{ height: stackSize, width: stackSize }}
                >
                  <AnimatePresence mode="popLayout">
                    {getStackOrder().map((card) => {
                      const styles = getStackStyles(card.stackPosition)
                      const isTopCard = card.stackPosition === 0

                      return (
                        <motion.article
                          key={card.id}
                          layoutId={card.id}
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            x: 0,
                            ...styles,
                          }}
                          exit={{ opacity: 0, scale: 0.92, x: rtl ? 200 : -200 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                          }}
                          drag={isTopCard ? "x" : false}
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.7}
                          onDragEnd={handleDragEnd}
                          whileDrag={{ scale: 1.02, cursor: "grabbing" }}
                          className={cn(
                            "absolute left-0 size-[var(--card)] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_24px_60px_-20px_rgb(30_27_107/0.55)]",
                            SURFACES[card.index % SURFACES.length],
                            isTopCard && "cursor-grab active:cursor-grabbing"
                          )}
                        >
                          <div className="relative z-10 flex h-full w-full flex-col justify-between gap-4 p-7 text-start sm:p-9">
                            <span className="text-6xl font-extrabold leading-none tracking-tighter text-white/35 sm:text-8xl">
                              {formatStep(card.index, locale)}
                            </span>
                            <div>
                              <p className="text-balance text-xl font-semibold leading-snug sm:text-[1.7rem] rtl:leading-relaxed">
                                {card.bullet}
                              </p>
                              {isTopCard && cards.length > 1 && (
                                <p className="mt-4 text-sm text-white/70">{swipeHint}</p>
                              )}
                            </div>
                          </div>
                        </motion.article>
                      )
                    })}
                  </AnimatePresence>
                </motion.div>
              </LayoutGroup>
              </div>

              {cards.length > 1 && (
                <div className="mt-6 flex justify-center">
                  {cards.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => goToIndex(index)}
                      className="group grid h-8 place-items-center px-1"
                      aria-label={formatStep(index, locale)}
                      aria-current={index === activeIndex ? "true" : undefined}
                    >
                      <motion.span
                        className={cn(
                          "block h-2 rounded-full transition-colors",
                          index === activeIndex
                            ? "bg-brand-purple dark:bg-brand-purple-light"
                            : "bg-muted-foreground/30 group-hover:bg-muted-foreground/60",
                        )}
                        initial={false}
                        animate={{ width: index === activeIndex ? 32 : 8 }}
                        transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
        </div>
      </div>
    </section>
  )
}
