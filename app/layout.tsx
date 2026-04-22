import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '优势驱动的商业卡点测评',
  description:
    '为什么很多偏 I 型、深度思考型创业者，有能力、有内容，却始终无法稳定成交？通过盖洛普优势视角，帮你看清你的优势如何影响商业结果。',
  keywords: ['优势测评', '商业卡点', '盖洛普', '创业者', '一人公司'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen leading-relaxed">{children}</body>
    </html>
  )
}
