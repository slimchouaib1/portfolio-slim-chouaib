import type { Metadata } from 'next'
import { Bodoni_Moda, Jost } from 'next/font/google'
import './globals.css'

const display = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const body = Jost({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Slim Chouaib',
  description: 'Portfolio de Slim Chouaib - Ingénieur Data & IA spécialisé en LLMs, RAG et MLOps',
  generator: 'Next.js',
  icons: {
    icon: '/images/slim-profile.jpg',
    shortcut: '/images/slim-profile.jpg',
    apple: '/images/slim-profile.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body className="font-body bg-porcelain text-ink antialiased">{children}</body>
    </html>
  )
}
