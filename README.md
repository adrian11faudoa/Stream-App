# 🎵 StreamWave — Live Radio & TV Streaming Platform

A production-grade streaming platform built with Next.js 14, TypeScript, TailwindCSS, Framer Motion, and Zustand.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn or pnpm

### 1. Install dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Run development server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
streamwave/
├── public/                         # Static assets
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── globals.css             # Global styles + Tailwind
│   │   ├── layout.tsx              # Root layout (Sidebar, MiniPlayer, Toasts)
│   │   ├── page.tsx                # Home page
│   │   ├── radio/
│   │   │   └── page.tsx            # Radio stations page
│   │   ├── tv/
│   │   │   └── page.tsx            # Live TV + EPG page
│   │   ├── search/
│   │   │   └── page.tsx            # Search page
│   │   ├── favorites/
│   │   │   └── page.tsx            # Favorites page
│   │   └── recent/
│   │       └── page.tsx            # Recently played page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx         # Animated sidebar navigation
│   │   │   └── Topbar.tsx          # Top search bar + actions
│   │   ├── player/
│   │   │   ├── MiniPlayer.tsx      # Persistent bottom player
│   │   │   └── HLSPlayer.tsx       # HLS.js video player
│   │   ├── radio/
│   │   │   └── StationCard.tsx     # Radio station card + skeleton
│   │   ├── tv/
│   │   │   ├── TVCard.tsx          # TV channel card + skeleton
│   │   │   └── ChannelModal.tsx    # Channel detail modal
│   │   └── ui/
│   │       └── index.tsx           # Shared UI: Hero, SectionHeader,
│   │                               #   GenreScroll, TrendingItem,
│   │                               #   StationGrid, TVGrid, EmptyState
│   │
│   ├── data/
│   │   └── index.ts                # Mock stations, channels, EPG data
│   │
│   ├── hooks/
│   │   └── index.ts                # useAudioPlayer, usePlayStation,
│   │                               #   usePlayChannel, useKeyboardShortcuts,
│   │                               #   useProgressSimulator, useFavorite*,
│   │                               #   useSearch
│   │
│   ├── lib/
│   │   └── utils.ts                # cn(), formatListeners(), getTimeSlots()
│   │
│   ├── store/
│   │   └── index.ts                # Zustand stores:
│   │                               #   usePlayerStore, useFavoritesStore,
│   │                               #   useRecentStore, useUIStore
│   │
│   └── types/
│       └── index.ts                # TypeScript interfaces & types
│
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
└── package.json
```

---

## ✨ Features

### 🎵 Radio
- 16 live radio stations across 12+ genres
- Real audio streaming (BBC, NPR public streams)
- Genre filtering & sorting (Popular, A–Z, New)
- Featured stations section
- Per-station favorites

### 📺 Live TV
- 12 TV channels with genre categories
- Channel modal with program info
- Electronic Program Guide (EPG) table
- Live viewer counts
- HD badge indicators

### 🎛️ Player
- Persistent bottom mini-player
- Real HLS.js audio via `<audio>` element
- Play / Pause / Prev / Next controls
- Volume slider + mute toggle
- Animated visualizer bars
- Progress bar (scrubable)
- Keyboard shortcuts:
  - `Space` — Play/Pause
  - `Shift + →` — Next station
  - `Shift + ←` — Previous station
  - `↑ / ↓` — Volume up/down

### 🔍 Search
- Real-time search across radio + TV
- Filter results by type (All / Radio / TV)
- Genre quick-links
- Popular suggestions when idle

### ❤️ Favorites
- Persisted via Zustand + localStorage
- Separate Radio and TV sections
- Empty state with CTAs

### 🕐 Recently Played
- Auto-populated on playback
- Persisted across sessions
- Clear history button

### 🎨 UI/UX
- Dark Netflix/Spotify-inspired aesthetic
- Framer Motion page + card animations
- Glassmorphism effects
- Animated sidebar (collapsible)
- Skeleton loading states
- Toast notifications
- Mobile responsive

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS 3 |
| Animation | Framer Motion |
| State | Zustand (persist middleware) |
| Audio | HTML5 Audio API + HLS.js |
| Video | HLS.js |
| Toasts | react-hot-toast |
| Icons | Lucide React |
| Fonts | Syne + DM Sans (Google Fonts) |

---

## 🌐 Extending with Real Streams

Replace `streamUrl` values in `src/data/index.ts` with real HLS (`.m3u8`) or MP3 stream URLs:

```ts
{
  id: 1,
  name: 'My Station',
  streamUrl: 'https://example.com/stream.mp3', // or .m3u8
}
```

Public radio streams (no CORS issues) include:
- BBC Radio streams: `https://stream.live.vc.bbcmedia.co.uk/bbc_radio_one`
- NPR: `https://npr-ice.streamguys1.com/live.mp3`

For HLS TV streams, use valid `.m3u8` URLs and they'll play in `HLSPlayer.tsx`.

---

## 📡 Production Considerations

- Add API routes in `src/app/api/` for real station metadata
- Use `@tanstack/react-query` (already installed) for data fetching
- Add authentication with NextAuth.js
- Replace mock data with a real IPTV/radio API
- Add Stripe for subscription billing
- Deploy on Vercel: `vercel --prod`

---

## 📄 License

MIT — free to use and modify.
