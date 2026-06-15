'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { RADIO_STATIONS, TV_CHANNELS } from '@/data'
import { useFavoritesStore } from '@/store'
import { StationCard } from '@/components/radio/StationCard'
import { TVCard } from '@/components/tv/TVCard'
import { PageHeader, SectionHeader, StationGrid, TVGrid, EmptyState } from '@/components/ui'
import { Topbar } from '@/components/layout/Topbar'

export default function FavoritesPage() {
  const router = useRouter()
  const { radioIds, tvIds } = useFavoritesStore()

  const favStations = RADIO_STATIONS.filter(s => radioIds.includes(s.id))
  const favChannels = TV_CHANNELS.filter(c => tvIds.includes(c.id))
  const isEmpty = favStations.length === 0 && favChannels.length === 0

  return (
    <div className="flex flex-col h-full">
      <Topbar />
      <div className="flex-1 overflow-y-auto scrollbar-thin p-5 pb-24">

        <PageHeader
          emoji="❤️"
          title="Favorites"
          subtitle={isEmpty
            ? 'Save your favorite stations and channels'
            : `${favStations.length} radio · ${favChannels.length} TV`
          }
        />

        {isEmpty ? (
          <EmptyState
            emoji="💔"
            title="No favorites yet"
            subtitle="Tap the heart icon on any station or channel to save it here for quick access."
            action={
              <div className="flex gap-3">
                <button className="btn-primary" onClick={() => router.push('/radio')}>
                  📻 Browse Radio
                </button>
                <button className="btn-ghost" onClick={() => router.push('/tv')}>
                  📺 Browse TV
                </button>
              </div>
            }
          />
        ) : (
          <>
            {favStations.length > 0 && (
              <div className="mb-6">
                <SectionHeader title="Radio Stations" dotColor="#3b82f6" />
                <StationGrid cols={4}>
                  {favStations.map((s, i) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <StationCard station={s} queue={favStations} />
                    </motion.div>
                  ))}
                </StationGrid>
              </div>
            )}

            {favChannels.length > 0 && (
              <div className="mb-6">
                <SectionHeader title="TV Channels" dotColor="#ef4444" />
                <TVGrid>
                  {favChannels.map((c, i) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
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
