"use client"

import Image from "next/image"
import { useRef } from "react"
import { SplitHeading } from "@/components/motion/split-heading"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const logos = [
  "/techs/Backbone.js.svg",
  "/techs/Bootstrap.svg",
  "/techs/Express.svg",
  "/techs/Firebase.svg",
  "/techs/Gatsby.svg",
  "/techs/GraphQL.svg",
  "/techs/Laravel.svg",
  "/techs/Material UI.svg",
  "/techs/WordPress.svg",
  "/techs/MongoDB.svg",
  "/techs/MySQL.svg",
  "/techs/Nest.js.svg",
  "/techs/Next.js.svg",
  "/techs/nginex.svg",
  "/techs/Node.js.svg",
  "/techs/Nuxt JS.svg",
  "/techs/payload.svg",
  "/techs/PHP.svg",
  "/techs/PostgresSQL.svg",
  "/techs/React.svg",
  "/techs/Solid.js.svg",
  "/techs/Tailwind CSS.svg",
  "/techs/TypeScript.svg",
  "/techs/Vite.js.svg",
  "/techs/Vue.js.svg",
]

const NAMES: Record<string, string> = { nginex: "Nginx", payload: "Payload", PostgresSQL: "PostgreSQL", "Nuxt JS": "Nuxt", "Tailwind CSS": "Tailwind" }

/** "/techs/Material UI.svg" → "Material UI" */
const logoName = (src: string) => {
  const name = src.split("/").pop()!.replace(/(\.js)?\.svg$/, "")
  return NAMES[name] ?? name
}

/** On the dark tiles, black logos turn white and deep blue or purple ones are lifted so they stay visible. */
const ON_DARK: Record<string, string> = {
  ...Object.fromEntries(["Express", "Next", "Payload"].map((n) => [n, "dark:group-data-[lit=true]/tech:invert"])),
  ...Object.fromEntries(["Backbone", "Gatsby", "MySQL", "PostgreSQL", "WordPress"].map((n) => [n, "dark:group-data-[lit=true]/tech:invert-0 dark:group-data-[lit=true]/tech:brightness-[1.9]"])),
}

/** The hexagon of the Lastaar logo, with all six corners rounded evenly. */
const HEX = "M42.2 7.5Q50 3 57.8 7.5L83.7 22.5Q91.5 27 91.5 36V64Q91.5 73 83.7 77.5L57.8 92.5Q50 97 42.2 92.5L16.3 77.5Q8.5 73 8.5 64V36Q8.5 27 16.3 22.5Z"

/** How far from the pointer a tile still reacts, in pixels. */
const REACH = 210

/**
 * The stack as a honeycomb of small tiles. A wave of light keeps crossing it, and the tiles around the
 * pointer rise towards it, turn to full colour and show their name.
 */
export function Partners({ title }: { locale: Locale; title: string }) {
  const sectionRef = useRef<HTMLElement>(null)

  useGsapScope(sectionRef, (gsap, root) => {
    const comb = root.querySelector<HTMLElement>("[data-comb]")!
    const tiles = gsap.utils.toArray<HTMLElement>("[data-tech]").map((el) => {
      const face = el.firstElementChild as HTMLElement
      return {
        el,
        face,
        scale: gsap.quickTo(face, "scale", { duration: 0.5, ease: "power3.out" }),
        x: gsap.quickTo(face, "x", { duration: 0.5, ease: "power3.out" }),
        y: gsap.quickTo(face, "y", { duration: 0.5, ease: "power3.out" }),
      }
    })
    const spot = root.querySelector<HTMLElement>("[data-comb-light]")!
    const spotX = gsap.quickTo(spot, "x", { duration: 0.7, ease: "power3.out" })
    const spotY = gsap.quickTo(spot, "y", { duration: 0.7, ease: "power3.out" })

    // The tiles fly in from all around and lock into place, middle first.
    gsap.from(tiles.map((t) => t.el), {
      x: () => gsap.utils.random(-420, 420),
      y: () => gsap.utils.random(120, 420),
      rotate: () => gsap.utils.random(-120, 120),
      scale: 0.2,
      opacity: 0,
      duration: 1.4,
      ease: "expo.out",
      stagger: { each: 0.025, from: "center" },
      scrollTrigger: { trigger: comb, start: "top 82%", once: true },
    })

    const at = (el: HTMLElement) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 })
    let pointing = false
    const light = (px: number, py: number, push: boolean) => {
      for (const t of tiles) {
        const c = at(t.el)
        const dx = c.x - px
        const dy = c.y - py
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / REACH)
        t.scale(1 + near * 0.32)
        t.x(push ? dx * near * 0.16 : 0)
        t.y(push ? dy * near * 0.16 : near * -10)
        t.el.style.zIndex = String(Math.round(near * 20))
        t.el.dataset.lit = String(near > 0.55)
      }
    }

    // With nobody pointing, the light wanders across the comb by itself.
    const wander = { t: 0 }
    const idle = gsap.to(wander, {
      t: Math.PI * 2,
      duration: 16,
      ease: "none",
      repeat: -1,
      paused: true,
      onUpdate: () => {
        if (pointing) return
        const x = comb.clientWidth * (0.5 + 0.44 * Math.sin(wander.t))
        const y = comb.clientHeight * (0.5 + 0.36 * Math.sin(wander.t * 2 + 0.6))
        light(x, y, false)
        spotX(x)
        spotY(y)
      },
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
    })

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      pointing = true
      const box = comb.getBoundingClientRect()
      const x = e.clientX - box.left
      const y = e.clientY - box.top
      light(x, y, true)
      spotX(x)
      spotY(y)
    }
    const leave = () => (pointing = false)
    comb.addEventListener("pointermove", move)
    comb.addEventListener("pointerleave", leave)
    return () => {
      idle.kill()
      comb.removeEventListener("pointermove", move)
      comb.removeEventListener("pointerleave", leave)
      tiles.forEach(({ el }) => {
        delete el.dataset.lit
        el.style.zIndex = ""
      })
    }
  })

  return (
    <section ref={sectionRef} className="overflow-x-clip py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SplitHeading text={title} className="section-title mx-auto max-w-4xl text-center !text-[clamp(1.9rem,1.3rem+2vw,3rem)]" />
        <div className="relative mt-12 md:mt-16">
          <ul data-comb dir="ltr" className="honeycomb relative mx-auto list-none">
            <li aria-hidden data-comb-light className="pointer-events-none absolute left-0 top-0 !m-0 size-0 motion-reduce:hidden">
              <span className="absolute -left-56 -top-56 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(163_0_152/0.3),transparent_65%)] dark:bg-[radial-gradient(circle,rgb(163_0_152/0.5),transparent_65%)]" />
            </li>
            {logos.map((src) => (
              <li key={src} data-tech className="group/tech relative aspect-square">
                <div className="absolute inset-0 grid place-items-center">
                  <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible transition-[filter] duration-500 group-data-[lit=true]/tech:drop-shadow-[0_10px_18px_rgb(163_0_152/0.5)]">
                    <path
                      d={HEX}
                      strokeWidth="1.5"
                      className="fill-card stroke-foreground/12 transition-colors duration-500 group-data-[lit=true]/tech:fill-white group-data-[lit=true]/tech:stroke-brand-purple dark:fill-[#15131f] dark:stroke-white/12 dark:group-data-[lit=true]/tech:fill-[#241038] dark:group-data-[lit=true]/tech:stroke-brand-purple-light"
                    />
                  </svg>
                  <Image
                    width={64}
                    height={64}
                    src={src}
                    alt={logoName(src)}
                    loading="lazy"
                    decoding="async"
                    className={cn("relative h-[36%] w-auto max-w-[46%] object-contain opacity-80 grayscale transition duration-500 group-data-[lit=true]/tech:-translate-y-[22%] group-data-[lit=true]/tech:opacity-100 group-data-[lit=true]/tech:grayscale-0 dark:invert", ON_DARK[logoName(src)] ?? "dark:group-data-[lit=true]/tech:invert-0")}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-[21%] translate-y-1 text-center text-[clamp(0.5rem,0.4rem+0.25vw,0.7rem)] font-semibold text-brand-navy opacity-0 dark:text-white transition duration-500 group-data-[lit=true]/tech:translate-y-0 group-data-[lit=true]/tech:opacity-100"
                  >
                    {logoName(src)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
