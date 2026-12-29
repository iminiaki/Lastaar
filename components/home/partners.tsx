"use client"

import Image from "next/image"
import { useRef } from "react"
import { SplitHeading } from "@/components/motion/split-heading"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import type { Locale } from "@/lib/i18n"

const logos = [
  "/techs/Backbone.js.svg",
  "/techs/Bootstrap.svg",
  "/techs/Express.svg",
  "/techs/Firebase.svg",
  "/techs/Gatsby.svg",
  "/techs/GraphQL.svg",
  "/techs/Laravel.svg",
  "/techs/Material UI.svg",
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

/** "/techs/Material UI.svg" → "Material UI" */
const logoName = (src: string) => src.split("/").pop()!.replace(/(\.js)?\.svg$/, "")

const rows = [logos.filter((_, i) => i % 2 === 0), logos.filter((_, i) => i % 2 === 1)]

function LogoSet({ items, copy = false }: { items: string[]; copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy || undefined}
      className={`flex shrink-0 list-none items-center gap-3 pe-3 sm:gap-5 sm:pe-5 ${copy ? "motion-reduce:hidden" : "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"}`}
    >
      {items.map((src) => (
        <li
          key={src}
          className="group/logo grid h-24 w-32 shrink-0 place-items-center rounded-3xl border bg-card/60 transition-colors duration-300 hover:border-brand-purple/40 sm:h-32 sm:w-44"
        >
          <Image
            width={100}
            height={100}
            src={src}
            alt={copy ? "" : logoName(src)}
            loading="lazy"
            decoding="async"
            className="h-10 w-auto max-w-20 opacity-70 grayscale transition duration-300 group-hover/logo:scale-110 group-hover/logo:opacity-100 group-hover/logo:grayscale-0 sm:h-12 dark:invert dark:group-hover/logo:invert-0"
          />
        </li>
      ))}
    </ul>
  )
}

export function Partners({ title }: { locale: Locale; title: string }) {
  const sectionRef = useRef<HTMLElement>(null)

  // Two belts of logos running opposite ways. Scrolling pushes them along faster; pointing at one slows it down.
  useGsapScope(sectionRef, (gsap, root) => {
    const belts = gsap.utils.toArray<HTMLElement>("[data-belt]").map((belt, i) => {
      const loop = gsap.fromTo(
        belt,
        { xPercent: i ? -50 : 0 },
        { xPercent: i ? 0 : -50, duration: 46, ease: "none", repeat: -1, paused: true },
      )
      const slow = () => gsap.to(loop, { timeScale: 0.15, duration: 0.6, overwrite: true })
      const resume = () => gsap.to(loop, { timeScale: 1, duration: 0.8, overwrite: true })
      belt.addEventListener("mouseenter", slow)
      belt.addEventListener("mouseleave", resume)
      return { belt, loop, slow, resume }
    })
    gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => belts.forEach(({ loop }) => loop.paused(!self.isActive)),
        onUpdate: (self) => {
          const boost = 1 + Math.min(7, Math.abs(self.getVelocity()) / 350)
          if (boost < 1.3) return
          belts.forEach(({ loop }) => {
            gsap.to(loop, { timeScale: boost, duration: 0.2, overwrite: true })
            gsap.to(loop, { timeScale: 1, duration: 1.4, delay: 0.25, ease: "power2.out" })
          })
        },
      },
    })
    return () =>
      belts.forEach(({ belt, slow, resume }) => {
        belt.removeEventListener("mouseenter", slow)
        belt.removeEventListener("mouseleave", resume)
      })
  })

  return (
    <section ref={sectionRef} className="overflow-x-clip py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SplitHeading text={title} className="section-title mx-auto max-w-4xl text-center !text-[clamp(1.9rem,1.3rem+2vw,3rem)]" />
      </div>
      <div dir="ltr" className="mt-12 grid gap-3 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] sm:gap-5 md:mt-16">
        {rows.map((items, i) => (
          <div key={i} data-belt className="flex w-max motion-reduce:w-auto motion-reduce:justify-center">
            <LogoSet items={items} />
            <LogoSet items={items} copy />
          </div>
        ))}
      </div>
    </section>
  )
}
