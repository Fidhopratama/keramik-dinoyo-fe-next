/** @type {import('next').NextConfig} */

// Header keamanan dasar untuk semua halaman.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
]

// Host gambar yang boleh dioptimalkan oleh next/image:
// Cloudinary dan server API (kalau memakai https).
const apiUrl = (() => {
  try {
    return new URL(
      process.env.NEXT_PUBLIC_API_URL ||
        'https://keramik-dinoyo-be-express-production.up.railway.app/api',
    )
  } catch {
    return null
  }
})()

const remotePatterns = [{ protocol: 'https', hostname: 'res.cloudinary.com' }]

if (apiUrl && apiUrl.protocol === 'https:') {
  remotePatterns.push({ protocol: 'https', hostname: apiUrl.hostname })
}

const nextConfig = {
  poweredByHeader: false,
  images: { remotePatterns },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
