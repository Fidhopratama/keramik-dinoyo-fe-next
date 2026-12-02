import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Profil Admin',
  description: 'Lihat dan ubah profil admin.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}