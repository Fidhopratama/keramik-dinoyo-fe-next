'use client'

type PaginationProps = {
  page: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
}

export default function Pagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / pageSize)

  if (totalItems === 0 || totalPages < 2) return null

  const firstItem = (page - 1) * pageSize + 1
  const lastItem = Math.min(page * pageSize, totalItems)
  const startPage = Math.max(1, Math.min(page - 2, totalPages - 4))
  const endPage = Math.min(totalPages, startPage + 4)

  return (
    <nav
      aria-label="Navigasi halaman daftar"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 20,
      }}
    >
      <span style={{ color: '#8b827b', fontSize: 14 }}>
        Menampilkan {firstItem}-{lastItem} dari {totalItems} data
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Halaman sebelumnya"
          style={{
            padding: '7px 10px',
            border: '1px solid #ece6df',
            borderRadius: 8,
            background: '#fff',
            color: '#4a423d',
            cursor: page <= 1 ? 'not-allowed' : 'pointer',
          }}
        >
          Sebelumnya
        </button>
        {Array.from({ length: endPage - startPage + 1 }, (_, index) => {
          const pageNumber = startPage + index
          return (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              aria-current={pageNumber === page ? 'page' : undefined}
              aria-label={`Halaman ${pageNumber}`}
              disabled={pageNumber === page}
              style={{
                minWidth: 34,
                padding: '7px 10px',
                border: '1px solid #ece6df',
                borderRadius: 8,
                background: pageNumber === page ? '#fbeee4' : '#fff',
                color: pageNumber === page ? '#c4693a' : '#4a423d',
                cursor: pageNumber === page ? 'default' : 'pointer',
              }}
            >
              {pageNumber}
            </button>
          )
        })}
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Halaman berikutnya"
          style={{
            padding: '7px 10px',
            border: '1px solid #ece6df',
            borderRadius: 8,
            background: '#fff',
            color: '#4a423d',
            cursor: page >= totalPages ? 'not-allowed' : 'pointer',
          }}
        >
          Berikutnya
        </button>
      </div>
    </nav>
  )
}