import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { articles, localize } from "@/data/articles"
import { getArticleCoverImage } from "@/data/journal-article-media"
import { JsonLd } from "@/components/seo/json-ld"
import { buildLocalizedMetadata } from "@/i18n/seo"
import { articleJsonLd } from "@/i18n/structured-data"
import { getSeoRequestContext } from "@/i18n/server"
import { JournalArticleClient } from "./journal-article-client"

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ lang?: string }>
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) return { title: "Article not found" }

  const { locale, publicPathname } = await getSeoRequestContext()
  const cover = getArticleCoverImage(slug)
  const lang = (await searchParams).lang
  const articleLanguage = article.title.ko && (lang === "ko" || lang === "ja" || lang === "en") ? lang : undefined
  const pageLanguage = articleLanguage ?? locale
  const title = article.seoTitle?.[pageLanguage] ?? localize(article.title, pageLanguage)
  const description = article.seoDescription?.[pageLanguage] ?? localize(article.excerpt, pageLanguage)

  const base = buildLocalizedMetadata({
    locale,
    publicPathname,
    title,
    description,
    image: cover ? { url: cover, alt: title } : undefined,
  })

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
    },
    robots: article.draft ? { index: false, follow: false } : undefined,
  }
}

export default async function JournalArticlePage({ params, searchParams }: Props) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) notFound()

  const lang = (await searchParams).lang
  const articleLanguage = article.title.ko && (lang === "ko" || lang === "ja" || lang === "en") ? lang : undefined
  const { locale } = await getSeoRequestContext()
  const cover = getArticleCoverImage(slug)

  return (
    <>
      {!article.draft && (
        <JsonLd
          data={articleJsonLd({
            locale,
            slug,
            headline: localize(article.title, locale),
            description: localize(article.excerpt, locale),
            datePublished: article.publishedAt,
            image: cover,
            section: localize(article.category, locale),
            homeName: { ja: "トップ", en: "Home", zh: "首頁" }[locale],
            journalName: "JOURNAL",
          })}
        />
      )}
      <JournalArticleClient slug={slug} article={article} articleLanguage={articleLanguage} />
    </>
  )
}
