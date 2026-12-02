import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Masuk',
  description: 'Masuk ke dashboard admin Keramik Dinoyo.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}