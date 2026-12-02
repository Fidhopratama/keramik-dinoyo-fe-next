'use client'

type WorkshopToolbarProps = {
  search: string
  setSearch: (value: string) => void
  statusFilter: string
  setStatusFilter: (value: string) => void
  sort: string
  setSort: (value: string) => void
}

export default function WorkshopToolbar({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  sort,
  setSort,
}: WorkshopToolbarProps) {
  return (
    <div className="workshop-toolbar">
      <div className="workshop-search">
        <span className="workshop-search-icon">⌕</span>

        <input
          type="text"
          placeholder="Cari kegiatan, instruktur, atau lokasi..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <select
        className="workshop-filter"
        value={statusFilter}
        onChange={(event) => setStatusFilter(event.target.value)}
      >
        <option value="all">Semua Status</option>
        <option value="upcoming">Akan Datang</option>
        <option value="ongoing">Berlangsung</option>
        <option value="completed">Selesai</option>
        <option value="cancelled">Dibatalkan</option>
      </select>

      <select
        className="workshop-filter"
        value={sort}
        onChange={(event) => setSort(event.target.value)}
        aria-label="Urutkan kegiatan"
      >
        <option value="default">Urutan awal</option>
        <option value="date-asc">Tanggal terdekat</option>
        <option value="date-desc">Tanggal terjauh</option>
        <option value="title-asc">Judul A-Z</option>
        <option value="title-desc">Judul Z-A</option>
      </select>
    </div>
  )
}