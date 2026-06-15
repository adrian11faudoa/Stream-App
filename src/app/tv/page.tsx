'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { TV_CHANNELS, TV_GENRES, EPG_GRID } from '@/data'
import { TVCard } from '@/components/tv/TVCard'
import { PageHeader, GenreScroll, TVGrid, SectionHeader } from '@/components/ui'
import { Topbar } from '@/components/layout/Topbar'
import { getTimeSlots } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function TVPage() {
  const [activeGenre, setActiveGenre] = useState('All')

  const filtered = useMemo(() =>
    activeGenre === 'All'
      ? TV_CHANNELS
      : TV_CHANNELS.filter(c => c.genre === activeGenre || c.tags.includes(activeGenre)),
    [activeGenre]
  )

  const timeSlots = getTimeSlots()

  return (
    <div className="flex flex-col h-full">
      <Topbar />
      <div className="flex-1 overflow-y-auto scrollbar-thin p-5 pb-24">

        <PageHeader
          emoji="📺"
          title="Live TV"
          subtitle={`${TV_CHANNELS.length} live channels — HD streaming`}
        />

        {/* Live Now banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3 bg-red-500/10 border border-red-500/25 rounded-xl p-4 mb-6"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse flex-shrink-0" />
          <div>
            <div className="text-sm font-semibold text-white">
              {TV_CHANNELS[1].currentProgram} — {TV_CHANNELS[1].name}
            </div>
            <div className="text-xs text-gray-500 mt-0.5">
              {TV_CHANNELS[1].viewers} watching live right now
            </div>
          </div>
          <button
            className="ml-auto btn-primary text-xs px-4 py-2"
            onClick={() => {}}
          >
            Watch Now
          </button>
        </motion.div>

        <GenreScroll genres={TV_GENRES} active={activeGenre} onSelect={setActiveGenre} />

        <SectionHeader
          title="All Channels"
          dotColor="#ef4444"
        />
        <TVGrid className="mb-8">
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.4) }}
            >
              <TVCard channel={c} />
            </motion.div>
          ))}
        </TVGrid>

        {/* EPG */}
        <SectionHeader title="Program Guide (EPG)" icon="📅" />
        <EPGTable timeSlots={timeSlots} />

      </div>
    </div>
  )
}

function EPGTable({ timeSlots }: { timeSlots: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-bg-surface overflow-hidden mb-6">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="min-w-full text-xs">
          {/* Header */}
          <thead>
            <tr className="bg-bg-surface3 border-b border-border">
              <th className="text-left p-3 text-gray-500 font-semibold tracking-wider uppercase text-[10px] w-32">
                Channel
              </th>
              {timeSlots.map((t, i) => (
                <th key={t} className={cn(
                  'text-left p-3 text-gray-500 font-semibold tracking-wider uppercase text-[10px]',
                  i === 0 && 'text-accent-blue'
                )}>
                  {i === 0 ? '🔴 Now' : t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {EPG_GRID.map((row, ri) => (
              <tr
                key={row.channel.id}
                className="border-b border-border last:border-none hover:bg-bg-surface2 transition-colors"
              >
                {/* Channel cell */}
                <td className="p-3 border-r border-border">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-md flex items-center justify-center text-base flex-shrink-0"
                      style={{ background: `${row.channel.accentColor}22` }}
                    >
                      {row.channel.emoji}
                    </div>
                    <span className="font-semibold text-white text-[11px] truncate max-w-[70px]">
                      {row.channel.name.split(' ')[0]}
                    </span>
                  </div>
                </td>
                {/* Program slots */}
                {row.slots.map((prog, si) => (
                  <td
                    key={si}
                    className={cn(
                      'p-3 border-r border-border last:border-none cursor-pointer transition-colors',
                      si === 0
                        ? 'bg-blue-500/5 hover:bg-blue-500/10'
                        : 'hover:bg-bg-surface3'
                    )}
                  >
                    <div className={cn(
                      'font-medium truncate',
                      si === 0 ? 'text-white' : 'text-gray-400'
                    )}>
                      {prog}
                    </div>
                    {si === 0 && (
                      <div className="text-[9px] text-accent-blue mt-0.5 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-accent-blue animate-pulse" />
                        Live now
                      </div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
