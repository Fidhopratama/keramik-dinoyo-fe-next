import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Ringkasan toko, produk, dan aktivitas Keramik Dinoyo.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}