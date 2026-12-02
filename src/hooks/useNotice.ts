'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import type { Notice } from '../types/common'

// Pesan sukses/gagal yang hilang sendiri. Dipakai menggantikan alert().
export default function useNotice(duration = 4000) {
  const [notice, setNotice] = useState<Notice | null>(null)
  const timer = useRef<number | null>(null)

  const show = useCallback(
    (type: Notice['type'], text: string) => {
      if (timer.current) window.clearTimeout(timer.current)

      setNotice({ type, text })
      timer.current = window.setTimeout(() => setNotice(null), duration)
    },
    [duration],
  )

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  return { notice, show }
}
