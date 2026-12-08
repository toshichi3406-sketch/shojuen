"use client"

import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { FadeIn } from "@/components/motion/fade-in"
import { buttonVariants } from "@/components/ui/button"
import { useLanguage } from "@/i18n/language-context"
import type { Locale } from "@/i18n/types"
import { trackLeadEvent } from "@/lib/lead-tracking"
import { cn } from "@/lib/utils"

type Topic = "tea" | "bowls"

type CtaText = { kicker: string; body: string; cta: string }

const text: Record<Topic, Record<Locale, CtaText>> = {
  tea: {
    ja: {
      kicker: "カフェ・ブランド・輸入事業者の方へ",
      body: "抹茶をお店や商品でお使いになりたい方は、卸売・輸出の窓口からご相談ください。用途と数量をお聞かせいただければ、サンプルを含めてご提案します。",
      cta: "卸売・輸出のご相談",
    },
    en: {
      kicker: "For cafés, brands & importers",
      body: "Looking to use Japanese matcha in your café, products or import line? Tell us your use and volume, and we'll suggest options, including samples.",
      cta: "Wholesale & export inquiry",
    },
    zh: {
      kicker: "致咖啡館・品牌・進口商",
      body: "若想將日本抹茶用於您的店舖、商品或進口業務，歡迎透過批發・出口窗口洽詢。請告訴我們用途與數量，我們將提出包含樣品在內的建議。",
      cta: "批發・出口諮詢",
    },
  },
  bowls: {
    ja: {
      kicker: "店舗・カフェの方へ",
      body: "抹茶碗をお店でお取り扱いになりたい方、カフェで使う器をお探しの方は、卸売の窓口からご相談ください。抹茶とあわせたご提案も承ります。",
      cta: "卸売のご相談",
    },
    en: {
      kicker: "For shops & cafés",
      body: "Want to stock Japanese matcha bowls in your shop, or need bowls for your café? Contact our wholesale desk. We can also suggest matcha to go with them.",
      cta: "Wholesale inquiry",
    },
    zh: {
      kicker: "致店舖・咖啡館",
      body: "若想在店舖銷售日本抹茶碗，或正在為咖啡館尋找器皿，歡迎透過批發窗口洽詢。也可搭配抹茶一併提案。",
      cta: "批發諮詢",
    },
  },
}

type Props = {
  /** Where the CTA sits, for lead tracking (e.g. "producers_page"). */
  location: string
  topic?: Topic
  tone?: "light" | "dark"
  className?: string
}

/**
 * In-content link to the wholesale page. Gives every English/Chinese content
 * page a contextual link to /wholesale (besides the header/footer nav).
 */
export function WholesaleCta({
  location,
  topic = "tea",
  tone = "light",
  className,
}: Props) {
  const { locale, hrefForLocale } = useLanguage()
  const t = text[topic][locale]
  const dark = tone === "dark"

  return (
    <FadeIn
      className={cn(
        "rounded-2xl border p-6 sm:p-8",
        dark
          ? "border-stone-500/30 bg-stone-900/60"
          : "border-primary/20 bg-primary/[0.04]",
        className
      )}
    >
      <p
        className={cn(
          "text-xs font-medium uppercase tracking-[0.3em]",
          dark ? "text-emerald-300/90" : "text-primary"
        )}
      >
        {t.kicker}
      </p>
      <p
        className={cn(
          "mt-4 max-w-3xl text-base leading-relaxed",
          dark ? "text-stone-200" : "text-foreground"
        )}
      >
        {t.body}
      </p>
      <Link
        href={hrefForLocale("/wholesale")}
        onClick={() =>
          trackLeadEvent("wholesale_cta_click", { location, locale })
        }
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-6 inline-flex items-center gap-2 rounded-full no-underline"
        )}
      >
        {t.cta}
        <ArrowRightIcon className="size-4 shrink-0" aria-hidden />
      </Link>
    </FadeIn>
  )
}
