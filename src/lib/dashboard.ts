import { API_ORIGIN } from './common'

export const localShopImages: Record<string, string> = {
  'Keramik Brawijaya': '/images/keramik-brawijaya.jpg',
  'Keramik Dinoyo Makmur': '/images/keramik-dinoyo-makmur.jpg',
  'Dinoyo Ceramic House': '/images/dinoyo-ceramic-house.jpg',
}

export function getShopImageUrl(image?: string | null) {
  const value = String(image || '').trim()

  if (!value) return ''
  if (/^(https?:|blob:)/.test(value)) return value
  if (value.startsWith('/images/')) return value
  if (value.startsWith('/uploads/')) return `${API_ORIGIN}${value}`
  if (value.startsWith('uploads/')) return `${API_ORIGIN}/${value}`
  if (value.startsWith('/shops/')) return `${API_ORIGIN}/uploads${value}`
  if (value.startsWith('shops/')) return `${API_ORIGIN}/uploads/${value}`

  return `${API_ORIGIN}/uploads/shops/${value}`
}

// Badge persen hanya tampil kalau BE mengirim angkanya.
export function trendLabel(value: unknown) {
  if (typeof value !== 'number' || Number.isNaN(value)) return null
  return `${value > 0 ? '+' : ''}${value}%`
}

export function monthLabel(value: string) {
  const d = new Date(`${value}-01T00:00:00`)
  if (Number.isNaN(d.getTime())) return String(value)
  return d.toLocaleDateString('id-ID', { month: 'short' })
}

