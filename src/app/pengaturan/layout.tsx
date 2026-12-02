import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Pengaturan',
  description: 'Atur notifikasi, preferensi, dan status sistem.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}