
'use client'

import type { ChangeEvent, FormEvent } from 'react'
import ImageUploadField from '../../../components/ImageUploadField'
import { validateDetailedAddress } from '../../../lib/common'
import type { ImageUploadPhase } from '../../../lib/imageUpload'
import type { WorkshopFormData } from '../../../types/workshop'

type WorkshopFormProps = {
  form: WorkshopFormData
  setForm: (
    value:
      | WorkshopFormData
      | ((prev: WorkshopFormData) => WorkshopFormData),
  ) => void
  imageFile: File | null
  imagePreview: string
  error: string
  saving: boolean
  imageUploadStatus: ImageUploadPhase
  imageUploadProgress: number
  imageUploadMessage: string
  onImageChange: (file: File | null) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onCancel: () => void
  editing: boolean
}

export default function WorkshopForm({
  form,
  setForm,
  imageFile,
  imagePreview,
  error,
  saving,
  imageUploadStatus,
  imageUploadProgress,
  imageUploadMessage,
  onImageChange,
  onSubmit,
  onCancel,
  editing,
}: WorkshopFormProps) {
  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const locationError = form.location.trim()
    ? validateDetailedAddress(form.location, 'Lokasi workshop')
    : ''

  return (
    <form onSubmit={onSubmit}>
      <div className="workshop-form-group">
        <label>
          Judul Kegiatan<span>*</span>
        </label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Contoh: Workshop Membuat Keramik"
          required
          disabled={saving}
        />
      </div>

      <div className="workshop-form-group">
        <label>Deskripsi</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Deskripsi singkat kegiatan..."
          rows={4}
          disabled={saving}
        />
      </div>

      <div className="workshop-form-row">
        <div className="workshop-form-group">
          <label>Instruktur</label>
          <input
            type="text"
            name="instructor"
            value={form.instructor}
            onChange={handleChange}
            placeholder="Nama instruktur"
            disabled={saving}
          />
        </div>

        <div className="workshop-form-group">
          <label>Nomor WhatsApp Pengrajin</label>
          <input
            type="tel"
            name="whatsapp"
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="Contoh: 6281234567890"
            disabled={saving}
          />
          <small>Gunakan kode negara 62, tanpa tanda + atau spasi.</small>
        </div>
      </div>

      <div className="workshop-form-row">
        <div className="workshop-form-group">
          <label>Kapasitas</label>
          <input
            type="number"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
            min={1}
            required
            disabled={saving}
          />
        </div>

        <div className="workshop-form-group">
          <label>
            Tanggal<span>*</span>
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            disabled={saving}
          />
        </div>
      </div>

      <div className="workshop-form-row">
        <div className="workshop-form-group">
          <label>
            Status<span>*</span>
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            required
            disabled={saving}
          >
            <option value="upcoming">Akan Datang</option>
            <option value="ongoing">Berlangsung</option>
            <option value="completed">Selesai</option>
            <option value="cancelled">Dibatalkan</option>
          </select>
        </div>

        <div className="workshop-form-group">
          <label>
            Jam Mulai<span>*</span>
          </label>
          <input
            type="time"
            name="start_time"
            value={form.start_time}
            onChange={handleChange}
            required
            disabled={saving}
          />
        </div>
      </div>

      <div className="workshop-form-row">
        <div className="workshop-form-group">
          <label>
            Jam Selesai<span>*</span>
          </label>
          <input
            type="time"
            name="end_time"
            value={form.end_time}
            onChange={handleChange}
            required
            disabled={saving}
          />
        </div>

        <div className="workshop-form-group">
          <label>
            Lokasi<span>*</span>
          </label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Lokasi workshop"
            required
            disabled={saving}
            aria-invalid={Boolean(locationError)}
            aria-describedby={
              locationError ? 'workshop-location-error' : undefined
            }
          />
          {locationError && (
            <small
              id="workshop-location-error"
              className="workshop-field-error"
              role="alert"
            >
              {locationError}
            </small>
          )}
        </div>
      </div>

      <div className="workshop-form-group">
        <ImageUploadField
          id="workshop-image-input"
          label="Foto Kegiatan"
          file={imageFile}
          imageUrl={imagePreview}
          disabled={saving}
          status={imageUploadStatus}
          progress={imageUploadProgress}
          statusMessage={imageUploadMessage}
          onChange={onImageChange}
        />
      </div>

      {error && (
        <div className="workshop-error" role="alert">
          {error}
        </div>
      )}

      <div className="workshop-modal-actions">
        <button
          type="button"
          className="workshop-cancel"
          onClick={onCancel}
          disabled={saving}
        >
          Batal
        </button>

        <button type="submit" className="workshop-save" disabled={saving}>
          {saving
            ? 'Menyimpan...'
            : editing
              ? 'Simpan Perubahan'
              : 'Tambah Kegiatan'}
        </button>
      </div>
    </form>
  )
}
