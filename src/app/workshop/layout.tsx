import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Kelola Workshop',
  description: 'Kelola jadwal dan data workshop keramik.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}