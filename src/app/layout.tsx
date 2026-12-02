import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Keramik Dinoyo',
    template: '%s | Keramik Dinoyo',
  },
  description: 'Admin Dashboard Keramik Dinoyo Malang',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}