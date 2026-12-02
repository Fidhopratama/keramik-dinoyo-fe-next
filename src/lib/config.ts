// Konfigurasi terpusat. Nilai diambil dari file .env.* (lihat .env.example).
// Hanya variabel berawalan NEXT_PUBLIC_ yang boleh dipakai di browser,
// jadi jangan simpan secret di sini.

const FALLBACK_API_URL =
  process.env.NODE_ENV === 'development'
    ? 'http://127.0.0.1:5050/api'
    : 'https://keramik-dinoyo-be-express-production.up.railway.app/api'

// Alamat API lengkap, contoh: https://domain.com/api
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || FALLBACK_API_URL
).replace(/\/+$/, '')

// Alamat server tanpa /api, dipakai untuk membentuk URL gambar upload.
export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '')