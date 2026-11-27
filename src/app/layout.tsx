import type { Metadata } from "next"
import { Geist_Mono, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { Providers } from "@/app/providers"
import { GoogleAnalytics } from "@/components/analytics/google-analytics"
import { JsonLd } from "@/components/seo/json-ld"
import { siteJsonLd } from "@/i18n/structured-data"
import { htmlLang } from "@/i18n/types"
import { getSeoRequestContext, getSiteMetadata } from "@/i18n/server"

import "./globals.css"

const notoSans = Noto_Sans_JP({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
})

const notoSerif = Noto_Serif_JP({
  variable: "--font-heading-jp",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await getSiteMetadata()),
    verification: {
      google: "6o-4wNCwadTjkJYYFiwerPwJ-iTngPwMncbsbxmkF4g",
      other: { "p:domain_verify": "953dd48dc7fb1bd3f38d7f92616e4678" },
    },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { locale } = await getSeoRequestContext()

  return (
    <html
      lang={htmlLang(locale)}
      suppressHydrationWarning
      className={`${notoSans.variable} ${notoSerif.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <JsonLd data={siteJsonLd(locale)} />
        <Providers initialLocale={locale}>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </Providers>
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
