"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, MessageSquare, X } from "lucide-react"

import { trackLeadEvent } from "@/lib/lead-tracking"
import { cn } from "@/lib/utils"

export type FloatingInquiryCopy = {
  title: string
  sub: string
  cta: string
  pill: string
  close: string
}

type Props = {
  href: string
  locale: string
  copy: FloatingInquiryCopy
}

/**
 * 卸ページの右下に常に出る「相談する」の小窓。
 * × で小さな丸いボタンにたためる（この閲覧中だけ覚える）。
 */
export function FloatingInquiry({ href, locale, copy }: Props) {
  const [shown, setShown] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem("shojuen_floating_inquiry") === "collapsed") {
        setCollapsed(true)
      }
    } catch {
      // 保存できない環境では毎回ひらいた状態で出す
    }
    const id = window.setTimeout(() => setShown(true), 600)
    return () => window.clearTimeout(id)
  }, [])

  const collapse = () => {
    setCollapsed(true)
    try {
      sessionStorage.setItem("shojuen_floating_inquiry", "collapsed")
    } catch {}
  }

  const expand = () => {
    setCollapsed(false)
    try {
      sessionStorage.removeItem("shojuen_floating_inquiry")
    } catch {}
  }

  const onClick = () =>
    trackLeadEvent("wholesale_cta_click", { location: "wholesale_floating", locale })

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-40 transition-all duration-500 ease-out sm:bottom-6 sm:right-6",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      {collapsed ? (
        <button
          type="button"
          onClick={expand}
          aria-label={copy.title}
          className="group flex items-center gap-2 rounded-full border border-white/15 bg-stone-950/90 py-3 pl-4 pr-5 text-sm text-white shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:bg-stone-900"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300/70" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
          </span>
          <MessageSquare className="size-4 text-emerald-100" aria-hidden />
          <span className="font-medium tracking-wide">{copy.pill}</span>
        </button>
      ) : (
        <div className="relative w-[17.5rem] overflow-hidden rounded-[1.6rem] border border-white/12 bg-stone-950/92 p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-md">
          <div
            className="pointer-events-none absolute -right-10 -top-12 size-36 rounded-full bg-emerald-400/15 blur-3xl"
            aria-hidden
          />
          <button
            type="button"
            onClick={collapse}
            aria-label={copy.close}
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full text-stone-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="size-4" aria-hidden />
          </button>
          <p className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.28em] text-emerald-200/85">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300/70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-300" />
            </span>
            WHOLESALE
          </p>
          <p className="mt-3 pr-6 font-heading text-lg font-medium leading-snug">
            {copy.title}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-400">{copy.sub}</p>
          <Link
            href={href}
            onClick={onClick}
            className="group mt-4 flex items-center justify-between rounded-full bg-emerald-100 px-5 py-2.5 text-sm font-medium text-stone-950 no-underline transition hover:bg-white"
          >
            {copy.cta}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      )}
    </div>
  )
}
