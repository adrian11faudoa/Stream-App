'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Trash2 } from 'lucide-react'
import { useRecentStore } from '@/store'
import { StationCard } from '@/components/radio/StationCard'
import { TVCard } from '@/components/tv/TVCard'
import { PageHeader, SectionHeader, StationGrid, TVGrid, EmptyState } from '@/components/ui'
import { Topbar } from '@/components/layout/Topbar'
import toast from 'react-hot-toast'

export default function RecentPage() {
  const router = useRouter()
  const { stations, channels, clear } = useRecentStore()
  const isEmpty = stations.length === 0 && channels.length === 0

  return (
    <div className="flex flex-col h-full">
      <Topbar />
      <div className="flex-1 overflow-y-auto scrollbar-thin p-5 pb-24">

        <div className="flex items-start justify-between mb-6">
          <PageHeader
            emoji="🕐"
            title="Recently Played"
            subtitle={isEmpty ? 'Your listening history will appear here' : `${stations.length + channels.length} items in history`}
          />
          {!isEmpty && (
            <button
              onClick={() => { clear(); toast('History cleared') }}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-400 transition-colors mt-1"
            >
              <Trash2 size={13} />
              Clear
            </button>
          )}
        </div>

        {isEmpty ? (
          <EmptyState
            emoji="📭"
            title="Nothing played yet"
            subtitle="Start listening to radio or watching TV — your history will show up here."
            action={
              <div className="flex gap-3">
                <button className="btn-primary" onClick={() => router.push('/radio')}>
                  📻 Start Listening
                </button>
                <button className="btn-ghost" onClick={() => router.push('/tv')}>
                  📺 Watch TV
                </button>
              </div>
            }
          />
        ) : (
          <>
            {stations.length > 0 && (
              <div className="mb-6">
                <SectionHeader title="Radio Stations" dotColor="#3b82f6" />
                <StationGrid cols={4}>
                  {stations.map((s, i) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <StationCard station={s} queue={stations} />
                    </motion.div>
                  ))}
                </StationGrid>
              </div>
            )}

            {channels.length > 0 && (
              <div className="mb-6">
                <SectionHeader title="TV Channels" dotColor="#ef4444" />
                <TVGrid>
                  {channels.map((c, i) => (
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
          </>
        )}
      </div>
    </div>
  )
}
