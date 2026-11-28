import { getContactEmail } from "@/data/site-contact"
import type { Locale } from "@/i18n/types"
import { localizePath } from "@/i18n/routing"
import { absoluteUrl, SITE_ORIGIN } from "@/i18n/seo"

/**
 * 構造化データ（JSON-LD）。
 * 個人名・住所は載せない方針（屋号・メール・サイトのみ）。
 */

type JsonLd = Record<string, unknown>

export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`

const inLanguage: Record<Locale, string> = {
  ja: "ja",
  en: "en",
  zh: "zh-Hant",
}

const orgDescription: Record<Locale, string> = {
  ja: "日本各地の抹茶・碾茶・ほうじ茶を、カフェ・食品メーカー・ブランド・輸入事業者向けに卸売・輸出する松壽園（SHOJUEN）。",
  en: "SHOJUEN supplies Japanese matcha, tencha and hojicha to cafes, food manufacturers, brands and importers, sourced from producers across Japan.",
  zh: "松壽園 SHOJUEN 向咖啡館、食品製造商、品牌商與進口商批發並出口來自日本各產地的抹茶、碾茶與焙茶。",
}

export function organizationJsonLd(locale: Locale): JsonLd {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "松壽園",
    alternateName: ["SHOJUEN", "松壽園 SHOJUEN"],
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/shojuen-logo.png"),
      width: 1536,
      height: 1024,
    },
    email: getContactEmail(),
    description: orgDescription[locale],
    areaServed: "Worldwide",
    knowsAbout: ["Matcha", "Tencha", "Hojicha", "Japanese green tea", "Chawan"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: getContactEmail(),
      url: absoluteUrl(localizePath("/contact", locale)),
      availableLanguage: ["Japanese", "English"],
    },
  }
}

export function websiteJsonLd(locale: Locale): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl(localizePath("/", locale)),
    name: locale === "ja" ? "松壽園" : "SHOJUEN",
    inLanguage: inLanguage[locale],
    publisher: { "@id": ORGANIZATION_ID },
  }
}

export function siteJsonLd(locale: Locale): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationJsonLd(locale), websiteJsonLd(locale)],
  }
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: Locale
): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localizePath(item.path, locale)),
    })),
  }
}

export function articleJsonLd({
  locale,
  slug,
  headline,
  description,
  datePublished,
  dateModified,
  image,
  section,
  homeName,
  journalName,
}: {
  locale: Locale
  slug: string
  headline: string
  description: string
  datePublished: string
  dateModified?: string
  image?: string
  section?: string
  homeName: string
  journalName: string
}): JsonLd {
  const url = absoluteUrl(localizePath(`/journal/${slug}`, locale))

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: headline.slice(0, 110),
        description,
        inLanguage: inLanguage[locale],
        datePublished,
        dateModified: dateModified ?? datePublished,
        image: image ? [absoluteUrl(image)] : [absoluteUrl("/images/og/og-tsukubai.jpg")],
        articleSection: section,
        // 別の script ブロックの @id 参照に頼らず、記事内で完結させる
        author: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: locale === "ja" ? "松壽園" : "SHOJUEN",
          url: absoluteUrl("/"),
        },
        publisher: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: locale === "ja" ? "松壽園" : "SHOJUEN",
          url: absoluteUrl("/"),
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/images/shojuen-logo.png"),
          },
        },
        isPartOf: { "@id": WEBSITE_ID },
      },
      breadcrumbJsonLd(
        [
          { name: homeName, path: "/" },
          { name: journalName, path: "/journal" },
          { name: headline, path: `/journal/${slug}` },
        ],
        locale
      ),
    ],
  }
}

/** XSS 対策で `<` をエスケープして文字列化する（Next.js 公式ガイドの推奨）。 */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
