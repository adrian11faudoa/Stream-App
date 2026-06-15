'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { RADIO_STATIONS, RADIO_GENRES } from '@/data'
import { StationCard } from '@/components/radio/StationCard'
import { PageHeader, GenreScroll, StationGrid, SectionHeader } from '@/components/ui'
import { Topbar } from '@/components/layout/Topbar'

export default function RadioPage() {
  const [activeGenre, setActiveGenre] = useState('All')
  const [sort, setSort] = useState<'listeners' | 'name' | 'new'>('listeners')

  const filtered = useMemo(() => {
    let list = activeGenre === 'All'
      ? [...RADIO_STATIONS]
      : RADIO_STATIONS.filter(s => s.genre === activeGenre || s.tags.includes(activeGenre))

    if (sort === 'listeners') list.sort((a, b) => b.listeners - a.listeners)
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'new') list = list.filter(s => s.isNew).concat(list.filter(s => !s.isNew))

    return list
  }, [activeGenre, sort])

  const featured = RADIO_STATIONS.filter(s => s.isFeatured)

  return (
    <div className="flex flex-col h-full">
      <Topbar />
      <div className="flex-1 overflow-y-auto scrollbar-thin p-5 pb-24">

        <PageHeader
          emoji="📻"
          title="Radio Stations"
          subtitle={`${RADIO_STATIONS.length} live stations across ${RADIO_GENRES.length - 1} genres`}
        />

        {/* Featured row */}
        <SectionHeader title="Featured Stations" icon="⭐" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
          {featured.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <StationCard station={s} queue={featured} variant="default" />
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-3">
          <SectionHeader title="All Stations" />
          <div className="flex gap-2">
            {(['listeners', 'name', 'new'] as const).map(s => (
              <button
                key={s}
                onClick={() => setSort(s)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-150 ${
                  sort === s
                    ? 'bg-accent-blue text-white border-accent-blue'
                    : 'bg-bg-surface border-border text-gray-400 hover:border-border-strong'
                }`}
              >
                {s === 'listeners' ? '👥 Popular' : s === 'name' ? '🔤 A–Z' : '✨ New'}
              </button>
            ))}
          </div>
        </div>

        <GenreScroll genres={RADIO_GENRES} active={activeGenre} onSelect={setActiveGenre} />

        <StationGrid cols={4}>
          {filtered.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
            >
              <StationCard station={s} queue={filtered} />
            </motion.div>
          ))}
        </StationGrid>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-sm">No stations in this genre yet.</p>
          </div>
        )}

      </div>
    </div>
  )
}
