import React from "react"
import type { Metadata, Viewport } from 'next'
import { Lexend } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const lexend = Lexend({
  subsets: ["latin"],
  variable: '--font-lexend'
})

export const metadata: Metadata = {
  title: 'Sentinel Academia | Blindaje Fiscal para PyMEs',
  description: 'La primera academia digital que convierte el cumplimiento fiscal en ventaja competitiva para empresas familiares mexicanas.',
  generator: 'v0.app',
  keywords: ['blindaje fiscal', 'pymes', 'sat', 'cumplimiento', 'academia empresarial'],
}

export const viewport: Viewport = {
  themeColor: '#10b981',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${lexend.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
