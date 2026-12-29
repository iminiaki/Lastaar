"use client"

import { useMemo, useRef, type ComponentProps } from "react"
import Link from "@/components/transition-link"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { Magnetic } from "@/components/motion/magnetic"
import { SplitHeading } from "@/components/motion/split-heading"
import { useGsapScope } from "@/hooks/use-gsap-scope"
import { Globe } from "@/components/ui/cobe-globe"
import { ArrowRight } from "lucide-react"

const markerPoints = [
  { id: "tehran", location: [35.6892, 51.389] as [number, number] },
  { id: "sf", location: [37.7595, -122.4367] as [number, number] },
  { id: "nyc", location: [40.7128, -74.006] as [number, number] },
  { id: "london", location: [51.5074, -0.1278] as [number, number] },
  { id: "sydney", location: [-33.8688, 151.2093] as [number, number] },
  { id: "rome", location: [41.9028, 12.4964] as [number, number] },
  { id: "muscat", location: [23.588, 58.3829] as [number, number] },
  { id: "tokyo", location: [35.6762, 139.6503] as [number, number] },
  { id: "paris", location: [48.8566, 2.3522] as [number, number] },
  { id: "dubai", location: [25.2048, 55.2708] as [number, number] },
  { id: "moscow", location: [55.7558, 37.6173] as [number, number] },
  { id: "amsterdam", location: [52.3676, 4.9041] as [number, number] },
  { id: "berlin", location: [52.52, 13.405] as [number, number] },
  { id: "brussels", location: [50.8503, 4.3517] as [number, number] },
  { id: "seoul", location: [37.5665, 126.978] as [number, number] },
] as const

const arcPoints = [
  {
    id: "sf-tokyo",
    from: [37.7595, -122.4367] as [number, number],
    to: [35.6762, 139.6503] as [number, number],
    fromId: "sf",
    toId: "tokyo",
  },
  {
    id: "nyc-london",
    from: [40.7128, -74.006] as [number, number],
    to: [51.5074, -0.1278] as [number, number],
    fromId: "nyc",
    toId: "london",
  },
  {
    id: "sydney-muscat",
    from: [-33.8688, 151.2093] as [number, number],
    to: [23.588, 58.3829] as [number, number],
    fromId: "sydney",
    toId: "muscat",
  },
  {
    id: "berlin-dubai",
    from: [52.52, 13.405] as [number, number],
    to: [25.2048, 55.2708] as [number, number],
    fromId: "berlin",
    toId: "dubai",
  },
  {
    id: "seoul-paris",
    from: [37.5665, 126.978] as [number, number],
    to: [48.8566, 2.3522] as [number, number],
    fromId: "seoul",
    toId: "paris",
  },
  {
    id: "amsterdam-moscow",
    from: [52.3676, 4.9041] as [number, number],
    to: [55.7558, 37.6173] as [number, number],
    fromId: "amsterdam",
    toId: "moscow",
  },
] as const

type GlobeArcs = ComponentProps<typeof Globe>["arcs"]

/** The panel is the same deep brand colour in both themes, so the globe is too. Kept outside the component: new values restart it. */
const globeColors = {
  markerColor: [1, 0.62, 0.97] as [number, number, number],
  baseColor: [0.42, 0.2, 0.72] as [number, number, number],
  arcColor: [1, 0.62, 0.97] as [number, number, number],
  glowColor: [0.52, 0.16, 0.66] as [number, number, number],
  dark: 0.95,
  mapBrightness: 8,
  diffuse: 1.8,
}

const cityLabels: Record<
  Locale,
  Record<(typeof markerPoints)[number]["id"], string>
> = {
  en: {
    tehran: "Tehran",
    sf: "San Francisco",
    nyc: "New York",
    london: "London",
    sydney: "Sydney",
    rome: "Rome",
    muscat: "Muscat",
    tokyo: "Tokyo",
    paris: "Paris",
    dubai: "Dubai",
    moscow: "Moscow",
    amsterdam: "Amsterdam",
    berlin: "Berlin",
    brussels: "Brussels",
    seoul: "Seoul",
  },
  fa: {
    tehran: "تهران",
    sf: "سن فرانسیسکو",
    nyc: "نیویورک",
    london: "لندن",
    sydney: "سیدنی",
    rome: "رم",
    muscat: "مسقط",
    tokyo: "توکیو",
    paris: "پاریس",
    dubai: "دبی",
    moscow: "مسکو",
    amsterdam: "آمستردام",
    berlin: "برلین",
    brussels: "بروکسل",
    seoul: "سئول",
  },
  ar: {
    tehran: "طهران",
    sf: "سان فرانسيسكو",
    nyc: "نيويورك",
    london: "لندن",
    sydney: "سيدني",
    rome: "روما",
    muscat: "مسقط",
    tokyo: "طوكيو",
    paris: "باريس",
    dubai: "دبي",
    moscow: "موسكو",
    amsterdam: "أمستردام",
    berlin: "برلين",
    brussels: "بروكسل",
    seoul: "سول",
  },
}

export function CallToAction({
  locale,
  badge,
  title,
  subtitle,
  button,
}: {
  locale: Locale
  badge: string
  title: string
  subtitle: string
  button: { label: string; href: string }
}) {
  const sectionRef = useRef<HTMLElement>(null)

  // The panel opens up from a smaller, rounder shape while the globe rises behind its edge.
  useGsapScope(sectionRef, (gsap, root, isDesktop) => {
    gsap.fromTo(
      "[data-cta-panel]",
      { scale: isDesktop ? 0.84 : 0.93, y: 70 },
      { scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "top 18%", scrub: 0.5 } },
    )
    gsap.fromTo(
      "[data-cta-globe]",
      { y: isDesktop ? 220 : 90, rotate: -10 },
      { y: 0, rotate: 0, ease: "none", scrollTrigger: { trigger: root, start: "top 80%", end: "bottom bottom", scrub: 0.8 } },
    )
  })

  const localizedMarkers = useMemo(() => {
    return markerPoints.map((marker) => ({
      ...marker,
      label: cityLabels[locale][marker.id],
    }))
  }, [locale])

  return (
    <section ref={sectionRef} className="overflow-x-clip py-12 md:py-20">
      <div className="mx-auto max-w-[110rem] px-3 sm:px-4">
        <div
          data-cta-panel
          className="brand-panel relative isolate overflow-hidden rounded-[2rem] shadow-[0_50px_120px_-40px_rgb(163_0_152/0.6)] will-change-transform sm:rounded-[3rem]"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-20 [mask-image:linear-gradient(90deg,#000,transparent_60%)] rtl:[mask-image:linear-gradient(-90deg,#000,transparent_60%)]"
            style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "28px 28px" }}
          />
          <div className="mx-auto grid max-w-[80rem] items-center gap-4 px-6 pt-16 sm:px-12 lg:min-h-[44rem] lg:grid-cols-2 lg:gap-0 lg:pt-0 2xl:max-w-[90rem]">
            <div className="text-center lg:py-24 lg:text-start">
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium">
                {badge}
              </span>
              <SplitHeading
                text={title}
                className="mt-6 text-balance text-[clamp(2.75rem,1.4rem+5vw,6rem)] font-extrabold leading-none tracking-[-0.045em] rtl:text-[clamp(2.4rem,1.4rem+3.8vw,4.75rem)] rtl:leading-[1.35] rtl:tracking-normal"
              />
              <p className="mx-auto mt-6 max-w-md text-pretty text-lg leading-relaxed text-white/85 lg:mx-0 lg:text-xl lg:leading-relaxed">{subtitle}</p>
              <Magnetic className="mt-9" strength={0.35}>
                <Button asChild size="lg" variant="outline" className="group h-14 px-9 text-base">
                  <Link href={button.href}>
                    {button.label}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </Link>
                </Button>
              </Magnetic>
            </div>
            <div
              data-cta-globe
              className="mx-auto -mb-[30%] w-full max-w-[34rem] lg:-mb-[17rem] lg:w-[125%] lg:max-w-none lg:self-end 2xl:-mb-[18rem]"
            >
              <Globe
                markers={localizedMarkers}
                arcs={arcPoints as unknown as GlobeArcs}
                {...globeColors}
                arcWidth={0.6}
                markerSize={0.03}
                markerElevation={0.01}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
