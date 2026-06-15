import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Station, TVChannel, PlayerStatus, MediaType } from '@/types'

// ─── Player Store ─────────────────────────────────────────────────────────────

interface PlayerStore {
  status: PlayerStatus
  currentStation: Station | null
  currentChannel: TVChannel | null
  mediaType: MediaType
  volume: number
  isMuted: boolean
  progress: number
  queue: Station[]
  queueIndex: number

  playStation: (station: Station, queue?: Station[]) => void
  playChannel: (channel: TVChannel) => void
  togglePlay: () => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  nextStation: () => void
  prevStation: () => void
  setProgress: (progress: number) => void
  setStatus: (status: PlayerStatus) => void
  stop: () => void
}

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set, get) => ({
      status: 'idle',
      currentStation: null,
      currentChannel: null,
      mediaType: 'radio',
      volume: 70,
      isMuted: false,
      progress: 0,
      queue: [],
      queueIndex: 0,

      playStation: (station, queue) => {
        const q = queue ?? get().queue
        const idx = q.findIndex(s => s.id === station.id)
        set({
          currentStation: station,
          currentChannel: null,
          mediaType: 'radio',
          status: 'loading',
          queue: q.length ? q : [station],
          queueIndex: idx >= 0 ? idx : 0,
          progress: 0,
        })
      },

      playChannel: (channel) => {
        set({
          currentChannel: channel,
          currentStation: null,
          mediaType: 'tv',
          status: 'loading',
          progress: 0,
        })
      },

      togglePlay: () => {
        const { status } = get()
        if (status === 'playing') set({ status: 'paused' })
        else if (status === 'paused' || status === 'idle') set({ status: 'playing' })
      },

      setVolume: (volume) => set({ volume, isMuted: volume === 0 }),
      toggleMute: () => set(s => ({ isMuted: !s.isMuted })),

      nextStation: () => {
        const { queue, queueIndex } = get()
        if (!queue.length) return
        const next = (queueIndex + 1) % queue.length
        set({ currentStation: queue[next], queueIndex: next, status: 'loading', progress: 0 })
      },

      prevStation: () => {
        const { queue, queueIndex } = get()
        if (!queue.length) return
        const prev = (queueIndex - 1 + queue.length) % queue.length
        set({ currentStation: queue[prev], queueIndex: prev, status: 'loading', progress: 0 })
      },

      setProgress: (progress) => set({ progress }),
      setStatus: (status) => set({ status }),
      stop: () => set({ status: 'idle', progress: 0 }),
    }),
    {
      name: 'streamwave-player',
      partialize: (s) => ({ volume: s.volume, isMuted: s.isMuted }),
    }
  )
)

// ─── Favorites Store ─────────────────────────────────────────────────────────

interface FavoritesStore {
  radioIds: number[]
  tvIds: number[]
  addRadio: (id: number) => void
  removeRadio: (id: number) => void
  addTV: (id: number) => void
  removeTV: (id: number) => void
  toggleRadio: (id: number) => void
  toggleTV: (id: number) => void
  isRadioFav: (id: number) => boolean
  isTVFav: (id: number) => boolean
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      radioIds: [],
      tvIds: [],

      addRadio: (id) => set(s => ({ radioIds: [...new Set([...s.radioIds, id])] })),
      removeRadio: (id) => set(s => ({ radioIds: s.radioIds.filter(i => i !== id) })),
      addTV: (id) => set(s => ({ tvIds: [...new Set([...s.tvIds, id])] })),
      removeTV: (id) => set(s => ({ tvIds: s.tvIds.filter(i => i !== id) })),

      toggleRadio: (id) => {
        const { radioIds } = get()
        if (radioIds.includes(id)) set(s => ({ radioIds: s.radioIds.filter(i => i !== id) }))
        else set(s => ({ radioIds: [...s.radioIds, id] }))
      },

      toggleTV: (id) => {
        const { tvIds } = get()
        if (tvIds.includes(id)) set(s => ({ tvIds: s.tvIds.filter(i => i !== id) }))
        else set(s => ({ tvIds: [...s.tvIds, id] }))
      },

      isRadioFav: (id) => get().radioIds.includes(id),
      isTVFav: (id) => get().tvIds.includes(id),
    }),
    { name: 'streamwave-favorites' }
  )
)

// ─── Recent Store ─────────────────────────────────────────────────────────────

interface RecentStore {
  stations: Station[]
  channels: TVChannel[]
  addStation: (s: Station) => void
  addChannel: (c: TVChannel) => void
  clear: () => void
}

export const useRecentStore = create<RecentStore>()(
  persist(
    (set) => ({
      stations: [],
      channels: [],

      addStation: (station) =>
        set(s => ({
          stations: [station, ...s.stations.filter(x => x.id !== station.id)].slice(0, 20)
        })),

      addChannel: (channel) =>
        set(s => ({
          channels: [channel, ...s.channels.filter(x => x.id !== channel.id)].slice(0, 20)
        })),

      clear: () => set({ stations: [], channels: [] }),
    }),
    { name: 'streamwave-recent' }
  )
)

// ─── UI Store ─────────────────────────────────────────────────────────────────

interface UIStore {
  sidebarOpen: boolean
  modalChannel: TVChannel | null
  searchQuery: string
  toggleSidebar: () => void
  openChannelModal: (ch: TVChannel) => void
  closeChannelModal: () => void
  setSearchQuery: (q: string) => void
}

export const useUIStore = create<UIStore>()((set) => ({
  sidebarOpen: true,
  modalChannel: null,
  searchQuery: '',

  toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),
  openChannelModal: (ch) => set({ modalChannel: ch }),
  closeChannelModal: () => set({ modalChannel: null }),
  setSearchQuery: (q) => set({ searchQuery: q }),
}))
