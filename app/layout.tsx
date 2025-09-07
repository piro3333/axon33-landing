import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ranvr - The secure bridge between AI and healthcare systems',
  description: 'ranvr is a compliance-first middleware that lets LLMs safely connect to EHRs, scheduling, and clinical workflows. One API. HIPAA guardrails. Hospital-ready.',
  keywords: ['AI', 'healthcare', 'HIPAA', 'EHR', 'compliance', 'middleware'],
  authors: [{ name: 'ranvr' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
