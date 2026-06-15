'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Maximize2, Volume2, VolumeX, Users, Tv, ChevronRight } from 'lucide-react'
import { useUIStore } from '@/store'
import { useFavoriteChannel, usePlayChannel } from '@/hooks'
import { cn } from '@/lib/utils'
import type { TVChannel } from '@/types'
import toast from 'react-hot-toast'

export function ChannelModal() {
  const { modalChannel, closeChannelModal } = useUIStore()
  const playChannel = usePlayChannel()
  const open = !!modalChannel

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeChannelModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeChannelModal])

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <AnimatePresence>
      {open && modalChannel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          onClick={e => { if (e.target === e.currentTarget) closeChannelModal() }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />

          <motion.div
            initial={{ scale: 0.93, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.93, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-bg-tertiary border border-border-strong rounded-2xl overflow-hidden shadow-2xl z-10"
          >
            {/* Video Area */}
            <VideoArea channel={modalChannel} />

            {/* Info */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-1">
                <div>
                  <h2 className="font-syne text-lg font-bold text-white">{modalChannel.name}</h2>
                  <p className="text-xs text-gray-500 mt-0.5">{modalChannel.description}</p>
                </div>
                <ModalFavBtn channelId={modalChannel.id} />
              </div>

              {/* Meta row */}
              <div className="flex items-center gap-4 mt-3 mb-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Tv size={11} />
                  <span>{modalChannel.genre}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Users size={11} />
                  <span>{modalChannel.viewers} watching</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-red-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  <span>LIVE</span>
                </div>
                {modalChannel.isHD && (
                  <span className="text-[10px] font-bold bg-blue-500/15 text-blue-400 px-1.5 py-0.5 rounded">HD</span>
                )}
              </div>

              {/* Now / Next */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-bg-surface rounded-lg p-3 border border-border">
                  <div className="text-[10px] font-semibold text-red-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />On Air
                  </div>
                  <div className="text-sm font-semibold text-white truncate">{modalChannel.currentProgram}</div>
                </div>
                {modalChannel.nextProgram && (
                  <div className="bg-bg-surface rounded-lg p-3 border border-border">
                    <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <ChevronRight size={9} />Up Next
                    </div>
                    <div className="text-sm font-semibold text-gray-300 truncate">{modalChannel.nextProgram}</div>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="flex gap-2 flex-wrap mb-5">
                {modalChannel.tags.map(tag => (
                  <span key={tag} className="tag tag-blue">{tag}</span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  className="btn-primary flex-1 justify-center"
                  onClick={() => { playChannel(modalChannel); closeChannelModal(); toast(`📺 Now watching: ${modalChannel.name}`) }}
                >
                  ▶ Watch Now
                </button>
                <button className="btn-ghost" onClick={closeChannelModal}>
                  Close
                </button>
              </div>
            </div>

            {/* Close btn */}
            <button
              onClick={closeChannelModal}
              className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function VideoArea({ channel }: { channel: TVChannel }) {
  const [muted, setMuted] = useState(false)

  return (
    <div
      className="relative h-52 flex items-center justify-center overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${channel.accentColor}20, #000)` }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: `radial-gradient(ellipse at center, ${channel.accentColor}40, transparent 70%)` }}
      />

      {/* Channel logo */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-5xl"
          style={{ background: `${channel.accentColor}25`, border: `1px solid ${channel.accentColor}30` }}
        >
          {channel.emoji}
        </div>
        <div className="text-xs text-gray-500 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
          HLS stream loads on Watch Now
        </div>
      </div>

      {/* Live badge */}
      <div className="absolute top-3 left-3 bg-red-500 text-white text-[9px] font-bold tracking-wider px-2.5 py-1 rounded flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        LIVE
      </div>

      {/* Controls overlay */}
      <div className="absolute bottom-3 right-3 flex items-center gap-2">
        <button
          onClick={() => setMuted(m => !m)}
          className="w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-gray-300 hover:text-white transition-colors"
        >
          {muted ? <VolumeX size={12} /> : <Volume2 size={12} />}
        </button>
        <button className="w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-gray-300 hover:text-white transition-colors">
          <Maximize2 size={12} />
        </button>
      </div>
    </div>
  )
}

function ModalFavBtn({ channelId }: { channelId: number }) {
  const { isFav, toggle } = useFavoriteChannel(channelId)
  return (
    <button
      onClick={() => { toggle(); toast(isFav ? 'Removed from favorites' : '❤️ Saved to favorites') }}
      className={cn(
        'p-2 rounded-lg transition-all duration-150',
        isFav ? 'text-red-400 bg-red-500/10' : 'text-gray-600 hover:text-gray-400 hover:bg-bg-surface'
      )}
    >
      <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
    </button>
  )
}
