'use client'

import { Suspense, useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

import AdminLayout from '../../components/AdminLayout'
import Pagination from '../../components/Pagination'
import useProducts from '../../hooks/useProducts'
import useListQuery from '../../hooks/useListQuery'
import usePreferences from '../../hooks/usePreferences'
import {
  formFromProduct,
  initialForm,
  validateForm,
} from '../../lib/product'
import type { Product, ProductForm } from '../../types/product'
import DeleteConfirm from './components/DeleteConfirm'
import ProductFormModal from './components/ProductFormModal'
import ProductGrid from './components/ProductGrid'
import ProductHeader from './components/ProductHeader'
import ProductStyles from './components/ProductStyles'
import ProductToolbar from './components/ProductToolbar'

function ProdukPageContent() {
  const listQuery = useListQuery()
  const { page, setPage } = listQuery
  const { prefs } = usePreferences()
  const pageSize = Math.max(1, Number(prefs.perPage) || 10)
  const {
    products,
    shops,
    totalProducts,
    loading,
    saving,
    deletingId,
    error,
    imageUploadStatus,
    imageUploadProgress,
    imageUploadMessage,
    fetchData,
    save,
    remove,
  } = useProducts({
    query: listQuery.query,
    status: listQuery.status,
    sort: listQuery.sort,
    page: listQuery.page,
    pageSize,
  })

  const totalPages = Math.ceil(totalProducts / pageSize)
  const currentPage = Math.min(listQuery.page, Math.max(totalPages, 1))

  useEffect(() => {
    if (page !== currentPage) setPage(currentPage)
  }, [page, setPage, currentPage])

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState<ProductForm>({ ...initialForm })
  const [formError, setFormError] = useState('')
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)

  const resetForm = () => {
    setShowForm(false)
    setEditing(null)
    setForm({ ...initialForm })
    setFormError('')
  }

  const openAddForm = () => {
    setEditing(null)
    setForm({ ...initialForm })
    setFormError('')
    setShowForm(true)
  }

  const openEditForm = (product: Product) => {
    setEditing(product)
    setForm(formFromProduct(product))
    setFormError('')
    setShowForm(true)
  }

  const closeForm = () => {
    if (saving) return
    resetForm()
  }

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setFormError('')
  }

  const handleImageChange = (file: File | null) => {
    setForm((current) => ({
      ...current,
      imageFile: file,
    }))
    setFormError('')
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setFormError('')

    const problem = validateForm(form)

    if (problem) {
      setFormError(problem)
      return
    }

    const message = await save(form, editing)

    if (message) {
      setFormError(message)
      return
    }

    resetForm()
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return

    await remove(deleteTarget)
    setDeleteTarget(null)
  }

  return (
    <AdminLayout>
      <ProductStyles />

      <div className="pr">
        <ProductHeader onAdd={openAddForm} />

        <ProductToolbar
          value={listQuery.query}
          status={listQuery.status}
          sort={listQuery.sort}
          onChange={listQuery.setQuery}
          onStatusChange={listQuery.setStatus}
          onSortChange={listQuery.setSort}
          onSearch={fetchData}
        />

        {error && <div className="pr-error">{error}</div>}

        <ProductGrid
          products={products}
          loading={loading}
          emptyMessage={
            totalProducts > 0 || listQuery.query || listQuery.status !== 'all'
              ? 'Coba ubah kata kunci atau filter status.'
              : undefined
          }
          deletingId={deletingId}
          onAdd={openAddForm}
          onEdit={openEditForm}
          onDelete={setDeleteTarget}
        />
        {!loading && (
          <Pagination
            page={currentPage}
            pageSize={pageSize}
            totalItems={totalProducts}
            onPageChange={listQuery.setPage}
          />
        )}

        {showForm && (
          <ProductFormModal
            editing={Boolean(editing)}
            form={form}
            shops={shops}
            saving={saving}
            error={formError}
            imageUploadStatus={imageUploadStatus}
            imageUploadProgress={imageUploadProgress}
            imageUploadMessage={imageUploadMessage}
            onChange={handleChange}
            onImage={handleImageChange}
            onSubmit={handleSubmit}
            onClose={closeForm}
          />
        )}

        {deleteTarget && (
          <DeleteConfirm
            name={deleteTarget.name}
            deleting={deletingId === deleteTarget.id}
            onConfirm={confirmDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
      </div>
    </AdminLayout>
  )
}

export default function ProdukPageWithSuspense() {
  return (
    <Suspense
      fallback={
        <AdminLayout>
          <div style={{ padding: 24, color: '#8b827b' }}>Memuat data produk...</div>
        </AdminLayout>
      }
    >
      <ProdukPageContent />
    </Suspense>
  )
}
