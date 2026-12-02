import { Check, X } from 'lucide-react'

import type { Notice } from '../types/common'

// Banner pesan sukses/gagal yang seragam di semua halaman.
export default function NoticeToast({ notice }: { notice: Notice | null }) {
  if (!notice) return null

  const Icon = notice.type === 'success' ? Check : X

  return (
    <div
      className={`nt nt-${notice.type}`}
      role={notice.type === 'error' ? 'alert' : 'status'}
    >
      <Icon size={16} aria-hidden="true" />
      <span>{notice.text}</span>

      <style>{`
        .nt { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; padding: 12px 16px; border-radius: 10px; font-size: 14px; }
        .nt-success { background: #e8f5ec; color: #237a45; }
        .nt-error { background: #fdecec; color: #b42318; }
      `}</style>
    </div>
  )
}
