import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/layout/Sidebar'
import { MiniPlayer } from '@/components/player/MiniPlayer'
import { ChannelModal } from '@/components/tv/ChannelModal'
import { Toaster } from 'react-hot-toast'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'StreamWave — Live Radio & TV',
  description: 'Stream thousands of live radio stations and TV channels in HD quality.',
  keywords: ['radio', 'live tv', 'streaming', 'music', 'news'],
  openGraph: {
    title: 'StreamWave',
    description: 'Live Radio & TV Streaming Platform',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="bg-bg-primary text-white font-sans antialiased">
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <main className="flex-1 overflow-y-auto scrollbar-thin">
              {children}
            </main>
          </div>
        </div>
        <MiniPlayer />
        <ChannelModal />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e2a3d',
              color: '#f0f4ff',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '10px',
              fontSize: '13px',
            },
            duration: 2500,
          }}
        />
      </body>
    </html>
  )
}
