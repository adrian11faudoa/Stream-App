export default function Loading() {
  return (
    <div className="p-5 pb-24 animate-pulse">
      {/* Hero skeleton */}
      <div className="rounded-2xl bg-bg-surface h-52 mb-6" />

      {/* Section title */}
      <div className="h-4 bg-bg-surface rounded w-40 mb-4" />

      {/* Cards grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-xl bg-bg-surface h-36" />
        ))}
      </div>

      {/* Second section */}
      <div className="h-4 bg-bg-surface rounded w-32 mb-4" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl bg-bg-surface h-44" />
        ))}
      </div>
    </div>
  )
}
