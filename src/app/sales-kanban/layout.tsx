import type { Metadata } from "next"

// 社内用（WORKBOARD）。検索エンジンに載せない。
export const metadata: Metadata = {
  title: "WORKBOARD",
  robots: { index: false, follow: false, nocache: true },
}

export default function SalesKanbanLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
