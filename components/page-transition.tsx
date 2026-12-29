"use client"

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, useTransition, type CSSProperties } from "react"
import { useRouter } from "next/navigation"
import {
  COVER_MS,
  DRAW_MS,
  getPageTransition,
  IDLE,
  REVEAL_MS,
  setPageTransition,
  subscribePageTransition,
} from "@/lib/page-transition"

/** Lift the curtain anyway if a page never arrives. */
const GIVE_UP_MS = 12_000

/** The L from the logo, and the line a pen would follow to write it: up the stem, round the bowl, out to the arrow. */
const L_FACE =
  "M536 116C536 92 516 82 498 98L370 216C346 238 334 266 334 302V694C334 778 384 842 458 848C496 852 526 840 560 820L720 720C725.3 716 728 718 728 726V788C728 796 724 800 716 800H662C634 800 634 836 658 838H752C766.7 838 774 830 774 814V674C774 646 760 638 736 654L530 784C494 806 460 810 428 792C394 774 376 738 376 694V302C376 278 384 262 404 244L486 170C490 166 492 167.3 492 174V720C492 752 536 754 536 720Z"
const L_PEN =
  "M514 746V122C514 108 505 106 494 116L387 230C366 250 355 272 355 302V694C355 758 390 812 443 820C480 827 512 818 545 800L734 680C748 671 754 678 754 692V800C754 814 748 819 736 819H640"

const reveal = () => setPageTransition({ ...getPageTransition(), phase: "reveal", since: performance.now() })

export function PageTransition() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { phase, href, since, pushed } = useSyncExternalStore(subscribePageTransition, getPageTransition, () => IDLE)
  const rootRef = useRef<HTMLDivElement>(null)

  // Ask for the page straight away, but swap it in only once the curtain hides the old one.
  useEffect(() => {
    if (phase !== "cover" || pushed) return
    router.prefetch(href)
    const timer = window.setTimeout(() => {
      setPageTransition({ ...getPageTransition(), pushed: true })
      startTransition(() => router.push(href))
    }, COVER_MS)
    return () => window.clearTimeout(timer)
  }, [phase, pushed, href, router])

  // The page is in: finish the L if it is still being drawn, then lift the curtain.
  useEffect(() => {
    if (phase !== "cover" || !pushed) return
    const wait = isPending ? GIVE_UP_MS : Math.max(0, since + DRAW_MS - performance.now())
    const timer = window.setTimeout(reveal, wait)
    return () => window.clearTimeout(timer)
  }, [phase, pushed, isPending, since])

  useEffect(() => {
    if (phase !== "reveal") return
    const timer = window.setTimeout(() => setPageTransition(IDLE), REVEAL_MS)
    return () => window.clearTimeout(timer)
  }, [phase])

  // A new layout (language switch) mounts mid-transition: move its animations to where the old ones were.
  useLayoutEffect(() => {
    const { phase, since } = getPageTransition()
    if (phase === "idle") return
    const elapsed = performance.now() - since
    rootRef.current?.getAnimations({ subtree: true }).forEach((animation) => {
      animation.currentTime = elapsed
    })
  }, [])

  // Coming back to a page the browser kept in memory while it was covered.
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setPageTransition(IDLE)
    }
    window.addEventListener("pageshow", onPageShow)
    return () => window.removeEventListener("pageshow", onPageShow)
  }, [])

  if (phase === "idle") return null

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-phase={phase}
      className="page-transition"
      style={
        {
          "--pt-cover": `${COVER_MS}ms`,
          "--pt-draw": `${DRAW_MS}ms`,
          "--pt-reveal": `${REVEAL_MS}ms`,
        } as CSSProperties
      }
    >
      <svg viewBox="322 76 464 784" fill="none">
        <defs>
          <linearGradient id="pt-face" x1="530" y1="108" x2="406" y2="848" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF249C" />
            <stop offset="0.33" stopColor="#EF00A0" />
            <stop offset="0.59" stopColor="#B000AD" />
            <stop offset="0.78" stopColor="#5100AF" />
            <stop offset="1" stopColor="#090AA7" />
          </linearGradient>
          <radialGradient
            id="pt-tip"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(754 674.747) scale(200 111.551)"
          >
            <stop stopColor="#FF1794" />
            <stop offset="0.35" stopColor="#EB04A6" />
            <stop offset="0.68" stopColor="#8000AB" stopOpacity="0.7" />
            <stop offset="1" stopColor="#4000B3" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pt-rim" x1="502" y1="94" x2="422" y2="842" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFB5DF" />
            <stop offset="0.37" stopColor="#FF2FC6" />
            <stop offset="0.7" stopColor="#9C29F4" />
            <stop offset="1" stopColor="#4358FA" />
          </linearGradient>
          <mask id="pt-pen" maskUnits="userSpaceOnUse" x="322" y="76" width="464" height="784">
            <path className="page-transition-pen" d={L_PEN} pathLength={1} stroke="#fff" strokeWidth="64" />
          </mask>
        </defs>
        <g mask="url(#pt-pen)">
          <path d={L_FACE} fill="url(#pt-face)" />
          <path d={L_FACE} fill="url(#pt-tip)" />
          {/* The logo's lit edge: on black, the navy end of the L would sink into the page without it. */}
          <path className="hidden dark:block" d={L_FACE} stroke="url(#pt-rim)" strokeWidth="7" />
          {/* Only seen when a page is slow: a beam of light that keeps running through the tube. */}
          <path
            className="page-transition-glint"
            d={L_PEN}
            pathLength={1}
            stroke="#fff"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  )
}
