import { useState } from 'react'
import Image from 'next/image'

import { isUnoptimized } from '../../../lib/image'
import type { ProfileData } from '../../../types/profile'

type Props = {
  profile: ProfileData
  loading?: boolean
}

export default function ProfileSummary({ profile, loading = false }: Props) {
  const [imageFailed, setImageFailed] = useState(false)
  const initial = profile.name.trim().charAt(0).toUpperCase() || 'A'

  if (loading) {
    return (
      <section className="pf-summary" role="status" aria-live="polite">
        <div className="pf-avatar" aria-hidden="true" />

        <div>
          <h3>Memuat profil...</h3>
          <p>Mohon tunggu sebentar.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="pf-summary">
      <div className="pf-avatar" aria-hidden="true">
        {profile.imageUrl && !imageFailed ? (
          <Image
            src={profile.imageUrl}
            alt=""
            width={128}
            height={128}
            sizes="64px"
            unoptimized={isUnoptimized(profile.imageUrl)}
            onError={() => setImageFailed(true)}
          />
        ) : (
          initial
        )}
      </div>

      <div>
        <h3>{profile.name || 'Admin'}</h3>
        <p>{profile.email || 'Email belum diisi'}</p>
        <span className="pf-tag">Administrator</span>
      </div>
    </section>
  )
}
