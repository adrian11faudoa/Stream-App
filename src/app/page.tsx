'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { RADIO_STATIONS, TV_CHANNELS, RADIO_GENRES } from '@/data'
import { StationCard } from '@/components/radio/StationCard'
import { TVCard } from '@/components/tv/TVCard'
import {
  Hero, SectionHeader, GenreScroll,
  StationGrid, TVGrid, TrendingItem
} from '@/components/ui'
import { usePlayStation } from '@/hooks'
import { Topbar } from '@/components/layout/Topbar'

const HERO_STATS = [
  { value: '1.2K', label: 'Live Stations' },
  { value: '340', label: 'TV Channels' },
  { value: '89K', label: 'Listeners' },
]

export default function HomePage() {
  const router = useRouter()
  const [activeGenre, setActiveGenre] = useState('All')
  const playStation = usePlayStation()

  const sorted = [...RADIO_STATIONS].sort((a, b) => b.listeners - a.listeners)
  const trending = sorted.slice(0, 5)
  const maxListeners = trending[0]?.listeners ?? 1

  const filtered = activeGenre === 'All'
    ? RADIO_STATIONS
    : RADIO_STATIONS.filter(s => s.genre === activeGenre || s.tags.includes(activeGenre))

  return (
    <div className="flex flex-col h-full">
      <Topbar />
      <div className="flex-1 overflow-y-auto scrollbar-thin p-5 pb-24">

        {/* Hero */}
        <Hero
          tag="🔴 LIVE NOW"
          title="Stream Everything.<br/>Anywhere, Anytime."
          subtitle="Thousands of radio stations and live TV channels at your fingertips. HD quality, zero buffering."
          stats={HERO_STATS}
          actions={
            <>
              <button className="btn-primary" onClick={() => router.push('/radio')}>
                ▶ Start Listening
              </button>
              <button className="btn-ghost" onClick={() => router.push('/tv')}>
                📺 Watch Live TV
              </button>
            </>
          }
        />

        {/* Trending */}
        <SectionHeader
          title="Trending Now"
          icon="🔥"
          action={{ label: 'View all', onClick: () => router.push('/radio') }}
        />
        <div className="flex flex-col gap-2 mb-6">
          {trending.map((s, i) => (
            <TrendingItem
              key={s.id}
              rank={i + 1}
              emoji={s.emoji}
              color={s.color}
              name={s.name}
              genre={s.genre}
              listeners={s.listeners}
              maxListeners={maxListeners}
              onClick={() => playStation(s, RADIO_STATIONS)}
            />
          ))}
        </div>

        {/* Radio Stations */}
        <SectionHeader
          title="Radio Stations"
          dotColor="#3b82f6"
          action={{ label: 'View all', onClick: () => router.push('/radio') }}
        />
        <GenreScroll
          genres={RADIO_GENRES.slice(0, 10)}
          active={activeGenre}
          onSelect={setActiveGenre}
        />
        <StationGrid cols={4} className="mb-6">
          {filtered.slice(0, 8).map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <StationCard station={s} queue={filtered} />
            </motion.div>
          ))}
        </StationGrid>

        {/* Live TV */}
        <SectionHeader
          title="Live TV Channels"
          dotColor="#ef4444"
          action={{ label: 'View all', onClick: () => router.push('/tv') }}
        />
        <TVGrid className="mb-6">
          {TV_CHANNELS.slice(0, 8).map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <TVCard channel={c} />
            </motion.div>
          ))}
        </TVGrid>

      </div>
    </div>
  )
}
