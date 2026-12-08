import type { Locale } from "@/i18n/types"

/**
 * JOURNAL 記事の本文。slug → locale → 段落配列。
 * en/zh が無い記事は ja にフォールバックする。
 */
export const journalArticleBodies: Record<
  string,
  Partial<Record<Locale | "ko", string[]>>
> = {
  "field-note-yame-matcha-2026": {
  "ja": [
    "福岡県八女。朝晩の寒暖差に恵まれ、古くから良質なお茶の産地として知られるこの土地に、八女抹茶をつくる茶生産者を訪ねました。",
    "迎えてくださったのは、かつてラグビーをされていたという、大柄で物腰の柔らかな方。お茶の栽培から製造、そして経営に至るまで、私たちの問いに一つひとつ丁寧に答えてくださいました。",
    "一時間半ほどお話を伺う中で印象に残ったのは、お茶づくりへのこだわりだけではありません。そのお茶を、これからの時代にどう残していくのか。一人の経営者としての考え方にも、深く惹かれるものがありました。",
    "## 同じ産地でも、同じお茶にはならない",
    "こちらの生産者は、50を超える自社茶園を有し、煎茶に加え、単一品種の八女抹茶や、その原料となる碾茶の卸販売も手がけています。",
    "茶園についてお話を伺うと、同じ八女という産地の中でも、場所によって土壌の性質が異なるといいます。品種、土壌、気温、降水量。さまざまな条件が重なり合い、その年のお茶の個性が形づくられていきます。",
    "十一月の時点で、気温や降水量などから翌年のお茶の出来について、ある程度の見通しを持つことができるというお話も印象的でした。収穫は春でも、お茶づくりはそのずっと前から始まっています。",
    "抹茶については、ナッツを思わせる風味を持つものもあると教えていただきました。抹茶というと、鮮やかな緑色や豊かな旨味に注目が集まりがちですが、香りや余韻にも、産地や品種によってさまざまな個性があります。",
    "複数の品種を組み合わせて味わいを整える合組には、合組ならではの魅力があります。一方、単一品種の抹茶には、その品種が持つ個性をより直接的に楽しめる面白さがあります。",
    "私たち松壽園も、抹茶を単に品質の高低だけで捉えるのではなく、それぞれが持つ個性を理解し、その魅力を届けていきたいと考えています。",
    "## 八女で、あえて深蒸し茶をつくる",
    "八女のお茶は、豊かな甘みを持つことでも知られています。もともと甘みのある八女のお茶を、あえて深く蒸す必要があるのか。深蒸し茶に取り組む中で、周囲からそのような意見を受けることもあったそうです。",
    "それでも、先代から深蒸し茶の可能性を追求してきました。蒸す時間を長くすることで茶葉は崩れやすくなります。その難しさと向き合いながら、研究を重ねること、およそ十年。",
    "周囲の評価に合わせるのではなく、自分たちがおいしいと信じられるお茶をつくる。",
    "また、煎茶の栽培では被覆を行わないといいます。日光を遮ることで旨味を引き出す方法もありますが、自分たちが求める煎茶においては、かえって味がぼやけてしまうと考えているそうです。",
    "何かを加えることだけが、品質を高めることではない。何をしないかという選択にも、つくり手の個性が表れるのだと感じました。",
    "## お茶が売れない時代に、お茶を飲む場所をつくる",
    "お茶の価格が低迷し、多くの茶農家が厳しい経営環境に置かれていた時期がありました。茶業から離れることや、別の作物への転換を考える農家もいる中で、この生産者が選んだのは、お茶と人との接点を増やすことでした。",
    "当時、店舗を訪れる新規のお客様は、年間でも数えるほどだったそうです。そこで、既存の建物を改装し、小さなカフェを始めました。新たに大きな建物を構えるのではなく、すでに持っているものを生かし、無理のない規模から始める。",
    "カフェを訪れた人がお茶を味わい、そのおいしさを知り、茶葉を手に取って帰る。これまでお茶屋を訪れる機会のなかった人にも、自然とお茶に触れてもらえる場所が生まれました。",
    "しかし、この場所が生み出したものは、売上だけではありません。新しいお客様との出会い。お茶の魅力を直接伝える機会。そして、これからの仕事につながるご縁。",
    "振り返れば、私たち松壽園も、その場所から生まれた出会いの一つです。つくられたのは、単なるカフェではなく、まだ見ぬ可能性が生まれる場所だったのかもしれません。",
    "## 一杯の飲み物から始まるもの",
    "十七世紀のロンドンに、エドワード・ロイドという人物が営むコーヒーハウスがありました。そこには商人や海運関係者が集まり、コーヒーを飲みながら情報を交換し、商談を交わしていました。やがて、その場所は世界的な保険市場であるロイズの起源となります。",
    "もちろん、八女のお茶屋とロンドンのコーヒーハウスでは、時代も背景も異なります。それでも、飲み物をきっかけに人が集まり、そこから飲み物そのものとは異なる価値が生まれるという点に、どこか通じるものを感じます。",
    "お茶をつくることと、お茶を飲む場所をつくること。その二つを自ら手がけることで、生産者と消費者の距離は縮まり、これまで見えなかった可能性も見えてくる。",
    "経営学では、生産から販売までを自ら手がけることを「垂直統合」と呼びます。しかし、お話を伺っていると、それは経営上の合理性だけでは語りきれないもののように思えました。",
    "## 変えることと、変えないこと",
    "設備についてお話を伺った際、長く使い続けている機械があることを、すぐに教えてくださいました。機械の使用年数や更新の時期を把握し、なるべく借入に頼らず、事業で得た利益から次の設備を購入する。その堅実な経営姿勢も印象的でした。",
    "一方で、お茶の製法には十年という時間をかけて研究を重ねてきた。無駄を省くことと、必要なものに惜しみなく時間をかけることは、決して矛盾しません。",
    "むしろ、何に時間をかけ、何にお金をかけるべきかを見極めることが、良いお茶をつくり続けるためにも必要なのではないでしょうか。",
    "現在は、長年培ってきた栽培や製造の技術を生かしながら、抹茶や碾茶の生産、海外への販売にも取り組まれています。",
    "時代に合わせて、お茶の届け方は変えていく。けれど、自分たちがおいしいと信じるものは、簡単には変えない。",
    "今回のお話からは、その二つを両立させる経営の姿が見えてきました。",
    "## 抹茶ブームは、茶農家に何をもたらしたのか",
    "世界的な抹茶人気が続く中、日本の茶業界にも大きな変化が起きています。海外のカフェで抹茶ラテが提供され、家庭でも抹茶を点てる人が増え、日本のお茶はかつてないほど世界から注目されています。",
    "一方、日本国内では、抹茶需要の拡大による煎茶の生産への影響を懸念する声もあります。しかし、今回訪ねた生産者からは、また違った視点を教えていただきました。",
    "長く茶の価格が低迷していた中で、抹茶需要の拡大に伴い煎茶の価格も上昇し、経営面で助かっている農家も多いというのです。私たちにとっても、非常に興味深いお話でした。",
    "抹茶の価格が上がることは、購入する側にとっては必ずしも喜ばしいことではありません。しかし、生産する側にとって、適正な価格でお茶が売れることは、茶園を維持し、設備を更新し、次の世代へ事業をつないでいくための大切な条件でもあります。",
    "世界のどこかで飲まれている一杯の抹茶が、日本の茶園を守ることにつながっているかもしれない。そう考えると、現在の抹茶ブームにも、また違った景色が見えてきます。",
    "卸という立場で生産者と海外のお客様の双方に接する私たちにとっても、忘れてはならない視点だと感じました。",
    "## 急須のある時間を、次の世代へ",
    "今回お会いした生産者は、急須で淹れたお茶を飲んで育った世代です。その良さを、今の若い世代にも知ってもらいたい。カフェを始めた背景には、そんな思いもあったそうです。",
    "急須に茶葉を入れ、お湯を注ぎ、少し待つ。抹茶であれば、茶碗を用意し、茶筅を手に取る。便利さだけを考えれば、省くことのできる時間なのかもしれません。",
    "けれど、私たちは、その少しの時間が好きです。誰かのためにお茶を淹れること。お茶を差し出し、言葉を交わすこと。もう一杯いかがですか、と尋ねること。",
    "お茶のおいしさは、茶葉の中だけにあるものではないのかもしれません。その一杯を、誰と、どのような時間の中で味わうのか。",
    "松壽園が大切にしていることでもあり、今回の訪問を通じて、この生産者の取り組みに共感した理由の一つでもあります。",
    "## おわりに",
    "世界で抹茶を楽しむ人が増えている今、私たちは、その一杯がどこから来ているのかを、これまで以上に大切にしたいと考えています。",
    "茶園を守る人がいる。おいしいお茶を追求する人がいる。お茶と人が出会う場所をつくる人がいる。",
    "私たち松壽園の仕事は、そうした人たちが育てたお茶を届けることです。そして、できることなら、そのお茶の背景にある考え方や物語も、一緒に届けていきたい。",
    "八女を訪ねたこの日は、そんな自分たちの仕事の意味を、改めて考える一日となりました。温かく迎えてくださった生産者の方に、心より感謝申し上げます。"
  ]
},
  "field-note-table-tea-20260705": {
  "ja": [
    "7月5日、テーブル茶道に参加させていただきました。",
    "教えてくださったのは、茶道の師範の先生。正座だと足がしびれてしまうから、と笑いを交えながら、テーブル茶道をされている理由を話してくださいました。",
    "茶室のしつらえや、一挙手一投足の所作も大切。でも、それとともに大切にしたいのが、おもてなしの心と、その場に集まった人たちで一期一会の茶会を楽しむこと。親しみやすい先生のお話とお茶を通して、その思いが伝わってきました。",
    "目の前の人を思って一杯を点て、受け取った人は、そのひとときを味わう。",
    "自分自身や、周りの人へのいたわりとしてお茶があること。松壽園が大切にしている思いを、先生は自然に体現されているように感じました。",
    "この日は、もうひとつお願いをしました。私たちがラテ用として扱っている抹茶を、ミルクを加えずに飲んだら、茶道の師範はどう評価されるのか。そんな試飲にもご協力いただきました。",
    "結果は、お抹茶としていただくなら、5点満点で2.5点。",
    "ミルクに負けない味わいがラテでは魅力になる一方、そのまま点てて飲むなら、それに合う抹茶を選ぶ必要があります。同じ抹茶でも、飲み方によって持ち味の生き方が変わる。その違いを、先生と一緒に確かめることができました。",
    "松壽園では、すべての商品について、茶道の師範やシェフ、お茶のプロの方々とともにテイスティングを行っています。そのまま味わう一杯に、ミルクと合わせるラテに、それぞれの使い方に合う抹茶をお届けするためです。",
    "そして、この日いただいた冷たい抹茶。ガラスの器に注がれた緑が涼やかで、心に残っています。",
    "あの冷たい抹茶を、また飲みたいなあ。",
    "そう思い返せる時間も、お茶をいただく楽しみのひとつなのだと思います。"
  ],
  "en": [
    "On July 5, we took part in a table-style tea ceremony.",
    "Our teacher was a master of the Japanese tea ceremony. With a warm sense of humor, she explained why she offers tea ceremonies at a table: sitting in the traditional kneeling position can leave your legs numb.",
    "The setting of a tea room and the care given to every movement matter. Alongside them, she reminded us of the spirit of hospitality—and the joy of sharing a gathering that will never happen in quite the same way again. Through her welcoming conversation and the tea she prepared, that spirit felt close and familiar.",
    "One person prepares a cup with another in mind. The person receiving it takes a moment to enjoy it.",
    "Tea as a way to care for ourselves and for those around us is something we value at Shojuen. We felt that our teacher expressed this naturally in the way she welcomed us.",
    "That day, we also asked for her help with a tasting. How would a tea ceremony master assess one of our latte matchas when prepared simply with water, without milk?",
    "Her assessment, for drinking it as traditional matcha, was 2.5 out of 5.",
    "A flavor strong enough to hold its own against milk can be an asset in a latte. For matcha whisked with water alone, however, a different selection is needed. The same matcha reveals its strengths differently depending on how it is served. Together with our teacher, we had the chance to explore that distinction.",
    "At Shojuen, every product is tasted with tea ceremony masters, chefs, or tea professionals. This helps us recommend matcha suited to its intended use, whether enjoyed with water alone or blended with milk in a latte.",
    "And then there was the cold matcha we enjoyed that day. Its green color, served in glass, looked wonderfully refreshing. It has stayed with us.",
    "We would love another glass of that cold matcha.",
    "Having a moment like that to look back on is part of the pleasure of tea, too."
  ],
  "ko": [
    "7월 5일, 테이블 다도에 참여했습니다.",
    "차를 가르쳐 주신 분은 다도 사범 선생님이었습니다. 선생님은 정좌로 오래 앉아 있으면 다리가 저린다는 이야기를 웃음과 함께 건네며, 테이블 다도를 하시는 이유를 들려주셨습니다.",
    "다실을 꾸미는 일도, 하나하나의 몸가짐과 동작도 중요합니다. 그와 함께 소중히 여겨야 할 것은 손님을 정성껏 맞이하는 마음, 그리고 그 자리에 모인 사람들과 다시없을 차 모임을 즐기는 일이라고 하셨습니다. 선생님의 친근한 이야기와 차를 통해 그 마음을 느낄 수 있었습니다.",
    "눈앞의 사람을 생각하며 한 잔을 준비하고, 그 차를 받은 사람은 잠시 그 시간을 음미합니다.",
    "자신과 주변 사람을 보살피는 방법으로서의 차. 쇼주엔이 소중히 여기는 이 마음을 선생님은 자연스럽게 실천하고 계신 듯했습니다.",
    "이날은 한 가지 부탁도 드렸습니다. 저희가 라테용으로 취급하는 말차를 우유 없이 마시면 다도 사범께서는 어떻게 평가하실지 궁금했습니다. 선생님은 이 시음에도 함께해 주셨습니다.",
    "물로만 개어 마시는 말차로서의 평가는 5점 만점에 2.5점이었습니다.",
    "우유에 묻히지 않는 뚜렷한 맛은 라테에서 장점이 됩니다. 한편, 물로만 개어 마실 때는 그 방식에 맞는 말차를 골라야 합니다. 같은 말차도 어떻게 마시느냐에 따라 장점이 드러나는 방식이 달라집니다. 선생님과 함께 그 차이를 확인할 수 있었습니다.",
    "쇼주엔에서는 모든 상품을 다도 사범이나 셰프, 차 전문가들과 함께 시음합니다. 물로만 즐기는 한 잔에도, 우유와 어우러지는 라테에도 각각의 용도에 맞는 말차를 전하기 위해서입니다.",
    "그리고 이날 마셨던 차가운 말차. 유리잔에 담긴 초록빛이 시원하고 산뜻해 오래도록 기억에 남았습니다.",
    "그 차가운 말차를, 또 마시고 싶습니다.",
    "이렇게 다시 떠올리고 싶은 시간이 생기는 것도 차를 즐기는 기쁨 중 하나인 것 같습니다."
  ]
},
  "field-note-ekimae-rivet-20261114": {
  "ja": [
    "佐賀駅から歩いて3分ほど。「駅前リベット」の御厨健士朗さんを訪ねました。",
    "御厨さんは、淹茶選手権2026で最優秀淹茶賞を受賞されたお茶の淹れ手。こちらのお店では、松壽園がお届けする宇治の石臼挽き抹茶をお取り扱いいただいています。",
    "訪ねて印象に残ったのは、お店の居心地のよさと、御厨さんを囲む人たちの姿でした。",
    "入口の前を通りかかった顔見知りの方が、御厨さんに声をかけていく。そんな何気ないやり取りから、このお店が街の日常の中にあることが伝わってきます。",
    "お茶を淹れる確かな技術と、ふらりと立ち寄りたくなる親しみやすさ。その両方がある場所で、私たちがお届けした抹茶も、一杯になって誰かの時間に加わっている。卸先を訪ねると、その先にいる人の顔が見えてきます。",
    "同じ宇治の石臼挽き抹茶は、佐賀市の「BUNGA VILLAGE（ブンガビレッジ）」にもお届けしています。レストラン・結婚式場「シャトー文雅」の敷地内にあるベーカリーカフェです。",
    "次回は、ブンガビレッジにも足を運び、素材選びへのこだわりや、抹茶をどのように使っていただいているのか、お話を伺えたらと思っています。",
    "産地から届いた茶が、それぞれのお店で、どんな一杯やひと皿になるのか。これから少しずつ、このジャーナルでお伝えしていきます。"
  ],
  "en": [
    "Today, we visited Kenshiro Mikuriya at Ekimae Rivet, about a three-minute walk from Saga Station.",
    "Mikuriya received the top award, the “最優秀淹茶賞,” at Japan’s Encha Championship 2026. At Ekimae Rivet, he serves stone-milled Uji matcha supplied by Shojuen.",
    "What stayed with us was the welcoming atmosphere—and the people around him.",
    "As familiar faces passed the entrance, they stopped to greet him. Those small exchanges offered a glimpse of a place woven into the everyday life of its neighborhood.",
    "Here, skilled tea preparation sits comfortably alongside the warmth of a casual local gathering place. The matcha we deliver becomes a drink and a moment in someone’s day. Visiting our partners lets us see the people beyond each delivery.",
    "We also supply the same stone-milled Uji matcha to BUNGA VILLAGE in Saga, a bakery café on the grounds of Chateau Bunga, a restaurant and wedding venue.",
    "For a future journal entry, we hope to visit BUNGA VILLAGE to hear about the care they put into choosing ingredients and how they use our matcha.",
    "From its place of origin to a cup or a plate, tea takes on a different expression in each setting. We look forward to sharing more of those stories here."
  ],
  "ko": [
    "오늘은 사가역에서 걸어서 약 3분 거리에 있는 ‘에키마에 리벳’을 찾아 미쿠리야 켄시로 씨를 만났습니다.",
    "미쿠리야 씨는 일본 ‘엔차 선수권 2026’에서 최고상인 ‘最優秀淹茶賞’을 수상한 차 전문가입니다. 이곳에서는 쇼주엔이 공급하는 맷돌로 간 우지 말차를 사용하고 있습니다.",
    "이날 특히 기억에 남은 것은 편안한 가게 분위기와 미쿠리야 씨를 둘러싼 사람들의 모습이었습니다.",
    "입구 앞을 지나던 친숙한 이웃들이 미쿠리야 씨에게 인사를 건넵니다. 짧고 자연스러운 대화 속에서, 이곳이 동네의 일상에 스며든 공간이라는 것을 느낄 수 있었습니다.",
    "차를 우리는 탄탄한 실력과 누구나 편하게 들르고 싶어지는 친근함. 그 두 가지가 함께하는 곳에서, 저희가 전한 말차도 한 잔의 음료가 되어 누군가의 하루에 더해지고 있었습니다. 거래처를 직접 찾아가면 납품 너머에 있는 사람들의 얼굴이 보입니다.",
    "같은 우지 맷돌 말차는 사가시의 ‘BUNGA VILLAGE’에도 공급하고 있습니다. 레스토랑이자 웨딩 공간인 ‘샤토 분가’ 부지 안에 자리한 베이커리 카페입니다.",
    "다음에는 BUNGA VILLAGE도 방문해 재료를 고르는 기준과 저희 말차를 어떻게 사용하고 계신지 이야기를 들어보고 싶습니다.",
    "산지에서 온 차가 각기 다른 공간에서 어떤 한 잔과 한 접시로 이어지는지, 앞으로 이 저널을 통해 조금씩 전하겠습니다."
  ],
  "zh": [
    "今天，我們造訪了距離佐賀站步行約三分鐘的「駅前リベット」，拜訪御厨健士朗先生。",
    "御厨先生是「淹茶選手権2026」最高獎「最優秀淹茶賞」的得主。這裡使用的，是由松壽園供應的宇治石臼研磨抹茶。",
    "這次造訪，讓我們印象深刻的，是店裡舒適的氛圍，以及圍繞在御厨先生身邊的人們。",
    "熟識的鄰里經過門口，便向御厨先生打聲招呼。從這些自然的互動中，可以感受到這間店早已融入街坊的日常。",
    "精湛的泡茶技藝，與讓人想隨時走進來坐坐的親切感，在這裡並存。我們送來的抹茶，也在這樣的空間裡化為一杯飲品，走進某個人的時光。親自拜訪合作店家，讓我們看見每一次交付之後的人與故事。",
    "同一款宇治石臼研磨抹茶，也供應給佐賀市的「BUNGA VILLAGE」。這是一間位於餐廳暨婚禮場地「Chateau Bunga（シャトー文雅）」園區內的烘焙咖啡館。",
    "下一次，我們希望也能走訪 BUNGA VILLAGE，聽聽他們挑選食材的講究，以及如何運用我們的抹茶。",
    "從產地來到不同的店裡，茶會成為怎樣的一杯飲品或一道料理？未來，我們將在這本日誌裡，慢慢與大家分享。"
  ]
},
  "field-note-takeo-chawan-kiln": {
    ja: [
      "当園では、これから抹茶椀も取り扱っていこうと考えています。その背景には、佐賀が日本有数の陶磁器の産地であるという事実があります。有田焼、伊万里焼、波佐見焼が磁器として名を連ね、武雄焼は陶器と磁器の両方を生む——名前は違っても、いずれも長い歴史と深い技術に支えられた焼き物の世界です。松壽園が抹茶椀の窯元として向き合うことにしたのが、佐賀・有田で有田焼を手がける、この一軒です。",
      "有田焼は、佐賀県有田町を中心とする磁器で、1610年代ごろから続く日本磁器の原点のひとつ、国指定の伝統工芸品です。伊万里焼は、もともと伊万里港から海外へ出荷された磁器の総称で、中身の多くは有田やその近郊の窯元の作品。別の技法というより、流通の呼び名に近いものと言えます。波佐見焼は長崎県波佐見町にあり、有田と同じ系譜の磁器地帯として、江戸以降、日常器の大量生産でも知られています。武雄焼は武雄市の地場の焼き物で、四百年以上の歴史があり、今も九十か所以上の窯元が、磁器と陶器の両方を手がけています。",
      "今回訪ねた窯元は、佐賀・有田で有田焼を手がける工房です。花器を専門としつつ、手ろくろの抹茶碗や茶道具にも取り組む——日用の器を、日々の現場でつくり続ける一軒です。有田・伊万里の磁器は江戸時代から海外へ渡り、日本を代表する輸出陶磁器としての歴史を持ちます。その格式ある磁器の系譜を受け継ぎながら、日々の暮らしのなかで使える器として届けている——同じ佐賀の地に、輸出磁器の歴史と、日用の焼き物づくりが並んで息づいています。",
      "取材の日、窯元のご主人が優しく出迎えてくださいました。現在はご主人と奥様のお二人で窯を守られています。姫路焼き物フェスや波佐見陶器市など、全国各地の催しにも出品されているそうです。工房の中には、ろくろ、釉薬の桶、窯、素焼きの椀が並ぶ棚。作り手の手仕事がそのまま残る、静かな空間でした。",
      "ご主人は、こう語りました。「焼き物を作っているのは楽しい。人様に使っていただけるのがありがたい」。職人の作品という固定観念にとらわれず、職人として驕らず、さまざまな人に手に取ってもらう——その積み重ねのなかで、焼き物に商品としての価値を与えてきた、と。",
      "「焼き物」と聞くと、高く、触れにくい作家の作品というイメージが先行しがちです。けれど、ご主人の話を聞いて、焼き物は暮らしの中に彩りを添える商品でもある——そう感じました。たとえ高価で、格式ある器でも、誰の目にも触れなければ意味をなさない。その考え方そのものが、ご主人の人柄に表れているように思います。",
      "その人柄がよくわかるエピソードがあります。ある日、四、五歳くらいの子どもを連れた女性が窯元を訪れたそうです。子どもが気に入った焼き物を購入すると、ご主人は冗談交じりに言ったといいます。「一年たったら、その器を割ったら、また買いに来られるよ。そしたら、おじちゃんに会えるよ」。焼き物は、壊れない限りなかなか買い替えないもの——ご主人は、そのことを知っていたからこその一言だったそうです。",
      "ところがその子どもは、本気に受け取りました。一年後、もう一度「焼き物のおじちゃん」に会いたくて、本当に割ろうとした——が、割れなかった。子どもはその器に「2020年」という名前をつけ、壁に飾ったそうです。翌年、「2021年のやつを買いに来た」と、わざわざ伝えに来てくれた。その話を聞いたとき、ご主人は涙が出たとおっしゃいました。人と人とのつながりを、何より大切にしている——エピソードが、それを物語っています。焼き物は、そのつながりのためにある。同時に、器そのものの大切さも、きちんとわかっている。私たち松壽園も、商いを通じて人と人をつないでいる。その媒質として、商品がある。だからこそ、金銭のやり取りだけでなく、想いを載せることが大切なのだと、改めて感じました。",
    ],
    en: [
      "We are preparing to offer matcha bowls at Shojuen. Saga is one of Japan's foremost ceramic regions — Arita, Imari, and Hasami are known for porcelain; Takeo ware spans both stoneware and porcelain. Different names, but each carries long history and deep skill. For matcha bowls, we chose to work with a kiln making Arita ware in Arita, Saga.",
      "Arita ware centers on Arita Town in Saga — among the origins of Japanese porcelain from the 1610s, a nationally designated traditional craft. Imari ware is historically the name for porcelain shipped abroad from Imari port; most pieces came from Arita and nearby kilns — less a separate technique than a trade name. Hasami ware, in Hasami Town, Nagasaki, shares the same porcelain lineage; since the Edo period it has been known for high-volume daily wares. Takeo ware is local ceramics in Takeo City, with over four hundred years of history and more than ninety active kilns making both porcelain and stoneware.",
      "The kiln we visited makes Arita ware in Arita, Saga — specializing in flower vases while also making hand-thrown matcha bowls and tea utensils, a daily workshop still producing everyday vessels by hand. Arita and Imari porcelain were exported from the Edo period onward, among Japan's defining ceramic exports. Carrying that dignified porcelain lineage, the kiln delivers vessels made to be used in daily life — in Saga, the history of export porcelain and the making of everyday ware live side by side.",
      "When we arrived for the interview, the kiln owner welcomed us warmly. He and his wife now run the kiln together. They exhibit at events nationwide — the Himeji Pottery Festival, the Hasami Pottery Market, and others. Inside the workshop: wheels, glaze buckets, the kiln, shelves of bisque bowls — a calm space where the maker's handwork is still visible everywhere.",
      "Asked about his work, he said: 'Making pottery is enjoyable. I'm grateful when people use what I make.' He told us he avoids the fixed idea of the 'artisan's masterwork,' doesn't stand on pride as a craftsman, and lets many people pick up his pieces — thereby giving pottery value as a product.",
      "Hearing him, I felt how fine it is to see pottery as a product that adds color to daily life, not only as a lofty, untouchable artwork. Even costly, exclusive pieces mean little if no one ever sees them — that outlook seemed to reflect the owner himself.",
      "One episode showed his character clearly. A woman visited with a child of four or five. When the child chose a piece to buy, he joked: 'In a year, break it — then you can come buy another. Then you can come see me again!' — using the familiar nickname he calls himself around children. Pottery is consumable in a sense, yet people rarely replace it unless it breaks — knowing that, he said it lightly, in jest.",
      "The child took him seriously, eager to see him again — the potter the child called Ojichan, after that same nickname — and really tried to break it — but couldn't. The child named the piece '2020' and hung it on the wall. The next year they came to tell him they had come to buy the '2021' piece — and he teared up hearing it. It shows how he values human connection above all; pottery exists for that bond, yet he also honors the vessel itself. Shojuen, too, connects people through trade; products are the means. So it matters not only to exchange money, but to put feeling into what we sell — I felt that again.",
    ],
    zh: [
      "松壽園準備經手抹茶碗。佐賀是日本數一數二的陶磁器產地——有田燒、伊萬里燒、波佐見燒以磁器聞名，武雄燒則同時涵蓋陶器與磁器。名稱各異，卻都是歷史悠久、技術深厚的燒物世界。這次，松壽園選擇與佐賀・有田製作有田燒的窯元合作抹茶碗。",
      "有田燒以佐賀縣有田町為中心，自1610年代前後延續至今，是日本磁器的起源之一，亦為日本國家指定傳統工藝品。伊萬里燒本是從伊萬里港出口海外的磁器總稱，內容多為有田及近郊窯元的作品，與其說是另一種技法，不如說是流通上的稱呼。波佐見燒在長崎縣波佐見町，與有田同屬磁器系譜，江戶以降以日常器的大量生產聞名。武雄燒則是武雄市的地方燒物，有四百年以上歷史，磁器與陶器並存，至今仍有九十處以上窯元。",
      "此次造訪的窯元，是在佐賀・有田製作有田燒的工房；專門花器，同時也以手拉坯製作抹茶碗與茶道具，是一家日常制器的工房。有田、伊萬里的磁器自江戶時代起出口海外，是日本代表性的輸出陶磁器。這座窯元承襲這份格式的磁器系譜，同時把器物做成日常可用之物——在佐賀這片土地上，輸出磁器的歷史與日用燒物的製作並存。",
      "採訪當日，窯元主人溫和地迎接我們。目前由主人與夫人兩人守窯。姫路燒物祭、波佐見陶器市等，全國各地活動皆有出品。工房裡有拉坯機、釉料桶、窯、素燒碗排列的棚架——匠人的手活仍原封留存，是沉靜的空間。",
      "聽主人談話，「做燒物很快樂。有人使用，非常感激」——這句話令人印象深刻。他不囿於「職人作品」的固定觀念，不以職人身份驕傲，讓各種人親手觸摸，從而賦予燒物作為商品的價值——他如此說道。",
      "一聽「燒物」，往往先想到作家作品、高價、難以觸碰。但聽完他的話，燒物是商品，為各種人的生活添彩——這種價值觀非常動人。即使門檻高、價格貴，若無人看見也便無意義——這種想法，正是主人本身。",
      "有一則軼事最能看出他的為人。某日，一位帶著四、五歲孩子的女性來訪。孩子買下喜歡的燒物時，主人說：「一年後若把它打破，可以再來買。到時又能來見我囉！」——用的是他對孩子自稱時的愛稱說法。燒物某種意義上是消耗品，但不壞則很少考慮更換——主人深知這點，才半開玩笑地這麼說。",
      "然而孩子當真了，一心想再見那位做燒物的おじちゃん——孩子沿用了主人自稱時的叫法——便試著打破——卻打不破。孩子替那只器取名「2020年」，掛在牆上。翌年來告訴主人「要買2021年的」——聽到這話，主人落淚。這軼事讓人感到，他最重視人與人的連結；燒物為此而存在，同時也確實認識器本身的重要。松壽園亦透過商業連結人與人，商品是其中的媒介。因此，不能只有金錢的交換，把心意載在商品上才重要——我再次這樣想。",
    ],
  },
  "field-note-ureshino-kamairi-2026": {
    ja: [
      "2026年6月、佐賀・嬉野の茶畑を訪ねました。松壽園が大切にしているのは、袋に詰めて送ることだけではありません。出会った人のこだわりを取材し、そのまま言葉と写真で届けること——今日は、その第一歩として釜炒り抹茶の現場を歩きました。",
      "蒸し製法の抹茶が主流のいま、釜で炒って仕上げる抹茶は、日本茶の中でもごく一部です。嬉野市内でも釜炒り抹茶をつくっているのは三件だけ——全国的にも希少なラインだと、三代目茶師から聞きました。",
      "市の試験場が二か所、この茶師のやり方を参考に釜炒りを試しているそうです。ただ、そちらは色味を出すために火力を弱めるぶん、ぼけやあくが抜けきらないとのこと。一方この工房では、常に釜に張り付いて火力と水分量に挑み続けることで、その辺りも克服している——四十三年以上、水分と火力のバランスを研究してきた職人だからこそ辿り着ける、オリジナルの味があると聞きました。",
      "釜炒り抹茶の難所は「水分」です。釜で炒りながら葉の水分を出し、鉄板の上でさらに炒ってかき混ぜる。吸い取りすぎれば苦くなり、吸い取らなければ煮えて味がぼやける。完成まで七年から八年かかったという話を以前から伺っていましたが、今日は乾燥の現場がよりはっきり見えました。",
      "乾燥工程でも味は変わる——そこで職人の目が常に張り付いている、と。茎の乾燥具合を目安にしているそうです。八女には自動乾燥の設備もあるが、ここではすべて自分の目で見ている、と聞きました。機械に任せず、葉の状態を逐次判断する。それが四十年の積み重ねだと感じました。",
      "栽培は、やぶきたを二十日間遮光。有機肥料には菜種油かすと牡蠣殻。茶園には遮光ネットがかかり、落ち葉を敷いた畦が続いていました。霧の山あい——嬉野らしい風景の中で、今年の収穫とお茶の出来について長く話を聞きました。",
      "そして今年の釜炒りは——過去三十年で一番の出来だ、と現地でそう聞きました。碗に点てた色、粉の鮮やかさ、すっきりとした後味。記録に収めた一杯は、その言葉を体感するためのものです。",
      "嬉野の釜炒りは、薄茶の席で「最高級の蒸し抹茶」と競う茶ではありません。毎日のラテに、料理に。重めの牛乳でも胃もたれしにくい、使うための抹茶——それが松壽園がこのラインを扱う理由です。取扱商品：雪風・霞音・若露・松壽もが など。卸・ご質問は Contact へ。",
    ],
    en: [
      "In June 2026 we visited a tea garden in Ureshino, Saga. What Shojuen values is not only packing matcha into a bag and shipping it. We document the intent of the people we meet, and deliver it as it is — in words and photographs. Today, as a first step, we walked the ground where pan-fired (kamairi) matcha is made.",
      "With steamed matcha now the norm, matcha finished by pan-firing is a tiny niche even within Japanese tea. Even in Ureshino, only three makers still produce kamairi matcha — a rare line nationwide, the third-generation master told us.",
      "Two municipal research stations are said to be trying pan-firing based on this master's methods. There, though, lowering the heat to bring out color means dullness and harshness never quite clear. Here, by contrast, by staying glued to the pan and constantly working the balance of heat and moisture, he overcomes exactly that — an original flavor, we were told, that only a craftsman who has studied the balance of moisture and fire for over forty-three years can reach.",
      "The hardest part of kamairi matcha is moisture. You draw moisture from the leaf while firing it in the pan, then fire and stir it further on an iron plate. Draw out too much and it turns bitter; too little and it stews and goes vague. We had heard before that it took seven or eight years to perfect — and today the drying floor came into far clearer view.",
      "Flavor changes during drying, too — and so the craftsman's eye stays fixed on it, using the dryness of the stems as a guide. There are automated drying lines in Yame, he said, but here everything is judged by his own eyes. Not leaving it to machines, but reading the leaf moment by moment: that, we felt, is what forty years builds.",
      "For cultivation: Yabukita, shaded for twenty days; organic inputs of rapeseed oil cake and oyster shell. Shading nets stretched over the garden, and rows mulched with fallen leaves ran on. In the misty hills — a landscape so like Ureshino — we listened at length about this year's harvest and the tea.",
      "And this year's kamairi — the best in thirty years, we were told on the spot. The color in the bowl, the vividness of the powder, the clean finish. The cup we recorded is a way to feel those words for yourself.",
      "Ureshino's kamairi is not a tea that competes as \"top-grade steamed matcha\" in the thin-tea seat. For everyday lattes and for cooking — a matcha made to be used, that sits lightly even with richer milk. That is why Shojuen carries this line. Products: Yukikaze, Kanon, Jakuro, Matsuju Moga, and more. For wholesale or questions, see Contact.",
    ],
    zh: [
      "2026年6月，我們造訪了佐賀・嬉野的茶園。松壽園所重視的，不只是把抹茶裝袋寄出。我們採訪所遇之人的講究，並原原本本地以文字與照片傳遞——今天，便是以釜炒抹茶的現場作為第一步。",
      "在蒸菁抹茶成為主流的今天，以釜炒方式完成的抹茶，即使在日本茶中也屬極少數。三代目茶師告訴我們，光是嬉野市內仍在製作釜炒抹茶的也只有三家——在全國也是相當稀有的一條產線。",
      "據說市內有兩處試驗場，參考這位茶師的做法嘗試釜炒。但那邊為了帶出色澤而調弱火力，澀味與雜味始終無法完全去除。相對地，這裡靠著時時守在釜前、不斷挑戰火力與水分的拿捏，正好克服了這一點——他說，這種原創的風味，唯有四十三年以上持續鑽研水分與火候平衡的職人才能達到。",
      "釜炒抹茶最困難之處在於「水分」。一邊在釜中翻炒、逼出葉片的水分，再於鐵板上進一步翻炒攪拌。抽得太多會發苦，抽得不夠則會悶熟、風味變得模糊。過去就聽說要花七、八年才得以完成，而今天，乾燥的現場更清楚地呈現在眼前。",
      "乾燥工序同樣會改變風味——因此職人的目光始終緊盯著它，並以茶莖的乾燥程度為判斷依據。他說，八女雖有自動乾燥的設備，但這裡全憑自己的眼睛判斷。不交給機器，而是逐一判讀葉片的狀態——我們感受到，那正是四十年累積而成的功夫。",
      "栽培方面，藪北遮光二十天；有機肥料使用菜籽油粕與牡蠣殼。茶園鋪著遮光網，鋪上落葉的茶畦延伸而去。在霧氣繚繞的山間——這片極具嬉野風情的風景中，我們長談了今年的收成與茶的成果。",
      "而今年的釜炒——在現場聽到的是「三十年來最好的一年」。點在碗中的色澤、茶粉的鮮豔、清爽的餘味。我們記錄下的這一碗，正是為了讓人親身體會那句話。",
      "嬉野的釜炒，並不是要在薄茶席上與「頂級蒸菁抹茶」一較高下的茶。它適合每天的拿鐵、入菜使用；即使搭配較濃的牛奶也不易膩——這就是松壽園經手這條產線的理由。商品：雪風・霞音・若露・松壽もが 等。批發與洽詢請見 Contact。",
    ],
  },
  "uji-tencha-shade-structure": {
    ja: [
      "宇治南山城では、覆下の「何日目にどの遮光率をかけるか」が、テアニンとフラボノイドのバランスを決める。一斉に真っ暗にするのではなく、最初の数日は透過光を残して青味を抜き、その後に重ね幕で光量子束密度を落とす——この段階設計が、碾茶の香気の芯に直結する。",
      "現場のログでは、南側の斜面ほど午前の直射が強く、同じ遮光幕でも葉温のピークが高い。北東向きの圃場では、葉の厚みが均一になり、蒸し工程での通熱ムラが少ない傾向が観察された。",
    ],
    en: [
      "In Uji's Minami-Yamashiro, deciding 'on which day to apply which shade ratio' under cover determines the balance of theanine and flavonoids. Rather than going fully dark all at once, the first few days leave some transmitted light to draw out greenness, and only afterward do layered screens cut the photon flux density — this staged design connects directly to the aromatic core of tencha.",
      "Field logs show that the more a slope faces south, the stronger the morning direct sun, so the leaf-temperature peak runs higher even under the same shade cloth. In northeast-facing gardens, leaf thickness tends to be more uniform, and we observed less uneven heat penetration during the steaming step.",
    ],
    zh: [
      "在宇治南山城，覆下「第幾天施加多少遮光率」決定了茶胺酸與類黃酮的平衡。不是一口氣全部遮黑，而是最初幾天保留透光以抽出青味，其後再以疊幕降低光量子通量密度——這種分階段的設計，直接關係到碾茶香氣的核心。",
      "現場紀錄顯示，越是朝南的斜坡，上午的直射越強，即使使用同樣的遮光幕，葉溫的峰值也較高。在朝東北的茶園中，葉片厚度較為均勻，蒸菁工序中的透熱不均也較少。",
    ],
  },
  "nishio-gokou-nitrogen": {
    ja: [
      "ごこうは、窒素同化の賜物とも言われる品種だが、覆下後の蒸しで「芯まで通す」熱の入り方が、花芯様の香気を引き出す鍵になる。西尾の平地では、朝露と昼間の乾燥のリズムが葉の含水率を均一化し、蒸し後の乾燥で香気の揮発が抑えられやすい。",
      "試飲では、同じごこうでも、蒸しが長時間のロットは香気が閉じ、短時間高温のロットはトップノートが立ちすぎる。碾茶の粒子径と合わせて評価しないと、銘柄の個性は見えない。",
    ],
    en: [
      "Gokou is sometimes called a gift of nitrogen assimilation, but the way heat enters during post-shading steaming — reaching all the way to the core — is the key to drawing out its flower-pistil-like aroma. On Nishio's flatlands, the rhythm of morning dew and midday drying evens out the leaf's moisture content, making it easier to suppress aroma loss during post-steaming drying.",
      "In tasting, even within the same Gokou, lots steamed for a long time have a closed aroma, while short, high-heat lots push the top notes too far forward. Without evaluating them alongside the tencha particle size, a label's individuality won't come into view.",
    ],
    zh: [
      "Gokou被稱為氮素同化的恩賜品種，但覆下後蒸菁時「透至葉芯」的入熱方式，才是引出花蕊般香氣的關鍵。在西尾的平地，晨露與白晝乾燥的節奏使葉片含水率趨於均勻，蒸菁後乾燥時也較易抑制香氣的揮發散失。",
      "在試飲中，即使同為Gokou，長時間蒸菁的批次香氣會收斂，而短時間高溫的批次則前調過於突出。若不連同碾茶的粒徑一併評估，便看不出該品項的個性。",
    ],
  },
  "ishiusu-rpm-and-particle": {
    ja: [
      "石臼の回転数を上げると、微粉率は上がるが、摩擦熱で揮発成分が失われる。茶師が聴く「唸り」は、臼歯と茶の噛み合いの音であり、粒度分布の歪みを耳で補正しているとも言える。",
      "レーザー回折式の粒度計で見ると、理想的な薄茶用は、数ミクロン以下のピークと、十数ミクロンのサブピークが共存する分布が多い。一方で、ラテ向けは意図的にサブピークを抑え、舌触りのクリーミーさを優先する。",
    ],
    en: [
      "Raising the stone mill's rotation increases the fine-powder ratio, but friction heat loses volatile compounds. The 'growl' a master listens for is the sound of the mill's teeth meshing with the leaf — you could say they correct distortions in the particle distribution by ear.",
      "Under a laser-diffraction particle sizer, an ideal usucha grade often shows a distribution where a peak below a few microns coexists with a sub-peak in the low tens of microns. For lattes, by contrast, the sub-peak is intentionally suppressed to prioritize a creamy mouthfeel.",
    ],
    zh: [
      "提高石臼轉速雖能提升微粉比例，但摩擦熱會使揮發成分散失。茶師所聆聽的『低鳴』，是臼齒與茶葉咬合的聲音；可以說，他們是以耳朵修正粒徑分布的偏差。",
      "以雷射繞射式粒徑儀觀察，理想的薄茶用抹茶多呈現數微米以下的主峰與十幾微米的次峰並存的分布。相對地，拿鐵用則刻意抑制次峰，以口感的滑順綿密為優先。",
    ],
  },
  "koicha-usucha-foam-kinin": {
    ja: [
      "濃茶は茶筅で「解す」ことに近く、泡の立ちは不要とされる。粘度が高いため、茶筅の動きは碗底を這わせるようにし、かき混ぜすぎると澱が出る。",
      "薄茶では茶筅の本数と硬さが、きめの細かさに直結する。湯が硬いと泡が粗く、軟水では細かいが持続が短い——水質は茶室でも再現性の変数として記録に値する。",
    ],
    en: [
      "Koicha is closer to 'loosening' with the chasen, and foam is considered unnecessary. Because viscosity is high, the chasen is moved as if grazing the bottom of the bowl; stir too much and sediment appears.",
      "In usucha, the chasen's prong count and stiffness directly govern how fine the texture is. Hard water makes coarse foam; soft water makes it fine but short-lived — water quality deserves recording as a variable for reproducibility, even in the tea room.",
    ],
    zh: [
      "濃茶較接近以茶筅「化開」，並不需要打出泡沫。由於黏度高，茶筅的動作要如貼著碗底般滑動，攪拌過度便會產生沉渣。",
      "在薄茶中，茶筅的穗數與軟硬，直接決定泡沫的細緻程度。水質偏硬則泡沫粗，軟水則細緻但持續較短——即使在茶室中，水質也值得作為再現性的變數加以記錄。",
    ],
  },
  "chakai-ichigo-ichie-modern": {
    ja: [
      "一期一会は、同じ茶会は二度と来ないという時間の倫理の言葉だが、現代の茶会では「客人が初めての緊張を解く」ための視覚的設計も問われる。古帛紗の上に、現代作家のガラス茶碗を置くことの是非は、流派の承認を超えて、客がどこに視線を置けるかの問題でもある。",
      "濃緑の抹茶と、透明な碗の縁のコントラストは、スマートフォンに映える以前に、客の呼吸を浅くする効果がある。ただし、器の冷たさが抹茶の温度を奪う場合もあり、季節と湯の温度の設計が不可欠だ。",
    ],
    en: [
      "Ichigo ichie is a phrase about the ethics of time — that the same gathering will never come again — but a modern tea gathering also calls for visual design that 'eases a first-time guest's tension.' Whether to set a contemporary artist's glass chawan atop a kobukusa is, beyond a school's approval, also a question of where the guest can rest their gaze.",
      "The contrast between deep-green matcha and the rim of a transparent bowl — well before it photographs well on a smartphone — can make a guest catch their breath. That said, a vessel's coldness can sometimes rob the matcha of its warmth, so designing around season and water temperature is essential.",
    ],
    zh: [
      "「一期一會」是關於時間倫理的話語——同樣的茶會永不再來；但在現代茶會中，也需要為「化解客人初次的緊張」而做的視覺設計。是否在古帛紗上擺放當代作家的玻璃茶碗，超越了流派的認可，也是客人視線能落於何處的問題。",
      "濃綠的抹茶與透明茶碗邊緣的對比，早在它適合用智慧型手機拍照之前，便有令客人屏息的效果。不過，器物的冰涼有時會奪走抹茶的溫度，因此針對季節與水溫的設計不可或缺。",
    ],
  },
}
