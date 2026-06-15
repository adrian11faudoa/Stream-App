'use client'

import { useRouter } from 'next/navigation'
import { Search, Bell, Settings, Menu } from 'lucide-react'
import { useUIStore } from '@/store'
import { cn } from '@/lib/utils'
import { useState } from 'react'

export function Topbar() {
  const router = useRouter()
  const { toggleSidebar } = useUIStore()
  const [query, setQuery] = useState('')

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSearch(e as unknown as React.FormEvent)
  }

  return (
    <div className="h-14 bg-bg-secondary border-b border-border flex items-center gap-3 px-4 flex-shrink-0">
      <button
        onClick={toggleSidebar}
        className="btn-icon hidden md:flex"
        aria-label="Toggle sidebar"
      >
        <Menu size={16} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search stations, channels, genres..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => router.push('/search')}
          className={cn(
            'w-full bg-bg-surface border border-border rounded-full',
            'pl-9 pr-4 py-2 text-sm text-white placeholder-gray-600',
            'focus:outline-none focus:border-accent-blue focus:bg-bg-surface2',
            'transition-colors duration-150'
          )}
        />
      </div>

      {/* Right actions */}
      <div className="ml-auto flex items-center gap-2">
        <button className="btn-icon relative" aria-label="Notifications">
          <Bell size={15} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-500" />
        </button>
        <button className="btn-icon" aria-label="Settings">
          <Settings size={15} />
        </button>
      </div>
    </div>
  )
}
