import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Kelola Toko',
  description: 'Kelola data toko keramik di Kampung Keramik Dinoyo.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}