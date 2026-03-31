import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jason Qin - Full Stack Developer',
  description: 'Portfolio of Jason Qin - 6+ years experience in Frontend and Backend Development',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}