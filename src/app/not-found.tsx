import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="sp-wrap">
      <p className="sp-code">404</p>
      <h1 className="sp-title">Halaman tidak ditemukan</h1>
      <p className="sp-text">
        Alamat yang kamu buka tidak ada atau sudah dipindahkan.
      </p>
      <Link href="/dashboard" className="sp-btn">
        Kembali ke Dashboard
      </Link>

      <style>{`
        .sp-wrap { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 24px; text-align: center; color: #25211e; }
        .sp-code { margin: 0; font-size: 64px; font-weight: 800; color: #c9562e; line-height: 1; }
        .sp-title { margin: 0; font-size: 26px; font-weight: 700; }
        .sp-text { margin: 0; max-width: 420px; font-size: 15px; color: #8b827b; }
        .sp-btn { margin-top: 10px; padding: 11px 22px; border-radius: 12px; background: #c9562e; color: #fff; font-size: 15px; font-weight: 600; text-decoration: none; }
        .sp-btn:hover { background: #b24a27; }
      `}</style>
    </div>
  )
}