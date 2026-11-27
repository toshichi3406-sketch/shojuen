"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"

/**
 * Google Analytics 4。
 * Vercel の環境変数 NEXT_PUBLIC_GA_MEASUREMENT_ID（G-XXXXXXX）を設定したときだけ読み込む。
 * 未設定なら何も出力しない。社内用 WORKBOARD（/sales-kanban）では読み込まない。
 */
export function GoogleAnalytics() {
  const pathname = usePathname()
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null
  if (pathname?.startsWith("/sales-kanban")) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  )
}
