"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "motion/react"

/** `useReducedMotion` that starts as false, like the server, so markup that depends on it hydrates cleanly. */
export function useReducedMotionSafe() {
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && Boolean(reduced)
}
