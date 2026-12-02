import { API_ORIGIN } from './config'

// Host yang dioptimalkan next/image. Harus sama dengan next.config.mjs.
const OPTIMIZED_HOSTS = ['res.cloudinary.com']

function apiHostname(): string {
  try {
    return new URL(API_ORIGIN).hostname
  } catch {
    return ''
  }
}

// true = lewati optimizer Next.js (blob/data, http, localhost, atau host tak dikenal)
// supaya gambar lama di database tetap tampil dan tidak error.
export function isUnoptimized(src: string): boolean {
  if (!src) return true
  if (src.startsWith('/') && !src.startsWith('//')) return false

  try {
    const url = new URL(src)
    if (url.protocol !== 'https:') return true

    return ![...OPTIMIZED_HOSTS, apiHostname()].includes(url.hostname)
  } catch {
    return true
  }
}
