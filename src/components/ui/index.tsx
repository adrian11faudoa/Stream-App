'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

// ─── SectionHeader ────────────────────────────────────────────────────────────

interface SectionHeaderProps {
  title: string
  icon?: string
  dotColor?: string
  action?: { label: string; onClick: () => void }
}

export function SectionHeader({ title, icon, dotColor, action }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-3.5">
      <div className="section-title">
        {dotColor && (
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: dotColor }} />
        )}
        {icon && <span>{icon}</span>}
        {title}
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="text-xs text-accent-blue hover:text-blue-300 transition-colors font-medium"
        >
          {action.label} →
        </button>
      )}
    </div>
  )
}

// ─── GenreScroll ─────────────────────────────────────────────────────────────

interface GenreScrollProps {
  genres: string[]
  active: string
  onSelect: (g: string) => void
}

export function GenreScroll({ genres, active, onSelect }: GenreScrollProps) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1 mb-5">
      {genres.map(g => (
        <button
          key={g}
          onClick={() => onSelect(g)}
          className={cn('genre-pill', g === active && 'active')}
        >
          {g}
        </button>
      ))}
    </div>
  )
}

// ─── PageHeader ───────────────────────────────────────────────────────────────

interface PageHeaderProps {
  emoji: string
  title: string
  subtitle: string
}

export function PageHeader({ emoji, title, subtitle }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 mb-6"
    >
      <span className="text-3xl">{emoji}</span>
      <div>
        <h1 className="font-syne text-xl font-bold text-white">{title}</h1>
        <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
      </div>
    </motion.div>
  )
}

// ─── Hero Banner ─────────────────────────────────────────────────────────────

interface HeroProps {
  tag?: string
  title: string
  subtitle: string
  actions?: React.ReactNode
  stats?: { value: string; label: string }[]
}

export function Hero({ tag, title, subtitle, actions, stats }: HeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-2xl overflow-hidden mb-6 min-h-[200px] flex flex-col justify-end p-7 border border-border"
      style={{ background: 'linear-gradient(135deg, #0f172a, #1e1b4b, #0f172a)' }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-20"
          style={{ background: 'radial-gradient(ellipse, #6366f1, transparent 60%)', transform: 'translate(30%, -30%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-80 h-80 opacity-15"
          style={{ background: 'radial-gradient(ellipse, #06b6d4, transparent 60%)', transform: 'translate(-20%, 30%)' }}
        />
      </div>

      {/* Stats top-right */}
      {stats && (
        <div className="absolute top-5 right-5 hidden md:flex gap-3">
          {stats.map(s => (
            <div key={s.label} className="glass-dark rounded-xl px-4 py-2 text-center">
              <div className="font-syne text-xl font-bold text-white">{s.value}</div>
              <div className="text-[10px] text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        {tag && (
          <div className="inline-flex items-center gap-1.5 bg-red-500/15 border border-red-500/30 text-red-400 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            {tag}
          </div>
        )}
        <h1
          className="font-syne text-2xl md:text-3xl font-extrabold text-white mb-2 leading-tight"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <p className="text-sm text-gray-400 max-w-md leading-relaxed">{subtitle}</p>
        {actions && <div className="flex gap-3 mt-4 flex-wrap">{actions}</div>}
      </div>
    </motion.div>
  )
}

// ─── Empty State ──────────────────────────────────────────────────────────────

interface EmptyStateProps {
  emoji: string
  title: string
  subtitle: string
  action?: React.ReactNode
}

export function EmptyState({ emoji, title, subtitle, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="font-syne text-base font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-500 max-w-xs leading-relaxed mb-5">{subtitle}</p>
      {action}
    </motion.div>
  )
}

// ─── Grid ────────────────────────────────────────────────────────────────────

interface StationGridProps {
  children: React.ReactNode
  cols?: 2 | 3 | 4 | 5
  className?: string
}

export function StationGrid({ children, cols = 4, className }: StationGridProps) {
  const colsClass = {
    2: 'grid-cols-2 sm:grid-cols-2',
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  }[cols]

  return (
    <div className={cn('grid gap-3', colsClass, className)}>
      {children}
    </div>
  )
}

export function TVGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3', className)}>
      {children}
    </div>
  )
}

// ─── Trending Item ────────────────────────────────────────────────────────────

interface TrendingItemProps {
  rank: number
  emoji: string
  color: string
  name: string
  genre: string
  listeners: number
  maxListeners: number
  onClick: () => void
}

export function TrendingItem({ rank, emoji, color, name, genre, listeners, maxListeners, onClick }: TrendingItemProps) {
  const pct = Math.round((listeners / maxListeners) * 100)
  return (
    <motion.div
      whileHover={{ x: 3 }}
      onClick={onClick}
      className="flex items-center gap-3 p-3 rounded-xl bg-bg-surface border border-border hover:border-border-strong hover:bg-bg-surface2 cursor-pointer transition-all duration-150"
    >
      <div className={cn(
        'font-syne text-lg font-extrabold w-7 text-center flex-shrink-0',
        rank <= 3 ? 'text-accent-blue' : 'text-gray-600'
      )}>
        {rank}
      </div>
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${color}, ${color}88)` }}
      >
        {emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-white truncate">{name}</div>
        <div className="text-xs text-gray-500">{genre}</div>
      </div>
      <div className="flex-shrink-0 w-20">
        <div className="h-1 bg-bg-surface3 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ delay: rank * 0.05, duration: 0.6 }}
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
          />
        </div>
        <div className="text-[9px] text-gray-600 mt-0.5 text-right">
          {(listeners / 1000).toFixed(1)}K
        </div>
      </div>
    </motion.div>
  )
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────

export function SkeletonCard({ height = 'h-32' }: { height?: string }) {
  return <div className={cn('rounded-xl bg-bg-surface animate-shimmer', height)} />
}

export function SkeletonText({ width = 'w-full', height = 'h-3' }: { width?: string; height?: string }) {
  return <div className={cn('rounded bg-bg-surface3 animate-shimmer', width, height)} />
}
