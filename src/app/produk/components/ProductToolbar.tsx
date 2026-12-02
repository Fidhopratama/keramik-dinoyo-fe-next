import { Search } from 'lucide-react'

type Props = {
  value: string
  status: string
  sort: string
  onChange: (value: string) => void
  onStatusChange: (value: string) => void
  onSortChange: (value: string) => void
  onSearch: () => void
}

export default function ProductToolbar({
  value,
  status,
  sort,
  onChange,
  onStatusChange,
  onSortChange,
  onSearch,
}: Props) {
  return (
    <div className="pr-toolbar">
      <label className="pr-search">
        <Search size={16} aria-hidden="true" />
        <input
          type="text"
          value={value}
          placeholder="Cari nama produk..."
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSearch()
          }}
        />
      </label>

      <button type="button" className="pr-btn ghost" onClick={onSearch}>
        Cari
      </button>
      <select
        className="pr-list-select"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
        aria-label="Filter status produk"
      >
        <option value="all">Semua Status</option>
        <option value="active">Aktif</option>
        <option value="inactive">Tidak aktif</option>
      </select>
      <select
        className="pr-list-select"
        value={sort}
        onChange={(event) => onSortChange(event.target.value)}
        aria-label="Urutkan produk"
      >
        <option value="default">Urutan awal</option>
        <option value="name-asc">Nama A-Z</option>
        <option value="name-desc">Nama Z-A</option>
      </select>
    </div>
  )
}