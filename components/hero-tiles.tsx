"use client"

import type { CSSProperties } from "react"
import Image from "next/image"
import { motion, useTransform, type MotionValue } from "motion/react"
import { SERVICE_ICONS } from "@/lib/service-icons"

/**
 * The front of the parallax: the glass icon of each service, floating between the viewer and the headline.
 * `depth` sets how far an icon slides with the pointer and how fast it flies past on scroll.
 */
const TILES: { depth: number; place: string; tilt: number }[] = [
  { depth: 1.5, tilt: -10, place: "start-[4%] top-[18%] w-20 sm:w-28 lg:w-44 max-lg:top-[5.5rem] max-sm:w-16" },
  { depth: 0.8, tilt: 10, place: "end-[10%] top-[18%] w-14 sm:w-20 lg:w-28 max-lg:top-[6.5rem] max-lg:end-[8%] max-sm:w-14" },
  { depth: 1, tilt: 8, place: "start-[10%] bottom-[15%] w-14 sm:w-20 lg:w-32 max-lg:bottom-[3%] max-lg:start-[8%]" },
  { depth: 2, tilt: -8, place: "end-[4%] bottom-[12%] w-20 sm:w-32 lg:w-52 max-lg:bottom-[1.5%] max-lg:end-[30%]" },
]

function Tile({ index, x, y }: { index: number; x: MotionValue<number>; y: MotionValue<number> }) {
  const tile = TILES[index]
  const reach = tile.depth * 38
  return (
    <motion.div
      data-hero-tile={tile.depth}
      className={`absolute ${tile.place}`}
      style={{ x: useTransform(x, (v) => -v * reach), y: useTransform(y, (v) => -v * reach) }}
    >
      <div data-fly>
        <div className="hero-tile-in" style={{ "--d": `${0.35 + index * 0.1}s` } as CSSProperties}>
          <div className="hero-float" style={{ "--tilt": `${tile.tilt}deg`, "--t": `${6 + index}s` } as CSSProperties}>
            <Image
              src={SERVICE_ICONS[index]}
              alt=""
              width={339}
              height={289}
              sizes="(max-width: 1024px) 128px, 208px"
              className="h-auto w-full drop-shadow-[0_22px_26px_rgb(30_10_80/0.45)]"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function HeroTiles({ x, y }: { x: MotionValue<number>; y: MotionValue<number> }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {TILES.map((_, i) => (
        <Tile key={i} index={i} x={x} y={y} />
      ))}
    </div>
  )
}
