'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home, Radio, Tv, Heart, Clock, Search,
  Music, Newspaper, Trophy, Mic2, Music2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUIStore } from '@/store'

const NAV_MAIN = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Search', href: '/search', icon: Search },
  { label: 'Radio', href: '/radio', icon: Radio },
  { label: 'Live TV', href: '/tv', icon: Tv, isLive: true },
]

const NAV_LIBRARY = [
  { label: 'Favorites', href: '/favorites', icon: Heart },
  { label: 'Recently Played', href: '/recent', icon: Clock },
]

const NAV_CATEGORIES = [
  { label: 'Music', href: '/radio?genre=Music', icon: Music },
  { label: 'News', href: '/radio?genre=News', icon: Newspaper },
  { label: 'Sports', href: '/radio?genre=Sports', icon: Trophy },
  { label: 'Talk', href: '/radio?genre=Talk', icon: Mic2 },
  { label: 'Jazz', href: '/radio?genre=Jazz', icon: Music2 },
]

export function Sidebar() {
  const pathname = usePathname()
  const { sidebarOpen } = useUIStore()

  return (
    <motion.nav
      animate={{ width: sidebarOpen ? 220 : 64 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="flex-shrink-0 bg-bg-secondary border-r border-border flex flex-col z-50 overflow-hidden"
    >
      {/* Logo */}
      <div className="h-14 flex items-center gap-2.5 px-4 border-b border-border flex-shrink-0">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-syne font-black text-white text-base"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}
        >
          S
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-syne font-bold text-sm text-white whitespace-nowrap"
            >
              Stream<span className="text-accent-blue">Wave</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto scrollbar-none py-2">
        {/* Main */}
        <NavSection label="Discover" open={sidebarOpen} />
        {NAV_MAIN.map(item => (
          <NavItem key={item.href} {...item} active={pathname === item.href} open={sidebarOpen} />
        ))}

        {/* Library */}
        <NavSection label="Library" open={sidebarOpen} />
        {NAV_LIBRARY.map(item => (
          <NavItem key={item.href} {...item} active={pathname === item.href} open={sidebarOpen} />
        ))}

        {/* Categories */}
        <NavSection label="Genres" open={sidebarOpen} />
        {NAV_CATEGORIES.map(item => (
          <NavItem key={item.href} {...item} active={false} open={sidebarOpen} />
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-border p-3 flex-shrink-0">
        <div className={cn(
          'flex items-center gap-2.5 p-2 rounded-lg cursor-pointer transition-colors hover:bg-bg-surface',
          !sidebarOpen && 'justify-center'
        )}>
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }}
          >
            JD
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="min-w-0"
              >
                <div className="text-xs font-semibold text-white truncate">John Doe</div>
                <div className="text-[10px] text-gray-500">Pro Plan</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  )
}

function NavSection({ label, open }: { label: string; open: boolean }) {
  if (!open) return <div className="h-px bg-border mx-3 my-2" />
  return (
    <div className="px-4 py-2 pt-4 text-[10px] font-semibold tracking-widest text-gray-600 uppercase">
      {label}
    </div>
  )
}

interface NavItemProps {
  label: string
  href: string
  icon: React.ElementType
  active: boolean
  open: boolean
  isLive?: boolean
}

function NavItem({ label, href, icon: Icon, active, open, isLive }: NavItemProps) {
  return (
    <Link href={href}>
      <div className={cn(
        'flex items-center gap-2.5 px-4 py-2.5 cursor-pointer transition-all duration-150 relative text-sm',
        active
          ? 'text-accent-blue bg-gradient-to-r from-blue-500/10 to-transparent font-medium'
          : 'text-gray-400 hover:text-white hover:bg-bg-surface',
        !open && 'justify-center px-0'
      )}>
        {active && (
          <motion.div
            layoutId="nav-indicator"
            className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent-blue rounded-r"
          />
        )}
        <Icon size={16} className="flex-shrink-0" />
        <AnimatePresence>
          {open && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="whitespace-nowrap"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
        {isLive && open && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="ml-auto w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse-dot"
          />
        )}
      </div>
    </Link>
  )
}
