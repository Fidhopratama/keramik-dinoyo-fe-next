'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import {
  createProduct,
  deleteProduct,
  getProducts,
  getShops,
  updateProduct,
} from '../services/api'
import { getMessage } from '../lib/common'
import { uploadImageToCloudinary } from '../lib/imageUpload'
import type { ImageUploadPhase } from '../lib/imageUpload'
import {
  buildProductPayload,
  getFormMessage,
  parseProductsResponse,
} from '../lib/product'
import type {
  Product,
  ProductForm,
  ProductPagination,
  Shop,
} from '../types/product'

type ProductListQuery = {
  query: string
  status: string
  sort: string
  page: number
  pageSize: number
}

export default function useProducts(listQuery: ProductListQuery) {
  const { query, status, sort, page, pageSize } = listQuery
  const [products, setProducts] = useState<Product[]>([])
  const [pagination, setPagination] = useState<ProductPagination>({
    total: 0,
    page: 1,
    limit: pageSize,
    totalPages: 0,
  })
  const [shops, setShops] = useState<Shop[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<number | string | null>(null)
  const [error, setError] = useState('')
  const [imageUploadStatus, setImageUploadStatus] =
    useState<ImageUploadPhase>('idle')
  const [imageUploadProgress, setImageUploadProgress] = useState(0)
  const [imageUploadMessage, setImageUploadMessage] = useState('')
  const requestId = useRef(0)

  const fetchData = useCallback(async (requestedPage = page) => {
    const currentRequestId = ++requestId.current

    try {
      setLoading(true)
      setError('')

      const [productsResponse, shopsResponse] = await Promise.all([
        getProducts({
          page: requestedPage,
          limit: pageSize,
          search: query || undefined,
          status: status === 'all' ? undefined : status,
        }),
        getShops(),
      ])

      if (currentRequestId !== requestId.current) return

      let result = parseProductsResponse(
        productsResponse.data,
        requestedPage,
        pageSize,
      )

      const lastPage = Math.max(1, result.pagination.totalPages)
      if (requestedPage > lastPage) {
        const correctedResponse = await getProducts({
          page: lastPage,
          limit: pageSize,
          search: query || undefined,
          status: status === 'all' ? undefined : status,
        })
        result = parseProductsResponse(
          correctedResponse.data,
          lastPage,
          pageSize,
        )
      }

      if (currentRequestId !== requestId.current) return

      const sortedProducts = [...result.products]
      if (sort === 'name-asc' || sort === 'name-desc') {
        sortedProducts.sort((left, right) => {
          const comparison = left.name.localeCompare(right.name, 'id')
          return sort === 'name-asc' ? comparison : -comparison
        })
      }

      setProducts(sortedProducts)
      setPagination(result.pagination)
      setShops(shopsResponse.data?.data || [])
    } catch (err) {
      if (currentRequestId !== requestId.current) return
      console.error(err)
      setError(getMessage(err, 'Gagal mengambil data produk.'))
    } finally {
      if (currentRequestId === requestId.current) setLoading(false)
    }
  }, [page, pageSize, query, sort, status])

  useEffect(() => {
    void fetchData()
  }, [fetchData])

  // Mengembalikan pesan error, atau teks kosong kalau berhasil.
  const save = async (form: ProductForm, editing: Product | null) => {
    let imageUploadInProgress = false
    try {
      setSaving(true)

      setImageUploadStatus('idle')
      setImageUploadProgress(0)
      setImageUploadMessage('')

      let imageUrl: string | undefined
      if (form.imageFile) {
        imageUploadInProgress = true
        imageUrl = await uploadImageToCloudinary(
          form.imageFile,
          setImageUploadProgress,
          setImageUploadStatus,
        )
        imageUploadInProgress = false
      }
      const data = buildProductPayload(form, editing, imageUrl)

      if (editing) {
        await updateProduct(editing.id, data)
      } else {
        await createProduct(data)
      }

      await fetchData()
      return ''
    } catch (err) {
      if (imageUploadInProgress) {
        setImageUploadStatus('error')
        const uploadError =
          err instanceof Error ? err.message : 'Upload gambar gagal.'
        setImageUploadMessage(uploadError)
        return uploadError
      } else {
        console.error(err)
      }
      return getFormMessage(err, 'Gagal menyimpan produk.')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (product: Product) => {
    try {
      setDeletingId(product.id)
      setError('')

      await deleteProduct(product.id)
      await fetchData()
      return true
    } catch (err) {
      console.error(err)
      setError(getMessage(err, 'Produk tidak bisa dihapus.'))
      return false
    } finally {
      setDeletingId(null)
    }
  }

  return {
    products,
    pagination,
    shops,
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
  }
}
