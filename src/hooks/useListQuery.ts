'use client'

import { useCallback, useEffect, useRef } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

type ListQueryKey = 'q' | 'status' | 'sort' | 'page'

export default function useListQuery() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const searchParamsString = searchParams.toString()
  const currentParams = useRef(searchParamsString)
  const query = searchParams.get('q') || ''
  const status = searchParams.get('status') || 'all'
  const sort = searchParams.get('sort') || 'default'
  const rawPage = Number(searchParams.get('page') || 1)
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1

  useEffect(() => {
    currentParams.current = searchParamsString
  }, [searchParamsString])

  const updateParam = useCallback(
    (key: ListQueryKey | string, value: string, resetPage = true) => {
      const params = new URLSearchParams(currentParams.current)

      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }

      if (resetPage && key !== 'page') params.delete('page')

      const nextQuery = params.toString()
      currentParams.current = nextQuery
      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
        scroll: false,
      })
    },
    [currentParams, pathname, router],
  )

  const setQuery = useCallback(
    (value: string) => updateParam('q', value),
    [updateParam],
  )
  const setStatus = useCallback(
    (value: string) => updateParam('status', value === 'all' ? '' : value),
    [updateParam],
  )
  const setSort = useCallback(
    (value: string) => updateParam('sort', value === 'default' ? '' : value),
    [updateParam],
  )
  const setPage = useCallback(
    (value: number) => updateParam('page', value > 1 ? String(value) : ''),
    [updateParam],
  )
  const removeParam = useCallback(
    (key: string) => updateParam(key, '', false),
    [updateParam],
  )

  return {
    query,
    status,
    sort,
    page,
    setQuery,
    setStatus,
    setSort,
    setPage,
    removeParam,
  }
}