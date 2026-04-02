"use client"

export function HolographicGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full opacity-20" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00ffff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ff00ff" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <g stroke="url(#gridGradient)" strokeWidth="1">
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={`${(i / 19) * 100}%`} x2="100%" y2={`${(i / 19) * 100}%`} />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`v-${i}`} x1={`${(i / 19) * 100}%`} y1="0" x2={`${(i / 19) * 100}%`} y2="100%" />
          ))}
        </g>
      </svg>
    </div>
  )
}
