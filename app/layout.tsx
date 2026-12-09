import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
export const metadata: Metadata = { title: 'Saket S Ghodeswar | Portfolio', description: 'Portfolio of Saket S Ghodeswar, data analyst, data scientist, and AI/ML engineer.' }
export const viewport: Viewport = { themeColor: '#111827' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${inter.variable} font-sans antialiased`}>{children}</body></html>
}
