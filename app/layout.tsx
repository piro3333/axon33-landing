import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Axon33 - The secure bridge between AI and healthcare systems',
  description: 'Axon33 is a compliance-first middleware that lets LLMs safely connect to EHRs, scheduling, and clinical workflows. One API. HIPAA guardrails. Hospital-ready.',
  keywords: ['AI', 'healthcare', 'HIPAA', 'EHR', 'compliance', 'middleware'],
  authors: [{ name: 'Axon33' }],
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
