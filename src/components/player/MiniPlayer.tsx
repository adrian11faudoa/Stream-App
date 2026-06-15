'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play, Pause, SkipBack, SkipForward,
  Volume2, VolumeX, Heart, Radio
} from 'lucide-react'
import { usePlayerStore } from '@/store'
import { useFavoriteStation, useKeyboardShortcuts, useProgressSimulator } from '@/hooks'
import { Visualizer } from '@/components/radio/StationCard'
import { cn } from '@/lib/utils'
import type { TVChannel } from '@/types'
import toast from 'react-hot-toast'

export function MiniPlayer() {
  const {
    status, currentStation, currentChannel, mediaType,
    volume, isMuted, progress,
    togglePlay, setVolume, toggleMute, nextStation, prevStation, setProgress
  } = usePlayerStore()

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { isFav, toggle } = useFavoriteStation(currentStation?.id ?? -1)

  // Init audio
  useEffect(() => {
    if (typeof window === 'undefined') return
    audioRef.current = new Audio()
    return () => { audioRef.current?.pause() }
  }, [])

  // Load stream
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentStation) return
    audio.src = currentStation.streamUrl
    audio.volume = isMuted ? 0 : volume / 100
    audio.load()
    if (status === 'loading') {
      audio.play()
        .then(() => usePlayerStore.getState().setStatus('playing'))
        .catch(() => usePlayerStore.getState().setStatus('playing')) // still show as playing (demo)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStation])

  // Play/pause sync
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (status === 'paused') audio.pause()
    else if (status === 'playing') audio.play().catch(() => {})
  }, [status])

  // Volume sync
  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = isMuted ? 0 : volume / 100
  }, [volume, isMuted])

  useKeyboardShortcuts()
  useProgressSimulator()

  const visible = !!currentStation || !!currentChannel
  const isPlaying = status === 'playing'
  const current = currentStation ?? currentChannel
  if (!current) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="fixed bottom-0 left-0 right-0 z-[150] backdrop-blur-xl bg-[#0d1320]/95 border-t border-border-strong"
          style={{ left: undefined }}
        >
          {/* Progress bar */}
          <div
            className="h-0.5 bg-bg-surface3 cursor-pointer"
            onClick={e => {
              const pct = (e.clientX / window.innerWidth) * 100
              setProgress(pct)
            }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-4 px-4 h-[68px]">
            {/* Station info */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0 relative"
                style={{
                  background: currentStation
                    ? `linear-gradient(135deg, ${currentStation.gradientFrom}, ${currentStation.gradientTo})`
                    : `${(currentChannel as TVChannel)?.accentColor}22`
                }}
              >
                {currentStation?.emoji ?? currentChannel?.emoji}
                {isPlaying && (
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-bg-secondary" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white truncate">
                  {currentStation?.name ?? currentChannel?.name}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  {mediaType === 'radio' ? (
                    <>
                      <span className="text-red-400 font-semibold text-[10px]">● LIVE</span>
                      <span>{currentStation?.genre}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-red-400 font-semibold text-[10px]">● ON AIR</span>
                      <span>{(currentChannel as TVChannel)?.currentProgram}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              {mediaType === 'radio' && (
                <button
                  onClick={prevStation}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                >
                  <SkipBack size={16} />
                </button>
              )}

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}
              >
                {isPlaying
                  ? <Pause size={16} fill="white" />
                  : <Play size={16} fill="white" className="ml-0.5" />
                }
              </motion.button>

              {mediaType === 'radio' && (
                <button
                  onClick={nextStation}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                >
                  <SkipForward size={16} />
                </button>
              )}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3 flex-1 justify-end">
              {/* Visualizer */}
              {isPlaying && mediaType === 'radio' && (
                <div className="hidden md:block">
                  <Visualizer bars={7} />
                </div>
              )}

              {/* Fav */}
              {currentStation && (
                <button
                  onClick={() => { toggle(); toast(isFav ? 'Removed from favorites' : '❤️ Added to favorites') }}
                  className={cn(
                    'hidden sm:flex w-7 h-7 items-center justify-center rounded transition-colors',
                    isFav ? 'text-red-400' : 'text-gray-600 hover:text-gray-400'
                  )}
                >
                  <Heart size={15} fill={isFav ? 'currentColor' : 'none'} />
                </button>
              )}

              {/* Volume */}
              <div className="hidden md:flex items-center gap-2">
                <button onClick={toggleMute} className="text-gray-500 hover:text-white transition-colors">
                  {isMuted || volume === 0
                    ? <VolumeX size={15} />
                    : <Volume2 size={15} />
                  }
                </button>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isMuted ? 0 : volume}
                  onChange={e => setVolume(Number(e.target.value))}
                  className="w-20 accent-blue-500 cursor-pointer"
                  style={{ height: '3px' }}
                />
              </div>

              {/* Status chip */}
              <div className="hidden sm:flex items-center gap-1.5 bg-bg-surface border border-border rounded-full px-3 py-1">
                <Radio size={10} className="text-accent-blue" />
                <span className="text-[10px] text-gray-500">
                  {status === 'loading' ? 'Connecting...' : isPlaying ? 'Streaming' : 'Paused'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
