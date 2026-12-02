export default function Loading() {
  return (
    <div className="sp-wrap" role="status" aria-live="polite">
      <div className="sp-spinner" aria-hidden="true" />
      <p className="sp-text">Memuat halaman...</p>

      <style>{`
        .sp-wrap { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; color: #25211e; }
        .sp-spinner { width: 38px; height: 38px; border-radius: 50%; border: 4px solid #ece6df; border-top-color: #c9562e; animation: sp-spin 0.8s linear infinite; }
        .sp-text { margin: 0; font-size: 15px; color: #8b827b; }
        @keyframes sp-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}