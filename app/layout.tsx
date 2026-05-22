import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contract Deadline Alerter — Never Miss a Contract Deadline',
  description: 'Upload contract PDFs, auto-extract deadlines with AI, and get escalating email alerts before violations. Protect your business from costly penalties.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="955d9061-cafe-4b50-9e26-307a295dd2f6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
