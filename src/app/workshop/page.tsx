'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

import AdminLayout from '../../components/AdminLayout'
import Pagination from '../../components/Pagination'
import NoticeToast from '../../components/NoticeToast'
import useListQuery from '../../hooks/useListQuery'
import usePreferences from '../../hooks/usePreferences'
import useNotice from '../../hooks/useNotice'
import useWorkshops from '../../hooks/useWorkshops'
import {
  filterWorkshops,
  formFromWorkshop,
  getImageForWorkshop,
  initialForm,
  validateWorkshopForm,
} from '../../lib/workshop'
import type { Workshop, WorkshopFormData } from '../../types/workshop'
import WorkshopCard from './components/WorkshopCard'
import WorkshopModal from './components/WorkshopModal'
import WorkshopStyles from './components/WorkshopStyles'
import WorkshopToolbar from './components/WorkshopToolbar'

function WorkshopPageContent() {
  const { notice, show: showNotice } = useNotice()
  const listQuery = useListQuery()
  const { page, setPage } = listQuery
  const { prefs } = usePreferences()
  const pageSize = Math.max(1, Number(prefs.perPage) || 10)
  const {
    workshops,
    loading,
    error,
    saving,
    deletingId,
    imageUploadStatus,
    imageUploadProgress,
    imageUploadMessage,
    fetchWorkshops,
    save,
    remove,
  } = useWorkshops()

  const [showModal, setShowModal] = useState(false)
  const [editingWorkshop, setEditingWorkshop] = useState<Workshop | null>(null)
  const [form, setForm] = useState<WorkshopFormData>({ ...initialForm })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [formError, setFormError] = useState('')

  const updateForm = (
    value:
      | WorkshopFormData
      | ((prev: WorkshopFormData) => WorkshopFormData),
  ) => {
    setForm(value)
    setFormError('')
  }

  const openCreateModal = () => {
    setEditingWorkshop(null)
    setForm({ ...initialForm })
    setImageFile(null)
    setImagePreview('')
    setFormError('')
    setShowModal(true)
  }

  const openEditModal = (workshop: Workshop, index: number) => {
    const edit = formFromWorkshop(workshop, index)

    setEditingWorkshop(workshop)
    setForm(edit.form)
    setImageFile(null)
    setImagePreview(edit.preview)
    setFormError('')
    setShowModal(true)
  }

  const closeModal = () => {
    if (saving) return

    setShowModal(false)
    setEditingWorkshop(null)
    setForm({ ...initialForm })
    setImageFile(null)
    setImagePreview('')
    setFormError('')
  }

  const handleImageChange = (file: File | null) => {
    setImageFile(file)
    setFormError('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (saving) return

    const problem = validateWorkshopForm(form, imageFile)
    if (problem) {
      setFormError(problem)
      return
    }

    const result = await save(form, imageFile, editingWorkshop)

    if (!result.ok) {
      setFormError(result.message)
      return
    }

    showNotice('success', result.message)

    setShowModal(false)
    setEditingWorkshop(null)
    setForm({ ...initialForm })
    setImageFile(null)
    setImagePreview('')
    setFormError('')

    await fetchWorkshops()
  }

  const handleDelete = async (workshop: Workshop) => {
    if (deletingId !== null) return

    const confirmed = window.confirm(
      `Yakin ingin menghapus kegiatan "${workshop.title}"?`,
    )

    if (!confirmed) return

    const result = await remove(workshop)

    showNotice(result.ok ? 'success' : 'error', result.message)
  }

  const filteredWorkshops = useMemo(() => {
    const filtered = filterWorkshops(
      workshops,
      listQuery.query,
      listQuery.status,
    )

    if (
      listQuery.sort === 'date-asc' ||
      listQuery.sort === 'date-desc' ||
      listQuery.sort === 'title-asc' ||
      listQuery.sort === 'title-desc'
    ) {
      filtered.sort((left, right) => {
        const isDateSort = listQuery.sort.startsWith('date')
        const result = isDateSort
          ? String(left.date || '').localeCompare(String(right.date || ''))
          : String(left.title || '').localeCompare(
              String(right.title || ''),
              'id',
            )
        return listQuery.sort.endsWith('desc') ? -result : result
      })
    }

    return filtered
  }, [workshops, listQuery.query, listQuery.status, listQuery.sort])
  const totalPages = Math.ceil(filteredWorkshops.length / pageSize)
  const currentPage = Math.min(listQuery.page, Math.max(totalPages, 1))
  const visibleWorkshops = filteredWorkshops.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  useEffect(() => {
    if (page !== currentPage) setPage(currentPage)
  }, [page, setPage, currentPage])

  if (loading) {
    return (
      <AdminLayout>
        <div className="workshop-page">
          <WorkshopStyles />
          <div className="workshop-loading">Memuat data kegiatan...</div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="workshop-page">
        <WorkshopStyles />

        <div className="workshop-heading">
          <div>
            <h1>Workshop &amp; Kegiatan</h1>
            <p>Kelola kegiatan dan workshop Kampung Keramik Dinoyo.</p>
          </div>

          <button
            type="button"
            className="workshop-add-button"
            onClick={openCreateModal}
          >
            + Tambah Kegiatan
          </button>
        </div>

        {error && <div className="workshop-error">{error}</div>}

        <NoticeToast notice={notice} />

        <WorkshopToolbar
          search={listQuery.query}
          setSearch={listQuery.setQuery}
          statusFilter={listQuery.status}
          setStatusFilter={listQuery.setStatus}
          sort={listQuery.sort}
          setSort={listQuery.setSort}
        />

        <div className="workshop-grid">
          {visibleWorkshops.length === 0 ? (
            <div className="workshop-empty">
              <div className="workshop-empty-icon">{'\u25A3'}</div>

              <h3>
                {workshops.length === 0
                  ? 'Belum ada kegiatan'
                  : 'Kegiatan tidak ditemukan'}
              </h3>

              <p>
                {workshops.length === 0
                  ? 'Tambahkan workshop atau kegiatan baru.'
                  : 'Coba gunakan kata kunci pencarian lain.'}
              </p>

              {workshops.length === 0 && (
                <button
                  type="button"
                  className="workshop-add-button"
                  onClick={openCreateModal}
                >
                  + Tambah Kegiatan
                </button>
              )}
            </div>
          ) : (
            visibleWorkshops.map((workshop) => {
              const originalIndex = workshops.findIndex(
                (item) => item.id === workshop.id,
              )

              return (
                <WorkshopCard
                  key={workshop.id}
                  workshop={workshop}
                  imageUrl={getImageForWorkshop(workshop, originalIndex)}
                  deleting={deletingId === workshop.id}
                  disabled={deletingId !== null || saving}
                  onEdit={() => openEditModal(workshop, originalIndex)}
                  onDelete={() => void handleDelete(workshop)}
                />
              )
            })
          )}
        </div>

        <Pagination
          page={currentPage}
          pageSize={pageSize}
          totalItems={filteredWorkshops.length}
          onPageChange={listQuery.setPage}
        />

        {showModal && (
          <WorkshopModal
            editing={Boolean(editingWorkshop)}
            saving={saving}
            imageUploadStatus={imageUploadStatus}
            imageUploadProgress={imageUploadProgress}
            imageUploadMessage={imageUploadMessage}
            form={form}
            setForm={updateForm}
            imageFile={imageFile}
            imagePreview={imagePreview}
            error={formError}
            onImageChange={handleImageChange}
            onSubmit={handleSubmit}
            onClose={closeModal}
          />
        )}
      </div>
    </AdminLayout>
  )
}

export default function WorkshopPageWithSuspense() {
  return (
    <Suspense
      fallback={
        <AdminLayout>
          <div style={{ padding: 24, color: '#8b827b' }}>Memuat data kegiatan...</div>
        </AdminLayout>
      }
    >
      <WorkshopPageContent />
    </Suspense>
  )
}
