import type { Locale } from "./types"
import type { MatchaEncyclopediaCh0Messages } from "./matcha-encyclopedia-ch0-messages"
import { matchaEncyclopediaCh0ByLocale } from "./matcha-encyclopedia-ch0-messages"

export type HowToBlock = {
  title: string
  subtitle: string
  items: { label: string; value: string }[]
}

export type Messages = {
  languageSwitcher: { label: string; ja: string; en: string; zh: string }
  nav: {
    ariaMain: string
    ariaMobile: string
    openMenu: string
    comingSoon: string
  }
  navItems: Record<
    | "home"
    | "matcha"
    | "chawan"
    | "producers"
    | "journal"
    | "howTo"
    | "wholesale"
    | "contact",
    { label: string; description: string }
  >
  footer: {
    aria: string
    blurb: string
    newsletter: string
    rightsSuffix: string
  }
  hero: {
    imageAlt: string
    title: string
    lead: string
    subtagline: string
    ctaWholesale: string
    ctaJournal: string
    scroll: string
  }
  /** Mid-page brand story. Empty title → section hidden (JA-only content). */
  homeStory: {
    title: string
    paragraphs: readonly string[]
  }
  wholesaleBanner: {
    kicker: string
    body: string
    lines: string
    replyNote: string
    cta: string
  }
  homeMatchaGallery: {
    kicker: string
    heading: string
    intro: string
    fallbackAlt: string
    imageAlts: readonly string[]
  }
  homeClosing: { title: string; body: string; contactLine: string; contactCta: string }
  contactPage: {
    title: string
    mailCta: string
    mailSubject: string
    backHome: string
    wholesaleTitle: string
    wholesaleIntro: string
    wholesaleFields: string
    form: {
      company: string
      country: string
      useCase: string
      product: string
      volume: string
      timing: string
      message: string
      optional: string
      selectPlaceholder: string
      useOptions: readonly string[]
      productOptions: readonly string[]
      submit: string
      note: string
    }
  }
  latest: {
    kicker: string
    heading: string
    intro: string
    min: string
    viewAll: string
  }
  producersPreview: {
    kicker: string
    heading: string
    intro: string
    cta: string
    cardImageAlt: string
  }
  producersPage: {
    heroKicker: string
    title: string
    intro: string
    jumpNavAria: string
    sectionSoil: string
    sectionProcess: string
    sectionCurator: string
  }
  journalPage: {
    introLead: string
    introStrong: string
    introRest: string
    /** Use "{n}" placeholder for article count */
    articleCount: string
    readArticle: string
    min: string
  }
  theMatchaPage: {
    heroKicker: string
    title: string
    introBefore: string
    introStrong: string
    introAfter: string
    imageAlt: string
  }
  encyclopediaCh0: MatchaEncyclopediaCh0Messages
  howToPage: {
    imageAlt: string
    kicker: string
    title: string
    introBefore: string
    introStrong: string
    introAfter: string
    modernTitle: string
    modernBodyBefore: string
    modernBodyStrong: string
    modernBodyAfter: string
    backHome: string
    blocks: HowToBlock[]
  }
  notFound: { title: string; body: string; backHome: string }
  journalArticle: {
    back: string
    min: string
    draftNote: string
    draftPreviewBanner: string
  }
  chawanPage: {
    heroKicker: string
    heroBadges: readonly string[]
    title: string
    heroLead: string
    heroScroll: string
    philKicker: string
    philLead: string
    /** Essay stanzas; may contain newlines for line breaks */
    philStanzas: readonly string[]
    clayKicker: string
    clayTitle: string
    claySub: string
    clayStanzas: readonly string[]
    quote: string
    quoteAuthor: string
    flowKicker: string
    flowTitle: string
    flowSteps: readonly { step: string; title: string; body: string }[]
    catalogKicker: string
    catalogTitle: string
    catalogLead: string
    filterAria: string
    filterAll: string
    /** Use "{n}" placeholder for item count */
    itemCount: string
    emptyFilter: string
    viewDetail: string
    colorLabel: string
    shapeLabel: string
    useLabel: string
    sizeLabel: string
    materialLabel: string
    careLabel: string
    refLabel: string
    madeToOrderNote: string
    inquireItem: string
    mailSubject: string
    closeLightbox: string
    prevPhoto: string
    nextPhoto: string
    photoLabel: string
    condKicker: string
    condTitle: string
    conditions: readonly { label: string; value: string }[]
    condNote: string
    leadKicker: string
    leadTitle: string
    leadBody: string
    workshopKicker: string
    workshopTitle: string
    workshopBody: string
    workshopCaptions: readonly string[]
    ctaTitle: string
    ctaBody: string
    ctaMail: string
    ctaContact: string
    colors: Record<
      "hakuji" | "sometsuke" | "seiji" | "ruri" | "kuro" | "kohiki",
      { label: string; blurb: string }
    >
    kinds: Record<"wan" | "nodate" | "katakuchi" | "chasen" | "kibako", string>
    zoomIn: string
    zoomOut: string
    zoomHint: string
    closeZoom: string
  }
}

const ja: Messages = {
  languageSwitcher: {
    label: "Language",
    ja: "日本語",
    en: "English",
    zh: "繁體中文",
  },
  nav: {
    ariaMain: "メイン",
    ariaMobile: "モバイルメイン",
    openMenu: "メニューを開く",
    comingSoon: "近日公開",
  },
  navItems: {
    home: { label: "トップ", description: "宇治・九州の抹茶卸" },
    matcha: { label: "抹茶図鑑", description: "産地・品種・挽き・味わい" },
    chawan: { label: "抹茶椀", description: "茶碗カタログ・卸提案" },
    producers: { label: "生産者紹介", description: "茶農家・茶師のこだわり" },
    journal: { label: "JOURNAL", description: "産地取材と碾茶の記録" },
    howTo: { label: "点て方", description: "濃茶・薄茶・モダンな楽しみ方" },
    wholesale: { label: "WHOLESALE", description: "卸売・輸出のご相談" },
    contact: { label: "お問い合わせ", description: "卸・取引・ご相談（メール）" },
  },
  footer: {
    aria: "フッター",
    blurb:
      "こだわった農家の抹茶・碾茶・ほうじ茶を、Journal を通じて国内外の業者様へ届けます。",
    newsletter: "英語のニュースレター（Substack）：茶園と抹茶業界の現場から",
    rightsSuffix: ". All rights reserved.",
  },
  hero: {
    imageAlt:
      "暗い石目の背景に茶筅と抹茶粉・点てた抹茶の泡が写ったビジュアル",
    title: "茶は、産地の物語ごと。",
    lead:
      "その物語に共感していただける方と、お取引をしております。",
    subtagline: "抹茶・ほうじ茶の卸",
    ctaWholesale: "卸売・輸出のご相談",
    ctaJournal: "Journal を読む",
    scroll: "Scroll",
  },
  homeStory: {
    title: "街のカフェや、地元に根差したこだわりのお店へ。",
    paragraphs: [
      "抹茶はいま世界的に品薄で、価格が上がり続けています。",
      "街のカフェや、地元に根差したこだわりのお店。それぞれのお店が大切にする一杯に合う茶を、産地を訪ね、味を確かめながら選んでいます。",
      "仕入れの値段は、量で決まります。",
      "松壽園は、抹茶とほうじ茶を扱う小さな卸です。宇治・八女・嬉野・鹿児島・宮崎の茶園や茶問屋を自分の足で回り、納得したものだけを取り扱っています。",
      "そのうち何点かは、海外向けの大口取引と同じ条件でまとめて買い付け、小分けにしてお届けするという形をとっています。仕入れの段階から価格を抑えられますので、小ロットのままでも、大口に近い価格でお使いいただけます。",
      "この形でご案内している銘柄は、数十グラムからお分けできます。まずは少しだけ試していただく、という形でも構いません。",
      "ただ、私どもが目指しているのは、安く売ることそのものではありません。",
      "良いお茶が、作る人にも使う人にも無理のない値段で回り続けること。産地が続き、お店が続き、私どもも続く。そういう関係を五十年先まで作りたいと思って、この仕事をしております。",
    ],
  },
  wholesaleBanner: {
    kicker: "【業務用・輸出向け】",
    body:
      "松壽園は、抹茶・碾茶・ほうじ茶の業務用・輸出向け卸の窓口です。現地で出会った農家と製茶所のこだわりを、あなたの一杯へ。",
    lines:
      "飲料・烘焙・再販など、用途や量に合わせてご相談ください。",
    replyNote: "メールでのご相談 →",
    cta: "卸売・輸出のご相談",
  },
  homeMatchaGallery: {
    kicker: "Visual",
    heading: "濃緑のかたち — 抹茶のビジュアル",
    intro:
      "ラテやグラスではなく、粉末・茶筅・黒い茶碗と石目の上で光る濃緑だけを切り取った画角です。碾茶が茶碗に至るまでのイメージを共有します。",
    fallbackAlt: "茶道イメージの抹茶写真",
    imageAlts: [
      "庭に据えられた石の手水鉢と、竹の樋",
      "青みがかった釉の有田焼の抹茶椀と、その共箱（木箱）",
      "朱塗りの盆にのせた抹茶椀・和菓子・湯呑",
      "畳の座敷から障子越しに望む、新緑の庭",
      "石台の上に斜めに並んだ三つの黒い茶碗と点てた抹茶",
      "和紙の照明が灯る、庭に面した古い廊下",
      "黒い天目茶碗の抹茶粉に、鉄瓶から湯を注ぐ瞬間と立ちのぼる湯気",
      "石臼の溝からあふれる、挽きたての鮮やかな抹茶の微粉",
      "漆塗りの棗にかけた竹の茶杓に山盛りの抹茶粉",
    ],
  },
  homeClosing: {
    title: "産地のこだわりを、業務用の一杯へ。",
    body:
      "碾茶は覆下栽培から蒸し、乾燥、石臼挽きまで、工程のすべてが茶碗の色と香りに刻まれます。松壽園では、こだわった農家と製茶所の仕事を Journal で記録しながら、抹茶・碾茶・ほうじ茶を国内外の業者様へ届けます。",
    contactLine: "お問い合わせはメールにてお願いいたします。",
    contactCta: "お問い合わせ",
  },
  contactPage: {
    title: "お問い合わせ",
    mailCta: "メールを送る",
    mailSubject: "【松壽園SHOJUEN】お問い合わせ",
    backHome: "トップへ戻る",
    wholesaleTitle: "■ 卸売・輸出のお問い合わせ",
    wholesaleIntro:
      "以下をお知らせください（すべて不要・分かる範囲で可）：",
    wholesaleFields:
      "・会社名 / 用途（飲料・烘焙・再販）\n・希望商品・数量（kg）\n・納品国・希望時期",
    form: {
      company: "会社名・ブランド名",
      country: "納品国",
      useCase: "用途",
      product: "希望商品",
      volume: "月間のおおよその使用量",
      timing: "希望時期",
      message: "ご相談内容",
      optional: "任意",
      selectPlaceholder: "選択してください",
      useOptions: ["カフェ・ラテ", "薄茶・ストレート", "菓子・食品", "小売・自社ブランド", "輸入・卸売", "その他"],
      productOptions: ["抹茶", "碾茶", "ほうじ茶", "茶碗", "まだ決まっていない"],
      submit: "入力内容でメールを作成",
      note: "ボタンを押すと、お使いのメールアプリに入力内容が入った状態で開きます。",
    },
  },
  latest: {
    kicker: "Journal",
    heading: "JOURNAL · 最新記事",
    intro:
      "覆下栽培の光環境、石臼の粒度、濃茶と薄茶の作法——碾茶と抹茶の専門的な記録をお届けします。",
    min: "分",
    viewAll: "JOURNAL 一覧へ",
  },
  producersPreview: {
    kicker: "Producers",
    heading: "厳選した碾茶の生産者",
    intro:
      "覆下の日数、蒸しの通熱、石臼の回転に宿る個性。松壽園SHOJUENが長く紹介したい生産者だけを載せています。",
    cta: "PRODUCERS 一覧へ",
    cardImageAlt: "黒い茶器と濃緑の抹茶・茶筅のイメージ写真",
  },
  producersPage: {
    heroKicker: "Producers",
    title: "生産者紹介",
    intro:
      "碾茶の香りは、覆下の日数と蒸しの一秒、石臼の回転に宿る。茶樹が根を下ろす土の履歴、品種選びの意図、そして碾茶工房のこだわりを、現地で何度も点て直しながら記録しています。",
    jumpNavAria: "生産者セクションへジャンプ",
    sectionSoil: "土壌と風土",
    sectionProcess: "碾茶・挽きの芯",
    sectionCurator: "目利きの視点",
  },
  journalPage: {
    introLead: "覆下栽培の光環境、蒸しの通熱、石臼の粒度、茶室の作法——",
    introStrong: "抹茶（碾茶）",
    introRest:
      "の文化と科学は、現場と文献にまたがる層を持っています。宇治・九州の産地を取材しながら、目利きの視点で記録します。",
    articleCount: "全 {n} 件",
    readArticle: "本文を読む",
    min: "分",
  },
  theMatchaPage: {
    heroKicker: "The Matcha",
    title: "抹茶図鑑",
    introBefore:
      "ラベルは同じ「抹茶」でも、遮光・殺青・揉捻・粉砕の組み合わせで中身は変わります。",
    introStrong: "第0章",
    introAfter:
      "は、その読み方の地図です。まず A / B / C の大枠を押さえ、農園・製茶所のレシピと向く用途を整理する参照章です。",
    imageAlt: "紙の上に並べた三種類の抹茶の色見本",
  },
  encyclopediaCh0: matchaEncyclopediaCh0ByLocale.ja,
  howToPage: {
    imageAlt: "白い器で濃茶を茶筅で練っているところ",
    kicker: "How to",
    title: "点て方・楽しみ方",
    introBefore: "濃茶と薄茶では、湯の量・温度・茶筅の動きの目的がまったく異なります。以下は稽古とカフェ双方で再現しやすい",
    introStrong: "ベースライン",
    introAfter: "です。流派・茶会の礼法がある場合は、そちらを優先してください。",
    modernTitle: "モダンな楽しみ方",
    modernBodyBefore: "抹茶ラテでは、牛乳の脂肪が香気を包み込みやすいため、",
    modernBodyStrong: "濃いめの碾茶",
    modernBodyAfter:
      "か、泡立て器で軽くエアレーションして香気を抜くとバランスが取りやすいです。ソーダ割りでは、微粉が沈殿しやすいのでよく混ぜ、氷の溶解で薄まる分を最初から濃い目にするのがコツです。",
    backHome: "トップへ戻る",
    blocks: [
      {
        title: "薄茶（うすちゃ）",
        subtitle: "碗の中で「きめ」を立てる",
        items: [
          {
            label: "湯温",
            value: "約 75〜85℃（沸かしすぎない。軟水が理想）",
          },
          {
            label: "抹茶量",
            value: "目安 2 ちゃしき（約 2g）／水 70ml 前後",
          },
          {
            label: "茶筅",
            value:
              "穗が細かいもの。W 字型で腕を素早く前後に動かし、泡立ちを確認",
          },
          { label: "待ち", value: "立てすぎない。表面に細かな泡が均一に乗れば完了" },
        ],
      },
      {
        title: "濃茶（こいちゃ）",
        subtitle: "粘度と旨味の塊を「解す」",
        items: [
          {
            label: "湯温",
            value: "やや低め 60〜70℃ 帯が多い（流派・銘柄で差あり）",
          },
          {
            label: "抹茶量",
            value: "目安 3.5〜4g 以上／少量の湯から開始し足すことも",
          },
          {
            label: "茶筅",
            value: "泡を立てない。碗底を這わせるようにゆっくり均一に",
          },
          {
            label: "待ち",
            value: "澱が出ないよう、一気にかき回しすぎない",
          },
        ],
      },
    ],
  },
  notFound: {
    title: "ページが見つかりません",
    body: "URL が変更されたか、記事がまだ公開されていない可能性があります。",
    backHome: "トップへ戻る",
  },
  journalArticle: {
    back: "← JOURNAL 一覧",
    min: "分",
    draftNote: "（本文は編集中です。データソースと図版を追って公開予定です。）",
    draftPreviewBanner:
      "プレビュー — この記事は未公開です。JOURNAL 一覧には表示されません。",
  },
  chawanPage: {
    heroKicker: "Chawan · 有田焼",
    heroBadges: ["有田焼", "陶器（土もの）", "受注で仕立てる", "世界に一つの表情"],
    title: "作風で選ぶ、抹茶椀。",
    heroLead:
      "取り扱う抹茶椀はすべて有田焼——ただし磁器ではなく、希少な陶器（土もの）。有田の格式ある技を宿しながら、土の温もりを手に届ける一碗です。まずは作風と種類から雰囲気をお選びください。窯元とともに、ご要望に応じて丁寧にお仕立てします。",
    heroScroll: "Scroll",
    philKicker: "Philosophy",
    philLead: "抹茶を点てる時間。",
    philStanzas: [
      "それは自分自身と静かに深く向き合う時であり、\n一期一会の出会いに心を尽くすもてなしの時であり、\n日々の暮らしをそっと彩る、ささやかなご褒美の時。\nどのような場面であっても根底にあるのは、人と自身をいたわる温かな眼差しです。",
      "手仕事によって生み出された抹茶椀は、慈しみ丁寧にお使いいただくことで、私たちの寿命よりも長くこの世に留まります。あなたが重ねてきたもてなしの記憶、自分と向き合った豊かな時間の温もり。そのすべてを「形」として宿し、子へ、孫へと世代を超えて継承できる存在です。",
      "凛とした美しさと圧倒的な頑丈さを兼ね備え、世界を魅了してきた有田焼。格式ある歴史を纏うこの器とともに、あなたの心を紡ぐ一服をお愉しみください。",
    ],
    clayKicker: "Arita · Pottery",
    clayTitle: "有田の、土もの。",
    claySub: "磁器の産地で、あえて陶器に挑む。",
    clayStanzas: [
      "肥前の地に息づくのは、気品ある磁器の美と、素朴で温かな陶器（土もの）の歴史。",
      "有田焼が誇る格式高い技法と洗練された精神を宿しながら、あえて「陶器」という表現に挑んでいます。磁器が主流の有田にあって、この土ものは希少な存在です。",
      "土の息づかいに応える独自の釉薬を纏わせ、有田の高度な焼きの技術によって命を吹き込まれた器は、土ものならではの優しい手触りと、永い時に耐えうる格別の品格を併せ持ちます。最高峰の技が生み出す、深みある一期一会の景色。世代を超えて心に寄り添う一服をお届けします。",
    ],
    quote: "やきものを通じて縁を結ぶ",
    quoteAuthor: "— 佐賀・有田の窯元とともに",
    flowKicker: "How to order",
    flowTitle: "ご注文の流れ",
    flowSteps: [
      {
        step: "01",
        title: "作風・種類を選ぶ",
        body: "色・釉調・形の「作風」と、碗・野点・片口・茶筅立て・木箱などの種類から、店舗やブランドに合う雰囲気をお選びください。方向性でのご指定で構いません。",
      },
      {
        step: "02",
        title: "ご相談・お見積り",
        body: "数量・納期・箱などのご要望を伺い、可否とお見積りをご案内します。量により受注生産となる場合は、リードタイム約1か月が目安です。",
      },
      {
        step: "03",
        title: "窯元で仕立ててお届け",
        body: "ご注文に応じ、有田の窯元で丁寧に仕立て、検品のうえお届けします。手仕事のため、まったく同じ表情はほかに一つとしてありません。特別な一碗として、お迎えください。",
      },
    ],
    catalogKicker: "Catalogue",
    catalogTitle: "作風カタログ",
    catalogLead:
      "素地は磁器ではなく陶器（土もの）。種類ごとにご覧いただき、作風（色・釉調）は各品目でお選びください。表情の違いは、この器の個性としてお楽しみください。",
    filterAria: "種類で絞り込み",
    filterAll: "すべて",
    itemCount: "全 {n} 点",
    emptyFilter: "該当する品目がありません。",
    viewDetail: "詳しく見る",
    colorLabel: "作風",
    shapeLabel: "形",
    useLabel: "用途",
    sizeLabel: "目安サイズ",
    materialLabel: "素材",
    careLabel: "諸説明",
    refLabel: "参照",
    madeToOrderNote:
      "手仕事のため、まったく同じ表情はほかに一つとしてありません。表情の違いは、この器の個性としてお楽しみください。",
    inquireItem: "この作風で相談する",
    mailSubject: "【松壽園SHOJUEN】抹茶椀（作風）のお問い合わせ",
    closeLightbox: "閉じる",
    prevPhoto: "前の写真",
    nextPhoto: "次の写真",
    photoLabel: "写真",
    condKicker: "Terms",
    condTitle: "お取引の目安",
    conditions: [
      { label: "最小ロット", value: "準備中" },
      { label: "納期", value: "量により約1か月" },
      { label: "木箱", value: "カタログ掲載あり" },
    ],
    condNote: "",
    leadKicker: "Lead time",
    leadTitle: "量によっては、受注生産でお届けします。",
    leadBody:
      "ご注文の数量によっては、窯元での受注生産となります。一碗ずつ丁寧に焼き上げるため、リードタイムはおよそ1か月ほどご覧いただけると幸いです。窯元と向き合い、あなたのための器を仕立てる——その特別なお時間も含めて、お愉しみください。",
    workshopKicker: "Workshop",
    workshopTitle: "制作の現場 — 有田焼の窯元から",
    workshopBody:
      "取り扱う抹茶椀は、佐賀・有田の窯元で一つひとつ手づくりされています。ろくろでの成形から高台削り、乾燥、焼成まで——作り手の手仕事の現場を、写真でご紹介します。",
    workshopCaptions: [
      "棚に並ぶ、成形したばかりの生地の椀",
      "ろくろで高台を削り出すご主人",
      "伏せて乾かす椀。削り出した高台がそろう",
      "釉薬の桶が並ぶ、工房の作業台",
    ],
    ctaTitle: "卸・取引のご相談",
    ctaBody:
      "数量・納期・箱付など、取引条件は案件ごとにご提案します。受注生産となる場合は、窯元で丁寧にお仕立てし、リードタイム約1か月を目安にご検討ください。",
    ctaMail: "メールで相談する",
    ctaContact: "お問い合わせページ",
    colors: {
      hakuji: { label: "白釉", blurb: "澄んだ白の釉。抹茶の緑を鮮やかに映す。" },
      sometsuke: { label: "藍絵", blurb: "呉須の藍で描く絵付け。端正な景色。" },
      seiji: { label: "青釉", blurb: "淡い青緑の釉。静かで奥行きのある景色。" },
      ruri: { label: "瑠璃釉", blurb: "深い藍一色。緑との鮮烈な対比。" },
      kuro: { label: "黒釉", blurb: "艶やかな黒と鉄釉。泡のきめが際立つ。" },
      kohiki: { label: "粉引", blurb: "白化粧のやわらかな白。経年の景色も。" },
    },
    kinds: {
      wan: "碗",
      nodate: "野点",
      katakuchi: "片口",
      chasen: "茶筅立て",
      kibako: "木箱",
    },
    zoomIn: "拡大",
    zoomOut: "縮小",
    zoomHint: "クリックで拡大・ドラッグで移動",
    closeZoom: "拡大を閉じる",
  },
}

const en: Messages = {
  languageSwitcher: {
    label: "Language",
    ja: "日本語",
    en: "English",
    zh: "繁體中文",
  },
  nav: {
    ariaMain: "Main",
    ariaMobile: "Main navigation (mobile)",
    openMenu: "Open menu",
    comingSoon: "Coming soon",
  },
  navItems: {
    home: { label: "HOME", description: "Uji & Kyushu matcha wholesale" },
    matcha: {
      label: "THE MATCHA",
      description: "Origin, cultivar, milling, flavor",
    },
    chawan: {
      label: "CHAWAN",
      description: "Matcha bowl catalog & wholesale",
    },
    producers: {
      label: "PRODUCERS",
      description: "Growers & tea craftspeople",
    },
    journal: { label: "JOURNAL", description: "Field notes & tencha records" },
    howTo: {
      label: "HOW TO",
      description: "Koicha, usucha & modern serves",
    },
    wholesale: {
      label: "WHOLESALE",
      description: "Wholesale & export",
    },
    contact: {
      label: "CONTACT",
      description: "Email us",
    },
  },
  footer: {
    aria: "Footer",
    blurb:
      "Matcha, tencha & hojicha from farmers and craftspeople we care about — delivered through our Journal.",
    newsletter: "Our newsletter on Substack: letters from Japan's tea fields",
    rightsSuffix: ". All rights reserved.",
  },
  hero: {
    imageAlt:
      "Ceremonial matcha on dark stone: green powder, foam in a black chawan, and a bamboo chasen",
    title:
      "Helping you serve a cup that carries the craftsperson's intent.",
    lead:
      "Shojuen is not a broker that simply lists tea. We work with farmers and mills we believe in, document their craft in our Journal, and propose the ideal cup tailored to each client's needs — from product development to export — delivering matcha, tencha & hojicha in Japan and abroad.",
    subtagline: "Farm-sourced · Wholesale · Export",
    ctaWholesale: "Wholesale & export inquiry",
    ctaJournal: "Read the Journal",
    scroll: "Scroll",
  },
  homeStory: {
    title: "",
    paragraphs: [],
  },
  wholesaleBanner: {
    kicker: "For business & export",
    body:
      "Shojuen is the B2B wholesale & export desk for matcha, tencha & hojicha — connecting craft from the field to your cup.",
    lines:
      "Beverage, baking, resale — tell us your use and volume; we're happy to discuss fit and samples.",
    replyNote: "Or email us →",
    cta: "Wholesale & export inquiry",
  },
  homeMatchaGallery: {
    kicker: "Visual",
    heading: "The shape of deep green",
    intro:
      "No milk, no glassware — only powder, chasen, dark bowls, and emerald light on slate. A shared visual shorthand for how tencha becomes the bowl in front of you.",
    fallbackAlt: "Ceremonial matcha still life",
    imageAlts: [
      "A stone water basin (tsukubai) with a bamboo spout in a garden",
      "A blue-glazed Arita matcha bowl beside its wooden presentation box",
      "A matcha bowl, wagashi sweet, and a cup on a red lacquer tray",
      "A fresh green garden seen through shoji screens from a tatami room",
      "Three black chawans in perspective on stone, nearest bowl whisked matcha",
      "An old corridor facing a garden, lit by a washi paper lamp",
      "Hot water poured from an iron kettle onto matcha powder in a black tenmoku bowl, steam rising",
      "Freshly stone-milled vivid matcha powder spilling from the grooves of a granite mill",
      "A bamboo chashaku heaped with matcha powder resting across a lacquer tea caddy",
    ],
  },
  homeClosing: {
    title: "From origin craft to your business cup.",
    body:
      "From shade-growing and steaming to drying and stone milling, every step of tencha leaves its mark in the bowl. Shojuen documents the work of farmers and mills we care about in our Journal, and delivers matcha, tencha & hojicha to businesses worldwide.",
    contactLine: "Please contact us by email.",
    contactCta: "Contact",
  },
  contactPage: {
    title: "Contact",
    mailCta: "Send email",
    mailSubject: "[SHOJUEN] Inquiry",
    backHome: "Back to home",
    wholesaleTitle: "Wholesale & export inquiries",
    wholesaleIntro:
      "Please share what you can (all fields optional):",
    wholesaleFields:
      "· Company name / use (beverage, baking, resale)\n· Product & quantity (kg)\n· Destination country & timing",
    form: {
      company: "Company / brand",
      country: "Destination country",
      useCase: "Use",
      product: "Product",
      volume: "Approx. monthly volume",
      timing: "Preferred timing",
      message: "Message",
      optional: "Optional",
      selectPlaceholder: "Select",
      useOptions: ["Cafe / latte", "Straight tea", "Bakery / food", "Retail / own brand", "Import / distribution", "Other"],
      productOptions: ["Matcha", "Tencha", "Hojicha", "Chawan", "Not decided yet"],
      submit: "Create email with these details",
      note: "This opens your email app with the information filled in so you can review it before sending.",
    },
  },
  latest: {
    kicker: "Journal",
    heading: "JOURNAL · Latest",
    intro:
      "Shade-growing light, stone-mill particle size, koicha & usucha technique — specialist notes on tencha and matcha.",
    min: "min",
    viewAll: "View all in JOURNAL",
  },
  producersPreview: {
    kicker: "Producers",
    heading: "Tencha producers we return to",
    intro:
      "Character lives in shade days, steam heat, and how the mill turns. Only growers we want to keep spotlighting — curated by 松壽園SHOJUEN.",
    cta: "Browse all producers",
    cardImageAlt: "Dark tea ware with vivid green matcha and a chasen",
  },
  producersPage: {
    heroKicker: "Producers",
    title: "Producers",
    intro:
      "Tencha's aroma lives in shade days, each second of steaming, and the turn of the mill. We record the history in the soil, intent in cultivar choice, and the craft of the workshop — tasting again and again in the field.",
    jumpNavAria: "Jump to producer sections",
    sectionSoil: "Soil & land",
    sectionProcess: "Tencha & milling",
    sectionCurator: "Tasting notes",
  },
  journalPage: {
    introLead: "Light under the shade, steam heat, particle size from the mill, etiquette in the tea room — ",
    introStrong: "matcha (tencha)",
    introRest:
      " holds layers that span field work and literature. We document Uji, Kyushu, and other origins with a curator's lens.",
    articleCount: "All {n} articles",
    readArticle: "Read article",
    min: "min",
  },
  theMatchaPage: {
    heroKicker: "The Matcha",
    title: "Matcha Encyclopedia",
    introBefore:
      'The label may say "matcha," but shading, fixation, rolling, and grinding change what is in the bag. ',
    introStrong: "Chapter 0",
    introAfter:
      " is the map — start with types A / B / C, then read each farm's recipe and best use.",
    imageAlt: "Three grades of matcha powder compared side by side on paper",
  },
  encyclopediaCh0: matchaEncyclopediaCh0ByLocale.en,
  howToPage: {
    imageAlt: "Whisking thick koicha in a white bowl with a bamboo chasen",
    kicker: "How to",
    title: "How to prepare & enjoy",
    introBefore:
      "Koicha and usucha differ completely in how much water you use, how hot it is, and what the chasen is trying to do. Below is an easy-to-repeat ",
    introStrong: "baseline",
    introAfter:
      " for both practice and café-style serves. If your school or ceremony has specific forms, follow those first.",
    modernTitle: "Modern serves",
    modernBodyBefore: "In a matcha latte, milk fat can wrap around aroma, so a ",
    modernBodyStrong: "stronger tencha",
    modernBodyAfter:
      " or a quick aeration with a frother can balance the cup. For soda splits, fine powder settles — stir well and start a bit stronger to account for dilution from the ice.",
    backHome: "Back to home",
    blocks: [
      {
        title: "Usucha (thin tea)",
        subtitle: "Raise fine foam in the bowl",
        items: [
          {
            label: "Water temp",
            value: "About 75–85°C (don't over-boil). Soft water is ideal.",
          },
          {
            label: "Matcha amount",
            value: "Roughly 2 chashaku scoops (~2 g) / ~70 ml water.",
          },
          {
            label: "Chasen",
            value:
              "Fine tines. Move the wrist quickly back and forth in a W shape; watch the foam form.",
          },
          {
            label: "Finish",
            value:
              "Don't over-whisk. Done when a fine, even foam covers the surface.",
          },
        ],
      },
      {
        title: "Koicha (thick tea)",
        subtitle: "Dissolve a dense mass of umami",
        items: [
          {
            label: "Water temp",
            value: "Often lower, around 60–70°C (varies by school and tea).",
          },
          {
            label: "Matcha amount",
            value:
              "Often 3.5–4 g or more / start with a little water and add more if needed.",
          },
          {
            label: "Chasen",
            value: "No foam. Glide slowly and evenly along the bowl bottom.",
          },
          {
            label: "Finish",
            value: "Avoid heavy stirring that leaves dregs or clumps.",
          },
        ],
      },
    ],
  },
  notFound: {
    title: "Page not found",
    body: "The URL may have changed, or this article is not published yet.",
    backHome: "Back to home",
  },
  journalArticle: {
    back: "← All JOURNAL articles",
    min: "min",
    draftNote:
      "(Full article in preparation — sources and figures to follow.)",
    draftPreviewBanner:
      "Preview — this article is not published yet and does not appear on the JOURNAL index.",
  },
  chawanPage: {
    heroKicker: "Chawan · Arita ware",
    heroBadges: ["Arita ware", "Pottery (earthenware)", "Made to order", "One of a kind"],
    title: "Choose your matcha bowl by style.",
    heroLead:
      "Every bowl we handle is Arita ware — not porcelain, but rare pottery (earthenware). Arita's storied craft, with the warmth of clay in the hand. Start by choosing a style and kind of ware. Together with the kiln, we carefully craft pieces to your request.",
    heroScroll: "Scroll",
    philKicker: "Philosophy",
    philLead: "The time of whisking matcha.",
    philStanzas: [
      "It is a quiet hour spent with yourself,\na moment of wholehearted hospitality for a once-in-a-lifetime encounter,\nand a small reward that gently steadies the day.\nWhatever the occasion, what lies beneath is a warm regard for people — and for oneself.",
      "A handcrafted matcha bowl, used with care and affection, can remain in this world longer than we do. The memory of hospitality you have layered, the warmth of time spent facing yourself — all of it can dwell in form, and be passed on from child to grandchild.",
      "Arita ware: poised beauty and remarkable strength that have captivated the world. With this vessel, wrapped in a storied past, enjoy a bowl of tea that weaves your heart.",
    ],
    clayKicker: "Arita · Pottery",
    clayTitle: "Arita, in clay.",
    claySub: "In a land of porcelain, we choose pottery.",
    clayStanzas: [
      "In Hizen live two histories: the refined beauty of porcelain, and the quiet warmth of pottery — of clay itself.",
      "Carrying Arita's exacting technique and cultivated spirit, we deliberately pursue expression in pottery. In a region known for porcelain, this earthenware is rare.",
      "Glazes that answer the breath of the clay, fired with Arita's advanced skill, yield bowls of gentle touch and lasting dignity. One-of-a-kind scenery born of the highest craft — a bowl of tea that stays with the heart, across generations.",
    ],
    quote: "Through pottery, we form a bond.",
    quoteAuthor: "— With a kiln in Arita, Saga",
    flowKicker: "How to order",
    flowTitle: "How ordering works",
    flowSteps: [
      {
        step: "01",
        title: "Choose style & kind",
        body: "Pick the mood by color, glaze, and form — and the kind of ware (bowl, nodate, katakuchi, chasen stand, wooden box). A direction is enough.",
      },
      {
        step: "02",
        title: "Consult & quote",
        body: "Tell us quantity, lead time, and boxing. We confirm feasibility and quote. Larger orders may be made to order — about one month lead time.",
      },
      {
        step: "03",
        title: "Crafted at the kiln and delivered",
        body: "We have each piece carefully made at an Arita kiln, inspected, and shipped. As handwork, no two expressions are ever the same — a bowl made for your order.",
      },
    ],
    catalogKicker: "Catalogue",
    catalogTitle: "Style catalogue",
    catalogLead:
      "The body is pottery — earthenware — not porcelain. Browse by kind; choose style (color and glaze) within each. Enjoy differences in expression as the character of each piece.",
    filterAria: "Filter by kind",
    filterAll: "All",
    itemCount: "{n} items",
    emptyFilter: "No items in this filter.",
    viewDetail: "View details",
    colorLabel: "Style",
    shapeLabel: "Form",
    useLabel: "Use",
    sizeLabel: "Approx. size",
    materialLabel: "Material",
    careLabel: "Care",
    refLabel: "Reference",
    madeToOrderNote:
      "As handwork, no two expressions are ever the same. Enjoy those differences as the character of each piece.",
    inquireItem: "Inquire about this style",
    mailSubject: "[SHOJUEN] Matcha bowl (style) inquiry",
    closeLightbox: "Close",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
    photoLabel: "Photo",
    condKicker: "Terms",
    condTitle: "Trade terms",
    conditions: [
      { label: "Minimum lot", value: "Coming soon" },
      { label: "Lead time", value: "About 1 month, by volume" },
      { label: "Wooden box", value: "See catalogue" },
    ],
    condNote: "",
    leadKicker: "Lead time",
    leadTitle: "Larger orders may be made to order.",
    leadBody:
      "Depending on quantity, pieces are made to order at the kiln — fired one by one with care. Please allow roughly one month of lead time. That wait is part of the craft: a bowl shaped with the kiln, for you.",
    workshopKicker: "Workshop",
    workshopTitle: "From the workshop — an Arita kiln",
    workshopBody:
      "Every matcha bowl we handle is made by hand at a kiln in Arita, Saga — from throwing and foot-trimming to drying and firing. A glimpse of the maker's process in photographs.",
    workshopCaptions: [
      "Freshly thrown greenware bowls lined up on the drying shelves",
      "The kiln owner trimming a foot ring on the wheel",
      "Bowls drying upside down, their trimmed foot rings aligned",
      "Buckets of glaze lined up on the workshop bench",
    ],
    ctaTitle: "Wholesale & trade inquiries",
    ctaBody:
      "We quote volume, lead time, and boxing per project. When made to order, pieces are carefully crafted at the kiln — please allow about one month.",
    ctaMail: "Email us",
    ctaContact: "Contact page",
    colors: {
      hakuji: { label: "White glaze", blurb: "A clear white glaze that shows matcha's green brightly." },
      sometsuke: { label: "Blue brushwork", blurb: "Cobalt-blue painted decoration — quiet and poised." },
      seiji: { label: "Blue-green glaze", blurb: "Pale blue-green glaze — quiet and deep." },
      ruri: { label: "Lapis glaze", blurb: "Deep blue in striking contrast with green." },
      kuro: { label: "Black glaze", blurb: "Lustrous black and iron glaze; foam stands out." },
      kohiki: { label: "Kohiki", blurb: "Soft white slip that ages beautifully." },
    },
    kinds: {
      wan: "Bowl",
      nodate: "Nodate",
      katakuchi: "Katakuchi",
      chasen: "Chasen stand",
      kibako: "Wooden box",
    },
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    zoomHint: "Click to zoom · drag to pan",
    closeZoom: "Close zoom",
  },
}

const zh: Messages = {
  languageSwitcher: {
    label: "語言",
    ja: "日本語",
    en: "English",
    zh: "繁體中文",
  },
  nav: {
    ariaMain: "主選單",
    ariaMobile: "行動版主選單",
    openMenu: "開啟選單",
    comingSoon: "即將推出",
  },
  navItems: {
    home: { label: "首頁", description: "宇治・九州抹茶批發" },
    matcha: { label: "抹茶圖鑑", description: "產地・品種・研磨・風味" },
    chawan: { label: "抹茶碗", description: "茶碗型錄・批發提案" },
    producers: { label: "生產者介紹", description: "茶農與茶師的講究" },
    journal: { label: "JOURNAL", description: "產地取材與碾茶紀錄" },
    howTo: { label: "點茶方式", description: "濃茶・薄茶・現代喝法" },
    wholesale: { label: "WHOLESALE", description: "批發・出口諮詢" },
    contact: { label: "聯絡我們", description: "批發・交易・諮詢（Email）" },
  },
  footer: {
    aria: "頁尾",
    blurb:
      "透過 Journal，將我們信賴的農家抹茶・碾茶・焙茶送達海內外業者。",
    newsletter: "英文電子報（Substack）：來自日本茶園與抹茶業界的現場",
    rightsSuffix: ". All rights reserved.",
  },
  hero: {
    imageAlt: "深色石紋背景上的茶筅、抹茶粉與點好的抹茶泡沫",
    title: "協助您呈現承載職人堅持的一杯。",
    lead:
      "松壽園不是只陳列茶葉的商社。我們與信賴的農家與製茶所合作，在 Journal 中記錄他們的堅持，並依商品開發、輸出等各業者的需求，提案最合適的一杯，將抹茶・碾茶・焙茶送達海內外。",
    subtagline: "嚴選農家 · 批發 · 出口",
    ctaWholesale: "批發・出口諮詢",
    ctaJournal: "閱讀 Journal",
    scroll: "Scroll",
  },
  homeStory: {
    title: "",
    paragraphs: [],
  },
  wholesaleBanner: {
    kicker: "【業務用・出口向】",
    body: "松壽園是抹茶・碾茶・焙茶的業務用・出口批發窗口。將現地遇見的農家與製茶所之堅持，送到您的一杯。",
    lines: "飲料・烘焙・再販等，依用途與數量歡迎洽詢。",
    replyNote: "或來信洽詢 →",
    cta: "批發・出口諮詢",
  },
  homeMatchaGallery: {
    kicker: "Visual",
    heading: "濃綠的樣貌 — 抹茶視覺",
    intro:
      "不是拿鐵或玻璃杯，而是只擷取粉末、茶筅、黑碗與石紋上閃耀的濃綠的畫面。分享碾茶化為一碗茶之前的意象。",
    fallbackAlt: "茶道意象的抹茶照片",
    imageAlts: [
      "庭園中的石造手水缽與竹製水樋",
      "青釉有田燒抹茶碗與其共箱（木盒）",
      "朱漆托盤上的抹茶碗、和菓子與湯吞",
      "自榻榻米座敷透過障子望見的新綠庭園",
      "石台上斜向排列的三個黑碗與點好的抹茶",
      "面向庭園、點著和紙燈的古老走廊",
      "鐵壺將熱水注入黑天目茶碗中抹茶粉的瞬間，蒸氣升起",
      "從石臼溝槽溢出的現磨鮮綠抹茶細粉",
      "竹製茶杓上山盛的抹茶粉，橫架於漆器棗罐邊緣",
    ],
  },
  homeClosing: {
    title: "將產地的堅持，化為業務用的一杯。",
    body:
      "碾茶從覆下栽培到蒸菁、乾燥、石臼研磨，每一道工序都刻印在茶碗的色與香裡。松壽園在 Journal 中記錄信賴的農家與製茶所，將抹茶・碾茶・焙茶送達海內外業者。",
    contactLine: "諮詢請以 Email 與我們聯繫。",
    contactCta: "聯絡我們",
  },
  contactPage: {
    title: "聯絡我們",
    mailCta: "寄送 Email",
    mailSubject: "【松壽園SHOJUEN】諮詢",
    backHome: "返回首頁",
    wholesaleTitle: "■ 批發・出口諮詢",
    wholesaleIntro: "請告知以下資訊（全部非必填，能提供的範圍即可）：",
    wholesaleFields:
      "・公司名 / 用途（飲料・烘焙・再販）\n・希望商品・數量（kg）\n・交貨國・希望時期",
    form: {
      company: "公司 / 品牌名稱",
      country: "出貨目的地",
      useCase: "用途",
      product: "希望商品",
      volume: "預估每月用量",
      timing: "希望時程",
      message: "洽詢內容",
      optional: "選填",
      selectPlaceholder: "請選擇",
      useOptions: ["咖啡館 / 拿鐵", "薄茶 / 純飲", "烘焙 / 食品", "零售 / 自有品牌", "進口 / 經銷", "其他"],
      productOptions: ["抹茶", "碾茶", "焙茶", "抹茶碗", "尚未決定"],
      submit: "帶入內容並開啟 Email",
      note: "點擊後會開啟您的 Email App，並自動帶入上述內容，送出前仍可自行修改。",
    },
  },
  latest: {
    kicker: "Journal",
    heading: "JOURNAL · 最新文章",
    intro:
      "覆下栽培的光環境、石臼的粒度、濃茶與薄茶的作法——為您送上碾茶與抹茶的專業紀錄。",
    min: "分鐘",
    viewAll: "前往 JOURNAL 列表",
  },
  producersPreview: {
    kicker: "Producers",
    heading: "嚴選的碾茶生產者",
    intro:
      "覆下的天數、蒸菁的透熱、石臼轉動間蘊含的個性。只刊載松壽園SHOJUEN想長期介紹的生產者。",
    cta: "前往 PRODUCERS 列表",
    cardImageAlt: "黑色茶具與濃綠抹茶、茶筅的意象照片",
  },
  producersPage: {
    heroKicker: "Producers",
    title: "生產者介紹",
    intro:
      "碾茶的香氣，蘊藏在覆下的天數、蒸菁的每一秒與石臼的轉動裡。茶樹紮根的土壤履歷、選擇品種的用意，以及碾茶工房的講究，我們在現場反覆點茶、反覆記錄。",
    jumpNavAria: "跳至生產者區塊",
    sectionSoil: "土壤與風土",
    sectionProcess: "碾茶・研磨之芯",
    sectionCurator: "鑑賞者的視角",
  },
  journalPage: {
    introLead: "覆下栽培的光環境、蒸菁的透熱、石臼的粒度、茶室的作法——",
    introStrong: "抹茶（碾茶）",
    introRest:
      "的文化與科學，擁有跨越現場與文獻的層次。我們往返於宇治、九州等產地，以鑑賞者的視角記錄。",
    articleCount: "共 {n} 篇",
    readArticle: "閱讀全文",
    min: "分鐘",
  },
  theMatchaPage: {
    heroKicker: "The Matcha",
    title: "抹茶圖鑑",
    introBefore:
      "標籤都是「抹茶」，覆下、殺青、揉捻、粉碎的組合不同，內容就不同。",
    introStrong: "第0章",
    introAfter:
      "是閱讀方式的地圖。先掌握 A / B / C 的大框架，再整理各茶園的配方與適合用途。",
    imageAlt: "紙上並排的三種抹茶色樣",
  },
  encyclopediaCh0: matchaEncyclopediaCh0ByLocale.zh,
  howToPage: {
    imageAlt: "在白碗中以茶筅練製濃茶",
    kicker: "How to",
    title: "點茶與品飲方式",
    introBefore:
      "濃茶與薄茶在用水量、溫度、茶筅動作的目的上完全不同。以下是在練習與咖啡店都容易重現的",
    introStrong: "基準",
    introAfter: "。若有流派或茶會的禮法，請以其為優先。",
    modernTitle: "現代喝法",
    modernBodyBefore: "抹茶拿鐵中，牛奶的脂肪容易包覆香氣，因此使用",
    modernBodyStrong: "濃一點的碾茶",
    modernBodyAfter:
      "，或以打泡器稍微打入空氣帶出香氣，較容易取得平衡。氣泡水調飲時細粉容易沉澱，要充分攪拌，並考量冰塊融化會稀釋，一開始就調濃一些是訣竅。",
    backHome: "返回首頁",
    blocks: [
      {
        title: "薄茶（usucha）",
        subtitle: "在碗中打出細緻的「泡沫」",
        items: [
          {
            label: "水溫",
            value: "約 75〜85℃（勿過度煮沸。軟水為佳）",
          },
          {
            label: "抹茶量",
            value: "約 2 杓（約 2g）／水約 70ml",
          },
          {
            label: "茶筅",
            value: "選穗較細者。以 W 字形快速前後運腕，觀察泡沫生成",
          },
          { label: "收尾", value: "勿過度打發。表面均勻覆上細泡即完成" },
        ],
      },
      {
        title: "濃茶（koicha）",
        subtitle: "化開黏稠而濃郁的鮮味團塊",
        items: [
          {
            label: "水溫",
            value: "多偏低 60〜70℃ 區間（依流派・品牌而異）",
          },
          {
            label: "抹茶量",
            value: "約 3.5〜4g 以上／可先以少量水開始再添加",
          },
          {
            label: "茶筅",
            value: "不打泡。如貼著碗底般緩慢均勻地移動",
          },
          {
            label: "收尾",
            value: "為避免產生沉渣，勿一口氣過度攪拌",
          },
        ],
      },
    ],
  },
  notFound: {
    title: "找不到頁面",
    body: "網址可能已變更，或文章尚未公開。",
    backHome: "返回首頁",
  },
  journalArticle: {
    back: "← JOURNAL 列表",
    min: "分鐘",
    draftNote: "（內文編輯中。將陸續補上資料來源與圖版後公開。）",
    draftPreviewBanner:
      "預覽 — 本文尚未公開，不會出現在 JOURNAL 列表。",
  },
  chawanPage: {
    heroKicker: "Chawan · 有田燒",
    heroBadges: ["有田燒", "陶器（土物）", "接單調製", "世界唯一的表情"],
    title: "以作風挑選抹茶碗。",
    heroLead:
      "所經手的抹茶碗皆為有田燒——但非磁器，而是稀少的陶器（土物）。承載有田的典雅技藝，同時將土的溫潤交到手上。請先從作風與種類挑選氛圍；我們將與窯元一同，依您的需求仔細調製。",
    heroScroll: "Scroll",
    philKicker: "Philosophy",
    philLead: "點茶的時光。",
    philStanzas: [
      "那是靜靜與自己深深相對的時刻，\n是為一期一會盡心款待的時刻，\n也是輕輕潤澤日常、小小犒賞自己的時刻。\n無論何種場合，底蘊皆是對人與自身溫柔的凝視。",
      "由手工孕育的抹茶碗，若以慈心與細意使用，便能比我們的壽命更久地留在世上。您所累積的款待記憶、與自己相對的豐饒時光的溫暖——皆可寄宿於「形」中，從子到孫、跨越世代而傳承。",
      "兼具凜然之美與非凡堅固、令世界傾心的有田燒。請與這件裹著典雅歷史的器物一道，盡情享受紡織心靈的一碗茶。",
    ],
    clayKicker: "Arita · Pottery",
    clayTitle: "有田的，土物。",
    claySub: "在磁器之鄉，敢於挑戰陶器。",
    clayStanzas: [
      "肥前之地，並存著氣品高雅的磁器之美，與素樸溫暖的陶器（土物）歷史。",
      "承載有田燒所誇耀的高超技法與洗練精神，我們卻敢於以「陶器」作為表現。在以磁器為主流的有田，這份土物顯得格外稀少。",
      "應和泥土呼吸的獨特釉藥，經有田高超的燒成技術注入生命——器物兼具土物獨有的柔和觸感，與經得起悠長歲月的格外品格。最高峰技藝所生的、富有深度的一期一會之景。將跨越世代、貼近心靈的一碗茶，送到您手中。",
    ],
    quote: "透過燒物，結下緣分。",
    quoteAuthor: "— 與佐賀・有田窯元同行",
    flowKicker: "How to order",
    flowTitle: "訂購流程",
    flowSteps: [
      {
        step: "01",
        title: "挑選作風・種類",
        body: "從色・釉調・造型的「作風」，以及碗、野點、片口、茶筅架、木箱等種類中，挑選契合店鋪或品牌的氛圍。指定方向即可。",
      },
      {
        step: "02",
        title: "洽詢・報價",
        body: "告知數量、交期、木箱等需求，我們確認可行性並報價。依數量接單製作時，交期約一個月。",
      },
      {
        step: "03",
        title: "於窯元調製並交付",
        body: "依訂單於有田窯元仔細調製，檢品後交付。因屬手工，絕無完全相同的表情——請迎接專為您而來的一碗。",
      },
    ],
    catalogKicker: "Catalogue",
    catalogTitle: "作風型錄",
    catalogLead:
      "素地非磁器，而是陶器（土物）。可依種類瀏覽，作風（色・釉調）於各品項中挑選。表情之異，請作為此器的個性盡情欣賞。",
    filterAria: "依種類篩選",
    filterAll: "全部",
    itemCount: "共 {n} 件",
    emptyFilter: "沒有符合的品項。",
    viewDetail: "查看詳情",
    colorLabel: "作風",
    shapeLabel: "造型",
    useLabel: "用途",
    sizeLabel: "參考尺寸",
    materialLabel: "素材",
    careLabel: "使用說明",
    refLabel: "參考",
    madeToOrderNote:
      "因屬手工，絕無完全相同的表情。表情之異，請作為此器的個性盡情欣賞。",
    inquireItem: "以此作風洽詢",
    mailSubject: "【松壽園SHOJUEN】抹茶碗（作風）洽詢",
    closeLightbox: "關閉",
    prevPhoto: "上一張",
    nextPhoto: "下一張",
    photoLabel: "照片",
    condKicker: "Terms",
    condTitle: "交易參考",
    conditions: [
      { label: "最小批量", value: "準備中" },
      { label: "交期", value: "依數量約 1 個月" },
      { label: "木箱", value: "見型錄" },
    ],
    condNote: "",
    leadKicker: "Lead time",
    leadTitle: "依數量，可能採接單製作。",
    leadBody:
      "視訂購數量，可能於窯元接單製作，逐碗仔細燒成。交期請預留約一個月。與窯元相對、為您調製器物——這段特別的時間，也請一併享受。",
    workshopKicker: "Workshop",
    workshopTitle: "製作現場 — 來自有田燒窯元",
    workshopBody:
      "我們經手的抹茶碗，皆由佐賀・有田的窯元逐一手工製作——從轆轤成形、削高台，到乾燥與燒成。以照片介紹作手的製作現場。",
    workshopCaptions: [
      "剛成形的坯體茶碗排列於棚架上",
      "窯元主人在轆轤上削出高台",
      "倒扣晾乾的茶碗，削好的高台整齊排列",
      "釉藥桶排列於工房作業台",
    ],
    ctaTitle: "批發・交易洽詢",
    ctaBody:
      "數量、交期、附木箱等交易條件將依個案提案。接單製作時，由窯元仔細調製，交期請以約一個月為參考。",
    ctaMail: "以 Email 洽詢",
    ctaContact: "聯絡頁面",
    colors: {
      hakuji: { label: "白釉", blurb: "澄澈的白釉，最能映出抹茶的翠綠。" },
      sometsuke: { label: "藍繪", blurb: "以吳須之藍描繪，端正的景色。" },
      seiji: { label: "青釉", blurb: "淡青綠釉，寧靜而有層次。" },
      ruri: { label: "瑠璃釉", blurb: "深藍一色，與綠形成鮮明對比。" },
      kuro: { label: "黑釉", blurb: "潤澤的黑與鐵釉，凸顯泡沫的細緻。" },
      kohiki: { label: "粉引", blurb: "白化妝土的柔白，亦可欣賞歲月痕跡。" },
    },
    kinds: {
      wan: "碗",
      nodate: "野點",
      katakuchi: "片口",
      chasen: "茶筅架",
      kibako: "木箱",
    },
    zoomIn: "放大",
    zoomOut: "縮小",
    zoomHint: "點擊放大・拖曳移動",
    closeZoom: "關閉放大",
  },
}

const catalog: Record<Locale, Messages> = { ja, en, zh }

export function getMessages(locale: Locale): Messages {
  return catalog[locale]
}
