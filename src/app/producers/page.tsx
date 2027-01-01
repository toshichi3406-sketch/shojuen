import { notFound } from "next/navigation"

// 2027-01-01 松下さん確認：掲載していた生産者2件は実在の仕入先ではない作りものだったため、公開を止める。
// 九州の産地ページ（名前を出さない実在の茶園の話）ができたら、ここを作り直す。
export default function ProducersPage() {
  notFound()
}
