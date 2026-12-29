"use client"

import { useEffect, useId, useState } from "react"

const RAYS = [
  "M12 2v2",
  "M12 20v2",
  "m4.93 4.93 1.41 1.41",
  "m17.66 17.66 1.41 1.41",
  "M2 12h2",
  "M20 12h2",
  "m6.34 17.66-1.41 1.41",
  "m19.07 4.93-1.41 1.41",
]

/**
 * Lucide's sun and moon as one drawing. The moon is a large disc with a round bite; for the sun the disc shrinks,
 * the bite moves away and the rays come out. The movement is in globals.css (.theme-icon).
 */
export function ThemeIcon({ sun }: { sun: boolean }) {
  const id = useId()
  const [shown, setShown] = useState(sun)

  // next-themes switches all transitions off while the colours change; start right after that.
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setShown(sun))
    })
    return () => cancelAnimationFrame(frame)
  }, [sun])

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      data-shape={shown ? "sun" : "moon"}
      className="theme-icon"
    >
      <mask id={`${id}-disc`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="white" stroke="none" />
        <circle className="bite inside" fill="black" stroke="none" />
      </mask>
      <mask id={`${id}-bite`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <circle className="disc outside" cx="12" cy="12" fill="white" stroke="none" />
      </mask>
      <g mask={`url(#${id}-disc)`}>
        <circle className="disc" cx="12" cy="12" />
      </g>
      <g mask={`url(#${id}-bite)`}>
        <circle className="bite" />
      </g>
      <g className="rays">
        {RAYS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  )
}
