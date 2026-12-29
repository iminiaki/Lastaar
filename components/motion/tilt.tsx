"use client"

import type { PointerEvent, ReactNode } from "react"
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"
import { cn } from "@/lib/utils"

const SPRING = { stiffness: 180, damping: 20, mass: 0.6 }

/** A surface that tips towards the pointer in 3D, with a soft brand light that follows it. */
export function Tilt({
  children,
  className,
  max = 6,
  light = "rgb(195 89 188 / 0.22)",
}: {
  children: ReactNode
  className?: string
  max?: number
  light?: string
}) {
  const reduced = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const on = useSpring(0, { stiffness: 140, damping: 24 })
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), SPRING)
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), SPRING)
  const lx = useTransform(px, (v) => `${v * 100}%`)
  const ly = useTransform(py, (v) => `${v * 100}%`)
  const background = useMotionTemplate`radial-gradient(26rem circle at ${lx} ${ly}, ${light}, transparent 65%)`

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
    on.set(1)
  }
  const leave = () => {
    px.set(0.5)
    py.set(0.5)
    on.set(0)
  }

  return (
    <motion.div
      className={cn("relative [transform-style:preserve-3d]", className)}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        style={{ background, opacity: on }}
      />
    </motion.div>
  )
}
