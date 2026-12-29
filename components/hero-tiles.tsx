"use client"

import { useId, type ComponentType, type CSSProperties } from "react"
import { motion, useTransform, type MotionValue } from "motion/react"
import { Code2, Megaphone, PenTool, Search } from "lucide-react"

/**
 * The front of the parallax: one hexagon for each service, floating between the viewer and the headline.
 * `depth` sets how far a tile slides with the pointer and how fast it flies past on scroll.
 */
const TILES: { icon: ComponentType<{ className?: string }>; depth: number; place: string; tilt: number }[] = [
  { icon: Code2, depth: 1.5, tilt: -14, place: "start-[4%] top-[17%] w-20 sm:w-28 lg:w-40 max-lg:top-[5.5rem] max-sm:w-16" },
  { icon: PenTool, depth: 0.8, tilt: 12, place: "end-[11%] top-[17%] w-14 sm:w-20 lg:w-24 max-lg:top-[6.5rem] max-lg:end-[8%] max-sm:w-12" },
  { icon: Search, depth: 1, tilt: 10, place: "start-[11%] bottom-[15%] w-14 sm:w-20 lg:w-28 max-lg:bottom-[3%] max-lg:start-[8%]" },
  { icon: Megaphone, depth: 2, tilt: -10, place: "end-[4%] bottom-[11%] w-20 sm:w-32 lg:w-48 max-lg:bottom-[1.5%] max-lg:end-[30%]" },
]

const HEX = "M50 4 87 25Q91 27.5 91 32V68Q91 72.5 87 75L50 96 13 75Q9 72.5 9 68V32Q9 27.5 13 25Z"

function Tile({ tile, index, x, y }: { tile: (typeof TILES)[number]; index: number; x: MotionValue<number>; y: MotionValue<number> }) {
  const id = useId().replace(/:/g, "")
  const Icon = tile.icon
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
            <svg viewBox="0 0 100 100" className="w-full overflow-visible drop-shadow-[0_18px_22px_rgb(30_10_80/0.45)]">
              <defs>
                <linearGradient id={`${id}f`} x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#2a2690" />
                  <stop offset="0.55" stopColor="#2b0f5e" />
                  <stop offset="1" stopColor="#4a0550" />
                </linearGradient>
                <linearGradient id={`${id}e`} x1="1" y1="0" x2="0" y2="1">
                  <stop stopColor="#ff4f93" />
                  <stop offset="0.5" stopColor="#c21fc0" />
                  <stop offset="1" stopColor="#3f3bff" />
                </linearGradient>
              </defs>
              {/* The side of the tile, so it reads as a solid piece. */}
              <path d={HEX} transform="translate(3 6)" fill="#12093a" />
              <path d={HEX} fill={`url(#${id}f)`} stroke={`url(#${id}e)`} strokeWidth="1.5" />
              <path d="M50 8 86 28.5 50 49 14 28.5Z" fill="#fff" opacity="0.06" />
              <g style={{ stroke: `url(#${id}e)` }} className="[&_svg]:[stroke:inherit]">
                <svg x="29" y="29" width="42" height="42" viewBox="0 0 24 24" fill="none">
                  <Icon className="[stroke:inherit]" />
                </svg>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function HeroTiles({ x, y }: { x: MotionValue<number>; y: MotionValue<number> }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {TILES.map((tile, i) => (
        <Tile key={i} tile={tile} index={i} x={x} y={y} />
      ))}
    </div>
  )
}
