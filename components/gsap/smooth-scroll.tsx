"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "@studio-freight/lenis"

gsap.registerPlugin(ScrollTrigger)

export function SmoothScroll() {
  useEffect(() => {
    // Sections stream in and images load after ScrollTrigger has measured, so measure again once the
    // page's height settles. Needed on touch screens too, where Lenis does not run.
    let refreshTimer = 0
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250)
    }
    let height = 0
    const resizeObserver = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.height)
      if (next === height) return
      height = next
      scheduleRefresh()
    })
    resizeObserver.observe(document.body)
    window.addEventListener("load", scheduleRefresh)

    const stopRefresh = () => {
      window.removeEventListener("load", scheduleRefresh)
      resizeObserver.disconnect()
      window.clearTimeout(refreshTimer)
    }

    // Native scroll is smoother and cheaper on touch, and required under reduced motion.
    const native =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    if (native) return stopRefresh

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    // One clock for both: Lenis moves the page inside GSAP's tick, so scrubbed animations never lag a frame behind.
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onScroll = () => ScrollTrigger.update()
    lenis.on("scroll", onScroll)

    return () => {
      stopRefresh()
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.off("scroll", onScroll)
      lenis.destroy()
    }
  }, [])

  return null
}
