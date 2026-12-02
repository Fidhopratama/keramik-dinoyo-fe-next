'use client'

import { Search } from 'lucide-react'

type ShopToolbarProps = {
  query: string
  status: string
  sort: string
  onQueryChange: (value: string) => void
  onStatusChange: (value: string) => void
  onSortChange: (value: string) => void
}

export default function ShopToolbar({
  query,
  status,
  sort,
  onQueryChange,
  onStatusChange,
  onSortChange,
}: ShopToolbarProps) {
  return (
    <div className="sh-list-toolbar">
      <label className="sh-list-search">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={query}
          placeholder="Cari nama, alamat, atau deskripsi toko..."
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>
      <select
        className="sh-list-select"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
        aria-label="Filter status toko"
      >
        <option value="all">Semua Status</option>
        <option value="active">Toko aktif</option>
        <option value="inactive">Toko tidak aktif</option>
      </select>
      <select
        className="sh-list-select"
        value={sort}
        onChange={(event) => onSortChange(event.target.value)}
        aria-label="Urutkan toko"
      >
        <option value="default">Urutan awal</option>
        <option value="name-asc">Nama A-Z</option>
        <option value="name-desc">Nama Z-A</option>
      </select>
    </div>
  )
}
