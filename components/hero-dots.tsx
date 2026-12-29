"use client"

import { useEffect, useRef } from "react"
import { prefersReducedMotion } from "@/lib/motion"

const GAP = 30
const REACH = 190

/**
 * The hero's dot grid, drawn on a canvas so it can react: a slow swell passes through it, and near the
 * pointer the dots grow, take the brand colour and lean away. It rests when the hero is off screen.
 */
export function HeroDots({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const c = canvas?.getContext("2d")
    if (!canvas || !c) return
    const still = prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches
    let w = 0
    let h = 0
    let frame = 0
    let visible = true
    const mouse = { x: -999, y: -999, on: 0, want: 0 }

    const draw = (time: number) => {
      const dark = document.documentElement.classList.contains("dark")
      c.clearRect(0, 0, w, h)
      mouse.on += (mouse.want - mouse.on) * 0.08
      const rest = dark ? "255,255,255" : "30,27,107"
      const lit = dark ? "226,120,218" : "163,0,152"
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const swell = still ? 0.3 : (Math.sin(x * 0.006 + y * 0.009 - time * 0.0011) + 1) / 2
          const dx = x - mouse.x
          const dy = y - mouse.y
          const d = Math.hypot(dx, dy)
          const near = d < REACH ? (1 - d / REACH) ** 2 * mouse.on : 0
          const push = near * 16
          c.fillStyle = near > 0.02 ? `rgba(${lit},${0.25 + near * 0.75})` : `rgba(${rest},${0.08 + swell * 0.16})`
          c.beginPath()
          c.arc(x + (dx / (d || 1)) * push, y + (dy / (d || 1)) * push, 0.9 + swell * 0.5 + near * 3, 0, 6.3)
          c.fill()
        }
      }
    }
    const loop = (time: number) => {
      draw(time)
      frame = requestAnimationFrame(loop)
    }
    const run = () => {
      cancelAnimationFrame(frame)
      if (still) draw(0)
      else if (visible) frame = requestAnimationFrame(loop)
    }

    const size = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      c.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (still) draw(0)
    })
    size.observe(canvas)
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      run()
    })
    seen.observe(canvas)
    const theme = new MutationObserver(() => still && draw(0))
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.want = mouse.y > 0 && mouse.y < h ? 1 : 0
    }
    if (!still) window.addEventListener("pointermove", move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      seen.disconnect()
      theme.disconnect()
      window.removeEventListener("pointermove", move)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={className} />
}
