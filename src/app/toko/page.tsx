'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Plus } from 'lucide-react'

import AdminLayout from '../../components/AdminLayout'
import Pagination from '../../components/Pagination'
import useShops from '../../hooks/useShops'
import useListQuery from '../../hooks/useListQuery'
import usePreferences from '../../hooks/usePreferences'
import {
  emptyForm,
  formFromShop,
  validateShopForm,
} from '../../lib/shop'
import type { Shop, ShopFormData } from '../../types/shop'
import ShopModal from './components/ShopModal'
import ShopStyles from './components/ShopStyles'
import ShopTable from './components/ShopTable'
import ShopToolbar from './components/ShopToolbar'

function TokoPageContent() {
  const {
    shops,
    loading,
    saving,
    deletingId,
    error,
    success,
    imageUploadStatus,
    imageUploadProgress,
    imageUploadMessage,
    setError,
    setSuccess,
    save,
    remove,
  } = useShops()
  const {
    query,
    status,
    sort,
    page,
    setQuery,
    setStatus,
    setSort,
    setPage,
    removeParam,
  } = useListQuery()
  const { prefs } = usePreferences()
  const pageSize = Math.max(1, Number(prefs.perPage) || 10)

  const [showForm, setShowForm] = useState(false)
  const [editingShop, setEditingShop] = useState<Shop | null>(null)
  const [form, setForm] = useState<ShopFormData>({ ...emptyForm })
  const [highlightId, setHighlightId] = useState('')
  const [selectedAddress, setSelectedAddress] = useState('')
  const filteredShops = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    const filtered = shops.filter((shop) => {
      const matchesQuery =
        !normalizedQuery ||
        [shop.name, shop.address, shop.description]
          .filter(Boolean)
          .some((value) => value!.toLocaleLowerCase().includes(normalizedQuery))
      const active =
        shop.is_active === true ||
        shop.is_active === 1 ||
        shop.is_active === '1' ||
        shop.is_active === 'true'
      const matchesStatus =
        status === 'all' || (status === 'active' ? active : !active)

      return matchesQuery && matchesStatus
    })

    if (sort === 'name-asc' || sort === 'name-desc') {
      filtered.sort((left, right) => {
        const result = (left.name || '').localeCompare(right.name || '', 'id')
        return sort === 'name-asc' ? result : -result
      })
    }

    return filtered
  }, [shops, query, status, sort])
  const totalPages = Math.ceil(filteredShops.length / pageSize)
  const currentPage = Math.min(page, Math.max(totalPages, 1))
  const visibleShops = filteredShops.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  useEffect(() => {
    if (page !== currentPage) setPage(currentPage)
  }, [page, currentPage, setPage])

  function openAddForm() {
    setEditingShop(null)
    setForm({ ...emptyForm })
    setSelectedAddress('')
    setError('')
    setSuccess('')
    setShowForm(true)
  }

  function openEditForm(shop: Shop) {
    setEditingShop(shop)
    setForm(formFromShop(shop))
    setSelectedAddress(shop.address || '')
    setError('')
    setSuccess('')
    setShowForm(true)
  }

  function closeForm() {
    if (saving) return

    setShowForm(false)
    setEditingShop(null)
    setForm({ ...emptyForm })
    setSelectedAddress('')
    setError('')
  }

  // Dari dashboard: /toko?shop=ID menyorot toko tanpa menghapus filter URL lain.
  useEffect(() => {
    if (loading || shops.length === 0) return

    const id = new URLSearchParams(window.location.search).get('shop')
    if (!id) return

    const targetIndex = filteredShops.findIndex((item) => String(item.id) === id)
    if (targetIndex < 0) {
      removeParam('shop')
      return
    }

    const targetPage = Math.floor(targetIndex / pageSize) + 1
    if (page !== targetPage) {
      setPage(targetPage)
      return
    }

    const target = filteredShops[targetIndex]

    setHighlightId(String(target.id))

    window.setTimeout(() => {
      document
        .getElementById(`shop-${target.id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 150)

    removeParam('shop')
    const timer = window.setTimeout(() => setHighlightId(''), 4000)

    return () => window.clearTimeout(timer)
  }, [loading, filteredShops, shops.length, page, pageSize, setPage, removeParam])

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const target = event.target
    setError('')

    if (target.name === 'address') {
      setSelectedAddress('')
    }

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm((current) => ({
        ...current,
        [target.name]: target.checked,
      }))
      return
    }

    setForm((current) => ({
      ...current,
      [target.name]: target.value,
    }))
  }

  function handleAddressSelect(address: string) {
    setSelectedAddress(address)
    setForm((current) => ({ ...current, address }))
    setError('')
  }

  function handleImageChange(file: File | null) {
    setError('')

    setForm((current) => ({
      ...current,
      imageFile: file,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const problem = validateShopForm(form, selectedAddress)

    if (problem) {
      setError(problem)
      return
    }

    const ok = await save(form, editingShop)
    if (!ok) return

    setShowForm(false)
    setEditingShop(null)
    setForm({ ...emptyForm })
  }

  async function handleDelete(shop: Shop) {
    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus toko "${shop.name}"?`,
    )

    if (!confirmed) return

    await remove(shop)
  }

  return (
    <AdminLayout>
      <ShopStyles />

      <div className="sh">
        <div className="sh-head">
          <div>
            <h2>Data Toko</h2>
            <p>Kelola data toko keramik di Kampung Keramik Dinoyo.</p>
          </div>

          <button type="button" className="sh-btn primary" onClick={openAddForm}>
            <Plus size={18} aria-hidden="true" />
            Tambah Toko
          </button>
        </div>

        {success && <div className="sh-alert success">{success}</div>}

        {error && !showForm && <div className="sh-alert error">{error}</div>}

        <ShopToolbar
          query={query}
          status={status}
          sort={sort}
          onQueryChange={setQuery}
          onStatusChange={setStatus}
          onSortChange={setSort}
        />

        {loading ? (
          <div className="sh-loading">Memuat data toko...</div>
        ) : (
          <ShopTable
            shops={visibleShops}
            deletingId={deletingId}
            highlightId={highlightId}
            emptyMessage={shops.length > 0 ? 'Coba ubah kata kunci atau filter status.' : undefined}
            onEdit={openEditForm}
            onDelete={handleDelete}
            onAdd={openAddForm}
          />
        )}
        {!loading && (
          <Pagination
            page={currentPage}
            pageSize={pageSize}
            totalItems={filteredShops.length}
            onPageChange={setPage}
          />
        )}

        <ShopModal
          show={showForm}
          editing={Boolean(editingShop)}
          form={form}
          saving={saving}
          imageUploadStatus={imageUploadStatus}
          imageUploadProgress={imageUploadProgress}
          imageUploadMessage={imageUploadMessage}
          selectedAddress={selectedAddress}
          error={error}
          onChange={handleChange}
          onAddressSelect={handleAddressSelect}
          onImageChange={handleImageChange}
          onSubmit={handleSubmit}
          onClose={closeForm}
        />
      </div>
    </AdminLayout>
  )
}

export default function TokoPage() {
  return (
    <Suspense
      fallback={
        <AdminLayout>
          <div style={{ padding: 24, color: '#8b827b' }}>Memuat data toko...</div>
        </AdminLayout>
      }
    >
      <TokoPageContent />
    </Suspense>
  )
}
