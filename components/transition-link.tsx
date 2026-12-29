"use client"

import NextLink from "next/link"
import type { ComponentProps } from "react"
import { startPageTransition } from "@/lib/page-transition"

/** `next/link` that plays the page transition. New tabs, downloads and other sites behave as usual. */
export default function Link({ onNavigate, ...props }: ComponentProps<typeof NextLink>) {
  const { href, replace } = props

  return (
    <NextLink
      {...props}
      onNavigate={(event) => {
        let prevented = false
        onNavigate?.({
          preventDefault: () => {
            prevented = true
            event.preventDefault()
          },
        })
        if (prevented || replace || typeof href !== "string") return
        if (startPageTransition(href)) event.preventDefault()
      }}
    />
  )
}
