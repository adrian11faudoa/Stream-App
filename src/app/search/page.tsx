'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search } from 'lucide-react'
import { RADIO_STATIONS, TV_CHANNELS, RADIO_GENRES, TV_GENRES } from '@/data'
import { StationCard } from '@/components/radio/StationCard'
import { TVCard } from '@/components/tv/TVCard'
import { SectionHeader, StationGrid, TVGrid } from '@/components/ui'
import { Topbar } from '@/components/layout/Topbar'
import { cn } from '@/lib/utils'
import type { Station, TVChannel } from '@/types'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<'all' | 'radio' | 'tv'>('all')
  const results = useMemo(() => {
    const q = query.toLowerCase().trim()
    if (!q) return { stations: [] as Station[], channels: [] as TVChannel[] }

    const stations = RADIO_STATIONS.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.genre.toLowerCase().includes(q) ||
      s.tags.some(t => t.toLowerCase().includes(q)) ||
      s.country.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q)
    )

    const channels = TV_CHANNELS.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.genre.toLowerCase().includes(q) ||
      c.tags.some(t => t.toLowerCase().includes(q)) ||
      c.description.toLowerCase().includes(q)
    )

    return { stations, channels }
  }, [query])

  const hasResults = results.stations.length > 0 || results.channels.length > 0
  const total = results.stations.length + results.channels.length

  const allGenres = [...new Set([...RADIO_GENRES.slice(1, 8), ...TV_GENRES.slice(1, 5)])]

  return (
    <div className="flex flex-col h-full">
      <Topbar />
      <div className="flex-1 overflow-y-auto scrollbar-thin p-5 pb-24">

        {/* Search input */}
        <div className="mb-6">
          <h1 className="font-syne text-xl font-bold text-white mb-4">Search</h1>
          <div className="relative max-w-xl">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
            />
            <input
              autoFocus
              type="text"
              placeholder="Search stations, channels, genres, countries…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className={cn(
                'w-full bg-bg-surface border border-border rounded-xl',
                'pl-11 pr-4 py-3 text-sm text-white placeholder-gray-600',
                'focus:outline-none focus:border-accent-blue focus:bg-bg-surface2',
                'transition-colors duration-150'
              )}
            />
          </div>
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {query ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Result count + tabs */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-400">
                  {hasResults
                    ? <><span className="text-white font-semibold">{total}</span> results for "<span className="text-accent-blue">{query}</span>"</>
                    : <span className="text-gray-500">No results found for "{query}"</span>
                  }
                </p>
                {hasResults && (
                  <div className="flex gap-1">
                    {(['all', 'radio', 'tv'] as const).map(t => (
                      <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={cn(
                          'px-3 py-1 rounded-full text-xs font-medium transition-all duration-150',
                          tab === t
                            ? 'bg-accent-blue text-white'
                            : 'bg-bg-surface text-gray-400 border border-border hover:border-border-strong'
                        )}
                      >
                        {t === 'all' ? `All (${total})` : t === 'radio' ? `Radio (${results.stations.length})` : `TV (${results.channels.length})`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Radio results */}
              {(tab === 'all' || tab === 'radio') && results.stations.length > 0 && (
                <div className="mb-6">
                  <SectionHeader title="Radio Stations" icon="📻" />
                  <StationGrid cols={4}>
                    {results.stations.map((s, i) => (
                      <motion.div
                        key={s.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <StationCard station={s} queue={results.stations} />
                      </motion.div>
                    ))}
                  </StationGrid>
                </div>
              )}

              {/* TV results */}
              {(tab === 'all' || tab === 'tv') && results.channels.length > 0 && (
                <div className="mb-6">
                  <SectionHeader title="TV Channels" icon="📺" />
                  <TVGrid>
                    {results.channels.map((c, i) => (
                      <motion.div
                        key={c.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <TVCard channel={c} />
                      </motion.div>
                    ))}
                  </TVGrid>
                </div>
              )}

              {!hasResults && (
                <div className="text-center py-16">
                  <div className="text-5xl mb-4">🔍</div>
                  <p className="text-gray-400 text-sm">Try a different keyword or genre name</p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="suggestions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Genre quick links */}
              <SectionHeader title="Browse by Genre" icon="💡" />
              <div className="flex flex-wrap gap-2 mb-6">
                {allGenres.map(g => (
                  <button
                    key={g}
                    onClick={() => setQuery(g)}
                    className="genre-pill"
                  >
                    {g}
                  </button>
                ))}
              </div>

              {/* Popular stations */}
              <SectionHeader title="Popular Stations" icon="⭐" />
              <StationGrid cols={4} className="mb-6">
                {RADIO_STATIONS.slice(0, 8).map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <StationCard station={s} queue={RADIO_STATIONS} />
                  </motion.div>
                ))}
              </StationGrid>

              {/* Featured channels */}
              <SectionHeader title="Featured Channels" icon="📺" />
              <TVGrid>
                {TV_CHANNELS.slice(0, 4).map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <TVCard channel={c} />
                  </motion.div>
                ))}
              </TVGrid>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
