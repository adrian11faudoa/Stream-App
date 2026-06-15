// src/lib/cloudfront-loader.ts
// Used when NEXT_PUBLIC_IMAGE_LOADER=cloudfront

interface CloudFrontLoaderProps {
  src: string
  width: number
  quality?: number
}

export default function cloudFrontLoader({ src, width, quality }: CloudFrontLoaderProps): string {
  const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL
  if (!cdnUrl) return src

  // If already absolute URL, serve from CDN origin
  if (src.startsWith('http')) return src

  return `${cdnUrl}${src}?w=${width}&q=${quality ?? 75}`
}
