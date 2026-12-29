"use client"

import { useEffect, useState } from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { ThemeIcon } from "@/components/theme-icon"
import { Button } from "@/components/ui/button"
import { prefersReducedMotion } from "@/lib/motion"

let latest: ViewTransition | undefined

/** Changes the theme in a circle that grows out of the button until it covers the page. At once where the browser can't. */
function spread(button: HTMLElement, change: () => void) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    change()
    return
  }
  const { left, top, width, height } = button.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const root = document.documentElement

  root.dataset.themeSpread = "" // The rules are in globals.css.
  const transition = document.startViewTransition(() => flushSync(change))
  latest = transition
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {}) // Skipped, e.g. by a second click; the theme has changed all the same.
  void transition.finished.finally(() => {
    if (latest === transition) delete root.dataset.themeSpread
  })
}

export function ModeToggle() {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <Button variant="outline" size="icon" aria-label="Toggle theme" className="relative shrink-0" />
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={(event) => spread(event.currentTarget, () => setTheme(isDark ? "light" : "dark"))}
      className="relative shrink-0"
    >
      {/* Shows the theme a click gives you, like its label. */}
      <ThemeIcon sun={isDark} />
    </Button>
  )
}
