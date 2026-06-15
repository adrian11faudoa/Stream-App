import { useEffect, useCallback, useRef } from 'react'
import { usePlayerStore, useFavoritesStore, useRecentStore } from '@/store'
import type { Station, TVChannel } from '@/types'

// ─── usePlayStation ───────────────────────────────────────────────────────────

export function usePlayStation() {
  const { playStation } = usePlayerStore()
  const { addStation } = useRecentStore()

  return useCallback((station: Station, queue?: Station[]) => {
    playStation(station, queue)
    addStation(station)
  }, [playStation, addStation])
}

// ─── usePlayChannel ───────────────────────────────────────────────────────────

export function usePlayChannel() {
  const { playChannel } = usePlayerStore()
  const { addChannel } = useRecentStore()

  return useCallback((channel: TVChannel) => {
    playChannel(channel)
    addChannel(channel)
  }, [playChannel, addChannel])
}

// ─── useKeyboardShortcuts ─────────────────────────────────────────────────────

export function useKeyboardShortcuts() {
  const { togglePlay, nextStation, prevStation, setVolume, volume } = usePlayerStore()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      switch (e.code) {
        case 'Space':
          e.preventDefault()
          togglePlay()
          break
        case 'ArrowRight':
          if (e.shiftKey) nextStation()
          break
        case 'ArrowLeft':
          if (e.shiftKey) prevStation()
          break
        case 'ArrowUp':
          e.preventDefault()
          setVolume(Math.min(100, volume + 5))
          break
        case 'ArrowDown':
          e.preventDefault()
          setVolume(Math.max(0, volume - 5))
          break
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [togglePlay, nextStation, prevStation, setVolume, volume])
}

// ─── useProgressSimulator ─────────────────────────────────────────────────────

export function useProgressSimulator() {
  const { status, setProgress, progress } = usePlayerStore()
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (status === 'playing') {
      intervalRef.current = setInterval(() => {
        setProgress((progress + 0.02) % 100)
      }, 300)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [status, progress, setProgress])
}

// ─── useFavoriteStation ───────────────────────────────────────────────────────

export function useFavoriteStation(stationId: number) {
  const { isRadioFav, toggleRadio } = useFavoritesStore()
  return {
    isFav: isRadioFav(stationId),
    toggle: () => toggleRadio(stationId),
  }
}

export function useFavoriteChannel(channelId: number) {
  const { isTVFav, toggleTV } = useFavoritesStore()
  return {
    isFav: isTVFav(channelId),
    toggle: () => toggleTV(channelId),
  }
}

