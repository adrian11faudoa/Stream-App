import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function formatListeners(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toString()
}

export function formatViewers(n: number): string {
  return formatListeners(n)
}

export function getCurrentTime(): string {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

export function getCurrentDate(): string {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

export function getTimeSlots(): string[] {
  const now = new Date()
  const slots: string[] = ['Now']
  for (let i = 1; i <= 4; i++) {
    const d = new Date(now.getTime() + i * 60 * 60 * 1000)
    slots.push(d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }))
  }
  return slots
}

export function truncate(str: string, n: number): string {
  return str.length > n ? str.slice(0, n - 1) + '…' : str
}

export function shimmerClass(): string {
  return 'animate-shimmer bg-gradient-to-r from-bg-surface via-bg-surface2 to-bg-surface bg-[length:2000px_100%]'
}
