import type { MetadataRoute } from "next"

import { getPublishedArticles } from "@/data/articles"
import { absoluteUrl, languageAlternates } from "@/i18n/seo"
import { localizePath } from "@/i18n/routing"
import type { Locale } from "@/i18n/types"

const locales: Locale[] = ["ja", "en", "zh"]

const staticRoutes = [
  "/",
  "/the-matcha",
  "/chawan",
  "/producers",
  "/journal",
  "/how-to",
  "/wholesale",
  "/contact",
  "/singapore",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const published = getPublishedArticles()
  const articleRoutes = published.map((article) => `/journal/${article.slug}`)
  const articleDates = new Map(
    published.map((article) => [`/journal/${article.slug}`, article.publishedAt])
  )
  const latestArticleDate = published
    .map((article) => article.publishedAt)
    .sort()
    .at(-1)

  // 更新日が確かなページだけ lastModified を付ける（不正確な日付は Google に無視されるため）。
  const lastModifiedFor = (basePath: string): string | undefined =>
    articleDates.get(basePath) ??
    (basePath === "/journal" ? latestArticleDate : undefined)

  const localized: MetadataRoute.Sitemap = [...staticRoutes, ...articleRoutes].flatMap((basePath) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizePath(basePath, locale)),
      ...(lastModifiedFor(basePath)
        ? { lastModified: lastModifiedFor(basePath) }
        : {}),
      alternates: {
        languages: languageAlternates(basePath),
      },
      changeFrequency: basePath.startsWith("/journal") ? "weekly" : "monthly",
      priority:
        basePath === "/"
          ? 1
          : basePath === "/wholesale"
            ? 0.9
            : basePath.startsWith("/journal/")
              ? 0.6
              : 0.7,
    }))
  )

  // 抹茶ギフトのオーダーメイド（静的HTML。言語切り替えの対象外）
  const giftPages: MetadataRoute.Sitemap = ["/gift", "/gift/reason", "/gift/about", "/custom-gifts"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: path === "/gift" || path === "/custom-gifts" ? 0.8 : 0.6,
  }))

  return [...localized, ...giftPages]
}
