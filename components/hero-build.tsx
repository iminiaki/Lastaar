"use client"

import Image from "next/image"
import { useRef, type ComponentType, type PointerEvent, type ReactNode } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { ClaudeLogo, FigmaLogo, MotionLogo, ReactLogo, ShadcnLogo, TailwindLogo } from "@/components/hero-logos"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const STAGES: Record<Locale, [string, string, string]> = {
  en: ["Design", "Build", "Live"],
  fa: ["طراحی", "توسعه", "آنلاین"],
  ar: ["التصميم", "التطوير", "الإطلاق"],
}

/** Grey boxes in the places of the real page: [left, top, width, height] in % of the window, and a corner radius. */
type Box = [number, number, number, number, string?]

type Scene = {
  id: string
  name: Record<Locale, string>
  src: string
  height: number
  dark?: boolean
  boxes: Box[]
  /** Where the cursor clicks, in % of the window. */
  click: [number, number]
  /** Scroll stops, in % of the page's own height. */
  stops: [number, number]
}

/** Two real client sites, straightened from their portfolio covers (public/hero). */
const SCENES: Record<"partix" | "steelchi", Scene> = {
  partix: {
    id: "partix",
    name: { en: "Partix", fa: "پارتیکس", ar: "بارتيكس" },
    src: "/hero/partix-page.webp",
    height: 2095,
    boxes: [
      [4, 2.6, 13, 5],
      [30, 3.6, 37, 3, "99px"],
      [78, 3.6, 17, 3, "99px"],
      [4, 26, 40, 7.5],
      [4, 36.5, 41, 7.5],
      [4, 47, 18, 7.5],
      [4, 59, 37, 2.6, "99px"],
      [4, 63, 40, 2.6, "99px"],
      [3.4, 70, 9.4, 6.4],
      [55, 22, 40, 78, "12px"],
    ],
    click: [8, 73.5],
    stops: [-30, -66],
  },
  steelchi: {
    id: "steelchi",
    name: { en: "Steelchi", fa: "استیل‌چی", ar: "ستيل تشي" },
    src: "/hero/steelchi-page.webp",
    height: 1687,
    dark: true,
    boxes: [
      [3.4, 3.4, 14, 6.4, "10px"],
      [41, 5, 40, 3, "99px"],
      [93.6, 3, 4.4, 6.4],
      [84, 26, 14, 4, "99px"],
      [53, 34.5, 45, 7],
      [66, 43.5, 32, 7],
      [48, 55, 50, 2.6, "99px"],
      [76, 59.4, 22, 2.6, "99px"],
      [69, 66.5, 13, 7, "10px"],
      [84, 66.5, 14, 7, "10px"],
      [7, 21, 38, 54, "28px"],
    ],
    click: [91, 70],
    stops: [-32, -59],
  },
}

type Chip = {
  Icon: ComponentType<{ className?: string }>
  stage: 0 | 1 | 2
  className: string
  z: number
}

/** The tools, floating at different depths. Each lights up during the stage it is used in. */
const CHIPS: Chip[] = [
  { Icon: FigmaLogo, stage: 0, className: "-top-[9%] start-[9%]", z: 110 },
  { Icon: ShadcnLogo, stage: 0, className: "-top-[4%] end-[17%]", z: 60 },
  { Icon: ReactLogo, stage: 1, className: "top-[24%] -end-[5%]", z: 130 },
  { Icon: ClaudeLogo, stage: 1, className: "top-[38%] -start-[7%]", z: 90 },
  { Icon: TailwindLogo, stage: 1, className: "-bottom-[7%] end-[10%]", z: 100 },
  { Icon: MotionLogo, stage: 2, className: "bottom-[16%] -end-[6%]", z: 70 },
]

function Wireframe({ scene }: { scene: Scene }) {
  return (
    <div
      data-wire={scene.id}
      className={cn("absolute inset-0 motion-reduce:hidden", scene.dark ? "bg-[#0c0e10]" : "bg-white")}
      style={{
        backgroundImage: `linear-gradient(${scene.dark ? "#ffffff0d" : "#1e1b6b0f"} 1px, transparent 1px), linear-gradient(90deg, ${scene.dark ? "#ffffff0d" : "#1e1b6b0f"} 1px, transparent 1px)`,
        backgroundSize: "5% 7.65%",
      }}
    >
      {scene.boxes.map(([l, t, w, h, r], i) => (
        <span
          key={i}
          data-box
          className={cn(
            "absolute origin-left border border-dashed",
            scene.dark ? "border-white/30 bg-white/10" : "border-brand-purple/45 bg-brand-purple/[0.08]",
          )}
          style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, borderRadius: r ?? "6px" }}
        />
      ))}
    </div>
  )
}

function Page({ scene, first }: { scene: Scene; first: boolean }) {
  return (
    <Image
      data-page={scene.id}
      src={scene.src}
      alt=""
      width={1040}
      height={scene.height}
      sizes="(max-width: 1024px) 92vw, 720px"
      priority={first}
      loading={first ? undefined : "lazy"}
      draggable={false}
      className="absolute inset-x-0 top-0 h-auto w-full max-w-none"
    />
  )
}

/** Tips the scene towards the pointer, keeping the depth of what is inside. */
function PointerPose({ children }: { children: ReactNode }) {
  const still = useReducedMotionSafe()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spring = { stiffness: 90, damping: 18, mass: 0.7 }
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [9, -9]), spring)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), spring)

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    px.set(Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5)))
    py.set(Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5)))
  }
  const leave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div onPointerMove={move} onPointerLeave={leave} className="[transform-style:preserve-3d]">
      <motion.div style={{ rotateX, rotateY }} className="relative [transform-style:preserve-3d]">
        {children}
      </motion.div>
    </div>
  )
}

/**
 * The hero picture: a browser window in which a real client site is drawn as a wireframe, built,
 * clicked and scrolled, then the next one. GSAP runs the story, Motion moves the scene with the pointer.
 * Without JavaScript or with reduced motion it shows the finished first site.
 */
export function HeroBuild({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotionSafe()
  const order = locale === "fa" ? [SCENES.steelchi, SCENES.partix] : [SCENES.partix, SCENES.steelchi]
  const stages = STAGES[locale]

  useGsapScope(
    ref,
    (gsap, root) => {
      const stage = (n: number) => () => void (root.dataset.stage = String(n))
      const name = (n: number) => () => void (root.dataset.scene = String(n))
      const gone = "inset(0% 0% 0% 100%)"
      const open = "inset(0% 0% 0% 0%)"
      const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power3.inOut" } })

      order.forEach((scene, i) => {
        const wire = `[data-wire="${scene.id}"]`
        const shot = `[data-page="${scene.id}"]`
        const at = `scene${i}`
        tl.addLabel(at)
        tl.call(stage(0), undefined, at).call(name(i), undefined, at)
        if (i) {
          tl.set(wire, { clipPath: open }, at)
            .set(shot, { yPercent: 0 }, at)
            .fromTo("[data-second]", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: open, duration: 0.9 }, at)
        }
        // Design: the boxes are drawn.
        tl.fromTo(
          `${wire} [data-box]`,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.7, stagger: 0.07, ease: "power4.out" },
          `${at}+=${i ? 0.45 : 0.1}`,
        )
        // Build: a beam crosses the window and leaves the real site behind it.
        tl.addLabel(`${at}build`, "+=0.35")
          .call(stage(1), undefined, `${at}build`)
          .fromTo(wire, { clipPath: open }, { clipPath: gone, duration: 1.5 }, `${at}build`)
          .fromTo("[data-beam]", { left: "-2%", opacity: 1 }, { left: "102%", duration: 1.5 }, `${at}build`)
          .set("[data-beam]", { opacity: 0 })
        // Live: a visitor arrives, clicks and scrolls.
        tl.addLabel(`${at}live`, "-=0.1")
          .call(stage(2), undefined, `${at}live`)
          .fromTo(
            "[data-cursor]",
            { left: "62%", top: "108%", opacity: 1, scale: 1 },
            { left: `${scene.click[0]}%`, top: `${scene.click[1]}%`, duration: 1.1 },
            `${at}live`,
          )
          .to("[data-cursor]", { scale: 0.78, duration: 0.12, repeat: 1, yoyo: true, ease: "power1.out" })
          .fromTo(
            "[data-ripple]",
            { left: `${scene.click[0]}%`, top: `${scene.click[1]}%`, scale: 0, opacity: 0.8 },
            { scale: 1, opacity: 0, duration: 0.7, ease: "power2.out" },
            "<",
          )
          .to("[data-cursor]", { left: "58%", top: "64%", duration: 0.9 }, "<0.25")
          .fromTo(shot, { yPercent: 0 }, { yPercent: scene.stops[0], duration: 1.6 }, "<0.15")
          .to(shot, { yPercent: scene.stops[1], duration: 1.8 }, "+=0.7")
          .to("[data-cursor]", { opacity: 0, duration: 0.3 }, "-=0.4")
          .to({}, { duration: 1 })
        if (i) {
          // Everything lifts away to a clean sheet, and the first site starts again.
          tl.set(`[data-page="${order[0].id}"]`, { yPercent: 0 })
            .set(`[data-wire="${order[0].id}"]`, { clipPath: open })
            .set(`[data-wire="${order[0].id}"] [data-box]`, { scaleX: 0 })
            .to("[data-second]", { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9 })
        }
      })
      // The server HTML already shows the first wireframe, so join the story there.
      tl.call(() => {}).time(1.25)

      gsap.utils.toArray<HTMLElement>("[data-chip]").forEach((chip, i) => {
        gsap.to(chip, {
          y: i % 2 ? 12 : -12,
          rotate: i % 2 ? 5 : -5,
          duration: 2.6 + (i % 3) * 0.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        })
      })

      const watch = new IntersectionObserver(([e]) => tl.paused(!e.isIntersecting))
      watch.observe(root)
      return () => watch.disconnect()
    },
    [locale],
  )

  return (
    <div ref={ref} aria-hidden data-stage={still ? "2" : "0"} data-scene="0" className="group/build [perspective:1700px]">
      <noscript>
        <style>{`[data-wire]{display:none}`}</style>
      </noscript>
      <div data-hero-pose className="hero-pose [transform-style:preserve-3d]">
        <PointerPose>
          {/* A brand-coloured sheet behind the window */}
          <div className="absolute inset-0 translate-x-[5%] translate-y-[7%] rounded-[1.6rem] opacity-90 brand-panel rtl:-translate-x-[5%] [transform:translateZ(-90px)] sm:rounded-[2.2rem]" />
          <div className="absolute inset-[6%] -z-10 rounded-full bg-brand-purple/50 blur-[80px] [transform:translateZ(-140px)] dark:bg-brand-purple/70" />

          {/* The window */}
          <div className="relative overflow-hidden rounded-[1.25rem] border border-black/10 bg-white shadow-[0_50px_100px_-30px_rgb(30_27_107/0.55)] sm:rounded-[1.75rem] dark:border-white/20 dark:bg-[#15151c]" dir="ltr">
            <div className="flex h-9 items-center gap-1.5 border-b border-black/8 px-4 sm:h-12 sm:gap-2 sm:px-5 dark:border-white/10">
              <span className="size-2.5 rounded-full bg-brand-purple sm:size-3" />
              <span className="size-2.5 rounded-full bg-brand-purple-light sm:size-3" />
              <span className="size-2.5 rounded-full bg-brand-navy sm:size-3 dark:bg-[#5b55d6]" />
              <span className="relative mx-auto grid h-6 w-1/2 place-items-center overflow-hidden rounded-full bg-black/5 text-[11px] font-medium text-foreground/70 sm:h-7 sm:text-xs dark:bg-white/10">
                {order.map((scene, i) => (
                  <span
                    key={scene.id}
                    dir="auto"
                    className={cn(
                      "col-start-1 row-start-1 transition duration-500",
                      i
                        ? "translate-y-5 opacity-0 group-data-[scene=1]/build:translate-y-0 group-data-[scene=1]/build:opacity-100"
                        : "group-data-[scene=1]/build:-translate-y-5 group-data-[scene=1]/build:opacity-0",
                    )}
                  >
                    {scene.name[locale]}
                  </span>
                ))}
              </span>
              <span className="w-10 sm:w-12" />
            </div>
            <div className="relative aspect-[1040/680] overflow-hidden">
              {/* The finished page lies under its wireframe and paints with the first load, so it never arrives late (LCP). */}
              <Page scene={order[0]} first />
              <Wireframe scene={order[0]} />
              <div data-second className="absolute inset-0 overflow-hidden [clip-path:inset(100%_0_0_0)]">
                <Page scene={order[1]} first={false} />
                <Wireframe scene={order[1]} />
              </div>
              <span
                data-beam
                className="absolute inset-y-0 w-1 -translate-x-1/2 bg-brand-purple-light opacity-0 shadow-[0_0_50px_18px_rgb(195_89_188/0.75)]"
              />
              <span data-ripple className="absolute size-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-purple/60 opacity-0" />
              <svg
                data-cursor
                viewBox="0 0 24 24"
                className="absolute size-6 origin-top-left opacity-0 drop-shadow-[0_4px_8px_rgb(0_0_0/0.35)] sm:size-8"
              >
                <path d="M3 2.5 20.5 10l-7.4 2.6L10.2 20Z" fill="#a30098" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* The tools */}
          {CHIPS.map(({ Icon, stage, className, z }, i) => (
            <div key={i} className={cn("absolute", className)} style={{ transform: `translateZ(${z}px)` }}>
              <div data-chip>
                <div
                  data-for={stage}
                  className="hero-chip grid size-11 place-items-center rounded-xl border bg-background text-foreground shadow-xl shadow-brand-navy/20 transition-all duration-500 sm:size-16 sm:rounded-2xl dark:border-white/15 dark:bg-[#1b1b24]"
                >
                  <Icon className="size-5 sm:size-8" />
                </div>
              </div>
            </div>
          ))}

          {/* Where the project is now */}
          <div className="absolute -bottom-[7%] start-[4%] [transform:translateZ(120px)]">
            <div className="flex items-center gap-3 rounded-2xl border bg-background p-2 pe-4 shadow-2xl shadow-brand-navy/25 sm:gap-4 sm:rounded-3xl sm:p-3 sm:pe-6 dark:border-white/15 dark:bg-[#1b1b24]">
              {/* A ready-made 96px file served as is: the image optimizer's AVIF encode of the full
                  512px logo at w=96 hangs on the server, which left the stage empty on 2x screens. */}
              <Image src="/lastaar-logo-96.png" alt="" width={48} height={48} unoptimized className="size-8 object-contain sm:size-11" />
              <div className="flex gap-3 sm:gap-4">
                {stages.map((label, i) => (
                  <span key={label} data-for={i} className="hero-step text-xs font-semibold text-muted-foreground/60 transition-colors duration-500 sm:text-sm">
                    {label}
                    <span className="mt-1 block h-1 overflow-hidden rounded-full bg-foreground/10">
                      <span className="hero-step-bar block h-full origin-left rounded-full bg-brand-purple transition-transform duration-1000 rtl:origin-right dark:bg-brand-purple-light" />
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </PointerPose>
      </div>
    </div>
  )
}
