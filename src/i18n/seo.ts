import type { Metadata } from "next"

import type { Locale } from "@/i18n/types"
import { localizePath, stripLocalePrefix } from "@/i18n/routing"

export const SITE_ORIGIN = "https://www.ochanoshojuen.com"

/** SNS共有時の既定画像（1200×630）。ルート別の画像がなければこれを使う。 */
export const DEFAULT_OG_IMAGE = "/images/og/og-tsukubai.jpg"

const ogImageAlt: Record<Locale, string> = {
  ja: "竹の筧と、木漏れ日の当たる石のつくばい",
  en: "A bamboo spout over a stone tsukubai basin in dappled garden light",
  zh: "竹筧與灑落樹影的石製蹲踞",
}

type SeoText = {
  title: string
  description: string
}

export type SeoRoute =
  | "wholesale"
  | "matcha"
  | "chawan"
  | "producers"
  | "journal"
  | "howTo"
  | "contact"
  | "singapore"

export const siteSeo: Record<Locale, SeoText> = {
  ja: {
    title: "松壽園｜抹茶・碾茶・ほうじ茶の卸売・輸出",
    description:
      "松壽園（SHOJUEN）は、宇治・八女・嬉野・鹿児島など日本各地の抹茶・碾茶・ほうじ茶を、カフェ、飲料・食品ブランド、輸入・卸売事業者向けにご提案する卸売・輸出の窓口です。用途、味、色、数量、ご予算に合わせて、サンプルから継続供給までご相談いただけます。",
  },
  en: {
    title: "SHOJUEN | Japanese Matcha, Tencha & Hojicha Wholesale",
    description:
      "SHOJUEN supplies Japanese matcha, tencha and hojicha from Uji, Yame, Kagoshima and more to cafés, brands and importers, from first samples to ongoing export.",
  },
  zh: {
    title: "松壽園 SHOJUEN｜日本抹茶・碾茶・焙茶批發與出口",
    description:
      "松壽園 SHOJUEN 為咖啡館、飲品與食品品牌、進口商及經銷商，提供宇治、八女、嬉野、鹿兒島等日本各地的抹茶、碾茶與焙茶批發與出口服務。可依用途、風味、色澤、採購量與預算選品，從樣品到長期供貨皆可洽詢。",
  },
}

const routeSeo: Record<SeoRoute, Record<Locale, SeoText>> = {
  wholesale: {
    ja: {
      title: "WHOLESALE · 抹茶・日本茶の卸売・輸出｜抹茶は1kgから",
      description:
        "カフェ、飲料・製菓・食品ブランド、輸入・卸売事業者向けの、抹茶・碾茶・ほうじ茶の卸売・輸出窓口です。用途、味、色、数量、ご予算をお聞かせいただければ、産地や製法の異なる候補からサンプルを含めてご提案します。抹茶は1kgから、サンプルは有償で30gから。80種類以上を扱い、17の国と地域への出荷実績があります。",
    },
    en: {
      title: "WHOLESALE · Japanese Matcha Wholesale from 1 kg",
      description:
        "Japanese matcha wholesale from 1 kg, with paid samples from 30 g. 80+ matchas, supplied to 17 countries and regions. Tencha and hojicha too, for cafés, brands and importers.",
    },
    zh: {
      title: "WHOLESALE · 日本抹茶批發・出口｜1公斤起",
      description:
        "面向咖啡館、飲品・烘焙・食品品牌、進口商與經銷商的日本抹茶、碾茶與焙茶批發・出口窗口。請告訴我們用途、風味、色澤、採購量與預算，我們將從不同產地與製法中提出包含樣品的建議，抹茶1公斤起批發、付費樣品30克起，經手抹茶超過80種，已供貨至17個國家與地區。",
    },
  },
  matcha: {
    ja: {
      title: "THE MATCHA · 抹茶図鑑",
      description:
        "抹茶図鑑。日本の抹茶について、産地、品種、覆下栽培、石臼挽きなどの製法、色、香り、味わいの違いを解説します。カフェのラテ用から茶道まで、用途に合う抹茶選びの参考になる情報を松壽園SHOJUENがまとめています。",
    },
    en: {
      title: "THE MATCHA · Japanese Matcha Guide",
      description:
        "A practical guide to Japanese matcha: origins, cultivars, shade growing, stone milling, color, aroma and flavor, and choosing matcha for lattes or tea ceremony.",
    },
    zh: {
      title: "THE MATCHA · 日本抹茶指南",
      description:
        "日本抹茶指南。介紹日本抹茶的產地、品種、覆下栽培、石臼研磨等製法，以及色澤、香氣與風味的差異。從咖啡館拿鐵用到茶道，提供挑選適合用途之抹茶的參考。",
    },
  },
  chawan: {
    ja: {
      title: "CHAWAN · 有田焼の抹茶碗カタログ（佐賀）",
      description:
        "抹茶を点てて楽しむための抹茶碗カタログ。有田の窯元でつくられた器を、釉薬の表情、形、大きさ、使い方とあわせて紹介します。松壽園SHOJUENが選んだ器をご覧いただけるほか、カフェや店舗でのお取り扱い、まとまった数量のご相談も承ります。",
    },
    en: {
      title: "CHAWAN · Handmade Arita Ware Matcha Bowls (Chawan)",
      description:
        "Japanese matcha bowls made at a kiln in Arita, with notes on glaze, form, size and use. Shops and cafés can also inquire about wholesale and larger quantities.",
    },
    zh: {
      title: "CHAWAN · 日本抹茶碗",
      description:
        "精選在佐賀有田窯元製作的日本抹茶碗，從釉色的表情、器形、尺寸到實際點茶時的使用方式逐一介紹。店舖與咖啡館的批發及較大數量採購，也歡迎洽詢。",
    },
  },
  producers: {
    ja: {
      title: "PRODUCERS · 生産者と産地",
      description:
        "抹茶・碾茶づくりに向き合う生産者と産地を紹介します。茶園の土や標高、品種、覆下栽培、蒸しや石臼挽きなどの製茶工程まで、松壽園SHOJUENが現地を訪ねて見聞きしたことを記録しています。仕入れ先の背景を知りたい方にも。",
    },
    en: {
      title: "PRODUCERS · Tea Makers & Origins",
      description:
        "Field notes from Japanese matcha and tencha producers: soil, elevation, cultivars, shade growing and processing, recorded by SHOJUEN on visits to each region.",
    },
    zh: {
      title: "PRODUCERS · 茶農與產地",
      description:
        "介紹致力於抹茶與碾茶製作的生產者與產地。從茶園的土壤、海拔、品種、覆下栽培，到蒸青與石臼研磨等製茶工序，記錄松壽園 SHOJUEN 走訪現地的所見所聞。",
    },
  },
  journal: {
    ja: {
      title: "JOURNAL",
      description:
        "松壽園SHOJUENのJournal。宇治・八女・嬉野・有田など産地への取材ノート、覆下栽培や品種、石臼挽きといった抹茶・碾茶の話、茶会や器の話まで、現地取材と実際の飲み比べを交えながら日本茶の文化を記録しています。",
    },
    en: {
      title: "JOURNAL",
      description:
        "SHOJUEN Journal: field notes from Uji, Yame, Ureshino and Arita, plus matcha and tencha topics like shade growing and stone milling, tea gatherings and bowls.",
    },
    zh: {
      title: "JOURNAL",
      description:
        "松壽園 SHOJUEN 的 Journal。收錄宇治、八女、嬉野、有田等產地的採訪筆記，覆下栽培、品種、石臼研磨等抹茶與碾茶的知識，以及茶會與器物的故事。",
    },
  },
  howTo: {
    ja: {
      title: "HOW TO · 抹茶の点て方・楽しみ方",
      description:
        "抹茶の点て方・楽しみ方のガイド。薄茶と濃茶の違い、湯温、抹茶と湯の量、茶筅の振り方といった基本から、抹茶ラテやソーダ割りなど今の飲み方まで、ご家庭やカフェで抹茶をおいしく楽しむための実践的なポイントをまとめています。",
    },
    en: {
      title: "HOW TO · Prepare & Enjoy Matcha",
      description:
        "How to prepare matcha: usucha and koicha, water temperature, ratios, whisking with a chasen, and modern serves such as matcha lattes and soda.",
    },
    zh: {
      title: "HOW TO · 抹茶沖泡與品飲",
      description:
        "抹茶沖泡與品飲指南。從薄茶與濃茶的差別、水溫、抹茶與水量、茶筅的刷法等基本功，到抹茶拿鐵、氣泡水調飲等現代喝法，整理在家或咖啡館享用美味抹茶的實用重點。",
    },
  },
  contact: {
    ja: {
      title: "CONTACT · お問い合わせ",
      description:
        "松壽園SHOJUENへのお問い合わせページです。抹茶・碾茶・ほうじ茶の卸売や輸出、サンプルのご依頼、抹茶碗のお取り扱いなど、お気軽にご連絡ください。卸売のご相談は、用途と数量をお知らせいただくと、合う候補をご提案しやすくなります。",
    },
    en: {
      title: "CONTACT · SHOJUEN",
      description:
        "Contact SHOJUEN about matcha, tencha and hojicha wholesale, export, samples or matcha bowls. Sharing your use and volume helps us suggest the right options.",
    },
    zh: {
      title: "CONTACT · 聯絡松壽園",
      description:
        "聯絡松壽園 SHOJUEN。歡迎洽詢日本抹茶、碾茶與焙茶的批發與出口、樣品需求，以及抹茶碗的採購。洽詢批發時，若能告知用途與數量，我們能更準確地提出建議。",
    },
  },
  singapore: {
    ja: {
      title: "Singapore · シンガポール向け抹茶・日本茶卸",
      description:
        "シンガポールのカフェ、飲料ブランド、小売、輸入事業者向けに、日本各地の抹茶・碾茶・ほうじ茶をご提案します。用途、味、色、数量、ご予算に合わせて候補を絞り、サンプルから輸出・継続供給までご相談いただけます。",
    },
    en: {
      title: "Singapore · Japanese Matcha Wholesale",
      description:
        "Japanese matcha, tencha and hojicha wholesale for cafes, beverage brands, retailers and importers in Singapore. Selected around use, flavor, color, volume and target cost.",
    },
    zh: {
      title: "Singapore · 新加坡日本抹茶批發",
      description:
        "面向新加坡咖啡館、飲品品牌、零售商與進口商，提供日本各地的抹茶、碾茶與焙茶批發。依用途、風味、色澤、採購量與預算協助選品，從樣品到出口與長期供貨皆可洽詢。",
    },
  },
}

const brand: Record<Locale, string> = {
  ja: "松壽園",
  en: "SHOJUEN",
  zh: "松壽園 SHOJUEN",
}

const ogLocale: Record<Locale, string> = {
  ja: "ja_JP",
  en: "en_US",
  zh: "zh_TW",
}

const routeOgImage: Partial<Record<SeoRoute, { url: string; alt: Record<Locale, string> }>> = {
  wholesale: {
    url: "/images/og/og-wholesale.jpg",
    alt: {
      ja: "鹿児島の茶畑",
      en: "Tea gardens in Kagoshima, Japan",
      zh: "日本鹿兒島的茶園",
    },
  },
  chawan: {
    url: "/images/og/og-chawan.jpg",
    alt: {
      ja: "青釉の抹茶椀",
      en: "Blue-glazed Japanese matcha bowl",
      zh: "青釉日本抹茶碗",
    },
  },
}

export function getRouteOgImage(route: SeoRoute, locale: Locale) {
  const image = routeOgImage[route]
  return image ? { url: image.url, alt: image.alt[locale] } : undefined
}

export function brandName(locale: Locale): string {
  return brand[locale]
}

export function getRouteSeo(route: SeoRoute, locale: Locale): SeoText {
  return routeSeo[route][locale]
}

export function absoluteUrl(pathname: string): string {
  return new URL(pathname || "/", SITE_ORIGIN).toString()
}

export function languageAlternates(pathname: string) {
  const basePath = stripLocalePrefix(pathname)

  return {
    ja: absoluteUrl(localizePath(basePath, "ja")),
    en: absoluteUrl(localizePath(basePath, "en")),
    "zh-Hant": absoluteUrl(localizePath(basePath, "zh")),
    "x-default": absoluteUrl(localizePath(basePath, "ja")),
  }
}

export function buildLocalizedMetadata({
  locale,
  publicPathname,
  title,
  description,
  root = false,
  image,
}: {
  locale: Locale
  publicPathname: string
  title: string
  description: string
  root?: boolean
  image?: { url: string; alt: string }
}): Metadata {
  const canonical = absoluteUrl(publicPathname)
  const ogImage = image ?? { url: DEFAULT_OG_IMAGE, alt: ogImageAlt[locale] }
  const fullTitle = root ? title : `${title} | ${brand[locale]}`
  const alternateLocale = Object.values(ogLocale).filter(
    (value) => value !== ogLocale[locale]
  )

  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: root
      ? {
          default: title,
          template: `%s | ${brand[locale]}`,
        }
      : title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(publicPathname),
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: brand[locale],
      title: fullTitle,
      description,
      locale: ogLocale[locale],
      alternateLocale,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  }
}
