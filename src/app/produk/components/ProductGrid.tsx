import { Plus } from 'lucide-react'

import type { Product } from '../../../types/product'
import ProductCard from './ProductCard'

type Props = {
  products: Product[]
  loading: boolean
  emptyMessage?: string
  deletingId: number | string | null
  onAdd: () => void
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

export default function ProductGrid({
  products,
  loading,
  emptyMessage,
  deletingId,
  onAdd,
  onEdit,
  onDelete,
}: Props) {
  if (loading) {
    return (
      <div className="pr-empty">
        <p>Memuat data produk...</p>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="pr-empty">
        <strong>{emptyMessage ? 'Produk tidak ditemukan' : 'Belum ada produk'}</strong>
        <p>{emptyMessage || 'Tambahkan produk pertama.'}</p>
        {!emptyMessage && (
          <button type="button" className="pr-btn primary" onClick={onAdd}>
            <Plus size={18} aria-hidden="true" />
            Tambah Produk
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="pr-grid">
      {products.map((product) => (
        <ProductCard
          key={`${product.id}-${product.image ?? ''}`}
          product={product}
          deleting={deletingId === product.id}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
