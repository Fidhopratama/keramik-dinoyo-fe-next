import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'

import type { ProductPagination as ProductPaginationInfo } from '../../../types/product'

type Props = {
  pagination: ProductPaginationInfo
  loading: boolean
  onPageChange: (page: number) => void
}

export default function ProductPagination({
  pagination,
  loading,
  onPageChange,
}: Props) {
  const { page, limit, total, totalPages } = pagination
  const start = total === 0 ? 0 : (page - 1) * limit + 1
  const end = Math.min(page * limit, total)
  const [pageInput, setPageInput] = useState(String(page))

  useEffect(() => {
    if (!loading) setPageInput(String(page))
  }, [loading, page])

  const submitPage = () => {
    const lastPage = Math.max(totalPages, 1)
    const nextPage = Math.min(Math.max(Number(pageInput) || 1, 1), lastPage)
    setPageInput(String(nextPage))
    onPageChange(nextPage)
  }

  return (
    <div className="pr-pagination">
      <p aria-live="polite">
        Menampilkan {start}–{end} dari {total} produk
      </p>

      <nav className="pr-page-nav" aria-label="Pagination produk">
        <button
          type="button"
          className="pr-page-arrow"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || loading}
          aria-label="Previous"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="pr-page-value">
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            aria-label="Nomor halaman"
            value={pageInput}
            disabled={loading || totalPages === 0}
            onChange={(event) =>
              setPageInput(event.target.value.replace(/\D/g, ''))
            }
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                submitPage()
              }
            }}
          />
          <span>/ {totalPages}</span>
        </div>
        <button
          type="button"
          className="pr-page-arrow"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages || totalPages === 0 || loading}
          aria-label="Next"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </nav>
    </div>
  )
}
