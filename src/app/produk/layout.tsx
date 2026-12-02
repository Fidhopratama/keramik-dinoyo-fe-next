import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Kelola Produk',
  description: 'Kelola produk keramik: tambah, ubah, dan hapus.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}