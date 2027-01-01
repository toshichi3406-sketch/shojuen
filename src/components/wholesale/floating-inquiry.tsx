"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import { trackLeadEvent } from "@/lib/lead-tracking"
import { cn } from "@/lib/utils"

type Props = {
  href: string
  locale: string
  label: string
}

/** 卸ページの右下に常に出る「相談する」ボタン。 */
export function FloatingInquiry({ href, locale, label }: Props) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(() => setShown(true), 600)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <Link
      href={href}
      onClick={() =>
        trackLeadEvent("wholesale_cta_click", { location: "wholesale_floating", locale })
      }
      className={cn(
        "fixed bottom-4 right-4 z-40 rounded-full border border-white/15 bg-stone-950/90 px-5 py-2.5 text-sm font-medium tracking-wide text-white no-underline shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-500 ease-out hover:bg-stone-800 sm:bottom-6 sm:right-6",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      {label}
    </Link>
  )
}
