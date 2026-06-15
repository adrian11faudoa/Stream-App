'use client'

import { motion } from 'framer-motion'
import { Play, Pause, Heart } from 'lucide-react'
import { usePlayerStore } from '@/store'
import { useFavoriteStation, usePlayStation } from '@/hooks'
import { formatListeners } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Station } from '@/types'
import toast from 'react-hot-toast'

interface StationCardProps {
  station: Station
  queue?: Station[]
  variant?: 'default' | 'compact' | 'featured'
}

export function StationCard({ station, queue, variant = 'default' }: StationCardProps) {
  const { currentStation, status } = usePlayerStore()
  const playStation = usePlayStation()
  const { isFav, toggle } = useFavoriteStation(station.id)
  const isPlaying = currentStation?.id === station.id && status === 'playing'
  const isCurrent = currentStation?.id === station.id

  function handlePlay(e: React.MouseEvent) {
    e.stopPropagation()
    playStation(station, queue)
  }

  function handleFav(e: React.MouseEvent) {
    e.stopPropagation()
    toggle()
    toast(isFav ? 'Removed from favorites' : '❤️ Added to favorites')
  }

  if (variant === 'compact') {
    return (
      <motion.div
        whileHover={{ x: 2 }}
        onClick={() => playStation(station, queue)}
        className={cn(
          'flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-150',
          isCurrent
            ? 'border-accent-blue/40 bg-blue-500/5'
            : 'border-border bg-bg-surface hover:border-border-strong hover:bg-bg-surface2'
        )}
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${station.gradientFrom}, ${station.gradientTo})` }}
        >
          {station.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-white truncate">{station.name}</div>
          <div className="text-xs text-gray-500">{station.genre} · {formatListeners(station.listeners)}</div>
        </div>
        {isPlaying && <Visualizer />}
        <button
          onClick={handleFav}
          className={cn('p-1 rounded transition-colors', isFav ? 'text-red-400' : 'text-gray-600 hover:text-gray-400')}
        >
          <Heart size={13} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={() => playStation(station, queue)}
      className={cn(
        'relative p-4 rounded-xl border cursor-pointer transition-all duration-200 group overflow-hidden',
        isCurrent
          ? 'border-accent-blue/50 bg-blue-500/5'
          : 'border-border bg-bg-surface hover:border-border-strong hover:bg-bg-surface2'
      )}
    >
      {/* Glow bg for current */}
      {isCurrent && (
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: `radial-gradient(ellipse at 0% 0%, ${station.gradientFrom}, transparent 60%)` }}
        />
      )}

      {/* Badge row */}
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${station.gradientFrom}, ${station.gradientTo})` }}
        >
          {station.emoji}
        </div>
        <div className="flex items-center gap-1.5">
          {station.isNew && (
            <span className="tag tag-green text-[9px]">NEW</span>
          )}
          <button
            onClick={handleFav}
            className={cn(
              'p-1 rounded-md transition-all duration-150',
              isFav ? 'text-red-400' : 'text-gray-700 opacity-0 group-hover:opacity-100 hover:text-gray-400'
            )}
          >
            <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="mb-1 font-semibold text-sm text-white truncate">{station.name}</div>
      <div className="text-xs text-gray-500 mb-2">{station.genre}</div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-gray-600 flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
          {formatListeners(station.listeners)} listening
        </span>
        <button
          onClick={handlePlay}
          className={cn(
            'w-7 h-7 rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all duration-150',
            isPlaying
              ? 'bg-green-500 opacity-100'
              : 'bg-gradient-to-br from-blue-500 to-indigo-600'
          )}
        >
          {isPlaying ? <Pause size={11} fill="white" className="text-white" /> : <Play size={11} fill="white" className="text-white ml-0.5" />}
        </button>
      </div>

      {/* Playing indicator */}
      {isPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500" />
      )}
    </motion.div>
  )
}

// Stable heights and durations — avoids SSR/client hydration mismatch
const VIBE_HEIGHTS = [8, 14, 6, 16, 10, 18, 12]
const VIBE_DURATIONS = ['0.6s', '0.8s', '0.7s', '0.9s', '0.6s', '0.8s', '0.7s']

export function Visualizer({ bars = 5 }: { bars?: number }) {
  return (
    <div className="flex items-center gap-0.5 h-4">
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className="w-0.5 bg-accent-blue rounded-full origin-bottom"
          style={{
            height: `${VIBE_HEIGHTS[i % VIBE_HEIGHTS.length]}px`,
            animation: `vibe ${VIBE_DURATIONS[i % VIBE_DURATIONS.length]} ease-in-out infinite alternate`,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  )
}

export function StationCardSkeleton() {
  return (
    <div className="p-4 rounded-xl border border-border bg-bg-surface animate-shimmer">
      <div className="w-12 h-12 rounded-xl bg-bg-surface3 mb-3" />
      <div className="h-3.5 bg-bg-surface3 rounded w-3/4 mb-2" />
      <div className="h-3 bg-bg-surface3 rounded w-1/2 mb-3" />
      <div className="h-2.5 bg-bg-surface3 rounded w-2/3" />
    </div>
  )
}
