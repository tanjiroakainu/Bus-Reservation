/**
 * Full-viewport rain effect. Violet/slate themed, non-interactive overlay.
 * Uses CSS animations for falling raindrops aligned with the dark lightning theme.
 */
const DROP_COUNT = 72

function RainDrop({ i }: { i: number }) {
  const left = (i * 1.38) % 100 // spread across viewport
  const duration = 1.0 + (i % 6) * 0.2
  const delay = (i * 0.06) % 1.8
  const opacity = 0.28 + (i % 6) * 0.06 // more visible range
  const height = 22 + (i % 6) * 10

  return (
    <div
      className="rain-drop absolute top-0 bg-gradient-to-b from-white via-violet-200/90 to-transparent"
      style={{
        left: `${left}%`,
        width: '2px',
        height: `${height}px`,
        animation: `rain-fall ${duration}s linear infinite`,
        animationDelay: `${delay}s`,
        opacity,
        boxShadow: '0 0 6px rgba(196, 181, 253, 0.4)',
      }}
      aria-hidden
    />
  )
}

export function RainEffect() {
  return (
    <div
      className="rain-container fixed inset-0 z-[100] pointer-events-none overflow-hidden"
      aria-hidden
    >
      {Array.from({ length: DROP_COUNT }, (_, i) => (
        <RainDrop key={i} i={i} />
      ))}
    </div>
  )
}
