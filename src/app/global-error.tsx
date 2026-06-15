'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global error:', error)
  }, [error])

  return (
    <html lang="en">
      <body className="bg-gray-950 text-white flex items-center justify-center min-h-screen px-6">
        <div className="text-center max-w-md">
          <div className="text-7xl mb-6">⚠️</div>
          <h1 className="text-3xl font-bold mb-3">Something went wrong</h1>
          <p className="text-sm text-gray-400 mb-8 leading-relaxed">
            An unexpected error occurred. Our team has been notified.
          </p>
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  )
}
