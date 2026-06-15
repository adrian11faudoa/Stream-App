'use client'

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-bg-primary text-white px-6">
      <div className="text-center max-w-md">
        <div className="text-7xl mb-6">📻</div>
        <h1 className="font-syne text-5xl font-extrabold mb-3 text-white">404</h1>
        <p className="text-xl font-syne font-semibold mb-2">Signal Lost</p>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="btn-primary inline-flex"
        >
          ← Back to StreamWave
        </Link>
      </div>
    </div>
  )
}
