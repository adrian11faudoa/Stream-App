// ─── Station & Channel Types ──────────────────────────────────────────────────

export interface Station {
  id: number
  name: string
  genre: string
  subgenre?: string
  emoji: string
  color: string
  gradientFrom: string
  gradientTo: string
  listeners: number
  bitrate: number
  country: string
  language: string
  tags: string[]
  streamUrl: string
  website?: string
  description: string
  isFeatured?: boolean
  isNew?: boolean
}

export interface TVChannel {
  id: number
  name: string
  genre: string
  emoji: string
  accentColor: string
  bgColor: string
  viewers: string
  viewerCount: number
  currentProgram: string
  nextProgram?: string
  streamUrl: string
  isHD: boolean
  country: string
  tags: string[]
  description: string
  schedule?: EPGEntry[]
}

export interface EPGEntry {
  id: string
  title: string
  startTime: string
  endTime: string
  isLive?: boolean
  description?: string
}

// ─── Player State ─────────────────────────────────────────────────────────────

export type MediaType = 'radio' | 'tv'
export type PlayerStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error'

export interface PlayerState {
  status: PlayerStatus
  currentStation: Station | null
  currentChannel: TVChannel | null
  mediaType: MediaType
  volume: number
  isMuted: boolean
  progress: number
  queue: Station[]
  queueIndex: number
}

// ─── Store Actions ─────────────────────────────────────────────────────────────

export interface PlayerActions {
  playStation: (station: Station) => void
  playChannel: (channel: TVChannel) => void
  togglePlay: () => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  nextStation: () => void
  prevStation: () => void
  setProgress: (progress: number) => void
  setStatus: (status: PlayerStatus) => void
  setQueue: (stations: Station[]) => void
}

export interface FavoritesState {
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

export interface RecentState {
  stations: Station[]
  channels: TVChannel[]
  addStation: (s: Station) => void
  addChannel: (c: TVChannel) => void
  clear: () => void
}

// ─── UI Types ─────────────────────────────────────────────────────────────────

export type Genre = string

export interface SearchResult {
  type: 'radio' | 'tv'
  item: Station | TVChannel
}

export interface NavItem {
  label: string
  href: string
  icon: string
  badge?: string
}
