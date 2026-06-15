'use client'

import { motion } from 'framer-motion'
import { Heart, Play, Users, Tv } from 'lucide-react'
import { useFavoriteChannel } from '@/hooks'
import { useUIStore } from '@/store'
import { formatViewers } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { TVChannel } from '@/types'
import toast from 'react-hot-toast'

interface TVCardProps {
  channel: TVChannel
  variant?: 'default' | 'compact'
}

export function TVCard({ channel, variant = 'default' }: TVCardProps) {
  const { openChannelModal } = useUIStore()
  const { isFav, toggle } = useFavoriteChannel(channel.id)

  function handleFav(e: React.MouseEvent) {
    e.stopPropagation()
    toggle()
    toast(isFav ? 'Removed from favorites' : '❤️ Added to favorites')
  }

  if (variant === 'compact') {
    return (
      <motion.div
        whileHover={{ x: 2 }}
        onClick={() => openChannelModal(channel)}
        className="flex items-center gap-3 p-3 rounded-xl border border-border bg-bg-surface hover:border-border-strong hover:bg-bg-surface2 cursor-pointer transition-all duration-150"
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: `${channel.accentColor}22` }}
        >
          {channel.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-white truncate">{channel.name}</div>
          <div className="text-xs text-gray-500 truncate">{channel.currentProgram}</div>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-gray-600">
          <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
          {channel.viewers}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={() => openChannelModal(channel)}
      className="rounded-xl border border-border bg-bg-surface hover:border-border-strong cursor-pointer transition-all duration-200 group overflow-hidden"
    >
      {/* Thumbnail */}
      <div
        className="h-28 relative overflow-hidden flex items-center justify-center"
        style={{ background: `${channel.accentColor}15` }}
      >
        <div className="text-4xl transition-transform duration-300 group-hover:scale-110">
          {channel.emoji}
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Play size={16} fill="white" className="text-white ml-0.5" />
          </div>
        </div>

        {/* Live badge */}
        <div className="absolute top-2 left-2 bg-red-500 text-white text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-sm flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
          LIVE
        </div>

        {/* HD badge */}
        {channel.isHD && (
          <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-gray-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
            HD
          </div>
        )}

        {/* Viewers */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-md px-2 py-0.5">
          <Users size={9} className="text-gray-400" />
          <span className="text-[10px] text-gray-300">{channel.viewers}</span>
        </div>

        {/* Fav */}
        <button
          onClick={handleFav}
          className={cn(
            'absolute bottom-2 right-2 w-6 h-6 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center transition-all duration-150',
            isFav ? 'text-red-400 opacity-100' : 'text-gray-400 opacity-0 group-hover:opacity-100'
          )}
        >
          <Heart size={11} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="font-semibold text-sm text-white truncate mb-0.5">{channel.name}</div>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Tv size={10} />
          <span className="truncate">{channel.currentProgram}</span>
        </div>
        {channel.nextProgram && (
          <div className="text-[10px] text-gray-700 mt-1 truncate">
            Next: {channel.nextProgram}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function TVCardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-bg-surface animate-shimmer overflow-hidden">
      <div className="h-28 bg-bg-surface3" />
      <div className="p-3">
        <div className="h-3.5 bg-bg-surface3 rounded w-3/4 mb-2" />
        <div className="h-3 bg-bg-surface3 rounded w-1/2" />
      </div>
    </div>
  )
}
