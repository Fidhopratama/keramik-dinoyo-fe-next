'use client'

import { useEffect } from 'react'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="sp-wrap" role="alert">
      <h1 className="sp-title">Terjadi kesalahan</h1>
      <p className="sp-text">
        Halaman tidak dapat ditampilkan saat ini. Silakan coba lagi.
      </p>
      <button type="button" className="sp-btn" onClick={() => reset()}>
        Coba lagi
      </button>

      <style>{`
        .sp-wrap { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 24px; text-align: center; color: #25211e; }
        .sp-title { margin: 0; font-size: 26px; font-weight: 700; }
        .sp-text { margin: 0; max-width: 420px; font-size: 15px; color: #8b827b; }
        .sp-btn { margin-top: 8px; padding: 11px 22px; border: 0; border-radius: 12px; background: #c9562e; color: #fff; font-size: 15px; font-weight: 600; cursor: pointer; }
        .sp-btn:hover { background: #b24a27; }
      `}</style>
    </div>
  )
}