'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize2, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface HLSPlayerProps {
  src: string
  autoPlay?: boolean
  className?: string
  poster?: string
}

export function HLSPlayer({ src, autoPlay = false, className, poster }: HLSPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(80)
  const [loading, setLoading] = useState(true)
  const [showControls, setShowControls] = useState(true)
  const controlsTimer = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !src) return

    async function initHLS() {
      const Hls = (await import('hls.js')).default
      if (Hls.isSupported()) {
        const hls = new Hls({ enableWorker: true, lowLatencyMode: true })
        hls.loadSource(src)
        hls.attachMedia(video!)
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setLoading(false)
          if (autoPlay) video!.play().catch(() => {})
        })
        hls.on(Hls.Events.ERROR, (_evt, data) => {
          if (data.fatal) setLoading(false)
        })
        return () => hls.destroy()
      } else if (video!.canPlayType('application/vnd.apple.mpegurl')) {
        video!.src = src
        video!.addEventListener('loadedmetadata', () => {
          setLoading(false)
          if (autoPlay) video!.play().catch(() => {})
        })
      }
    }

    initHLS()
  }, [src, autoPlay])

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play(); setPlaying(true) }
    else { v.pause(); setPlaying(false) }
  }

  function toggleMute() {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  function handleVolumeChange(val: number) {
    const v = videoRef.current
    if (!v) return
    v.volume = val / 100
    setVolume(val)
    setMuted(val === 0)
  }

  function toggleFullscreen() {
    const v = videoRef.current
    if (!v) return
    if (document.fullscreenElement) document.exitFullscreen()
    else v.requestFullscreen()
  }

  function resetControlsTimer() {
    setShowControls(true)
    if (controlsTimer.current) clearTimeout(controlsTimer.current)
    controlsTimer.current = setTimeout(() => setShowControls(false), 3000)
  }

  return (
    <div
      className={cn('relative bg-black rounded-xl overflow-hidden group', className)}
      onMouseMove={resetControlsTimer}
      onMouseLeave={() => setShowControls(false)}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        playsInline
        poster={poster}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onWaiting={() => setLoading(true)}
        onCanPlay={() => setLoading(false)}
      />

      {/* Loading spinner */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <Loader2 className="text-white animate-spin" size={32} />
        </div>
      )}

      {/* Click to play/pause */}
      <div className="absolute inset-0 cursor-pointer" onClick={togglePlay} />

      {/* Controls */}
      <div className={cn(
        'absolute bottom-0 left-0 right-0 p-4 transition-opacity duration-300',
        'bg-gradient-to-t from-black/80 to-transparent',
        showControls ? 'opacity-100' : 'opacity-0'
      )}>
        <div className="flex items-center gap-3">
          <button onClick={togglePlay} className="text-white hover:text-gray-200 transition-colors">
            {playing ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" className="ml-0.5" />}
          </button>

          <div className="flex items-center gap-2">
            <button onClick={toggleMute} className="text-white hover:text-gray-200 transition-colors">
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <input
              type="range" min={0} max={100} value={muted ? 0 : volume}
              onChange={e => handleVolumeChange(Number(e.target.value))}
              className="w-20 accent-blue-500 cursor-pointer"
              style={{ height: '3px' }}
            />
          </div>

          <div className="flex-1" />

          <div className="text-[10px] text-white/80 bg-red-500 px-2 py-0.5 rounded font-bold tracking-wider flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
            LIVE
          </div>

          <button onClick={toggleFullscreen} className="text-white hover:text-gray-200 transition-colors">
            <Maximize2 size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
