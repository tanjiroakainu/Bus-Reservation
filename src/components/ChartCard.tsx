import type { ReactNode } from 'react'

/** Shared wrapper for charts – dark card, violet border, consistent with app theme */
export function ChartCard({
  title,
  children,
  className = '',
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`bg-slate-800/90 rounded-xl border border-violet-500/40 p-4 shadow-[0_0_24px_rgba(139,92,246,0.12)] ${className}`}
    >
      <h2 className="font-semibold text-white mb-3 text-base sm:text-lg">{title}</h2>
      {children}
    </div>
  )
}

/** Recharts-friendly colors for dark theme */
export const CHART_COLORS = {
  violet: ['#a78bfa', '#8b5cf6', '#7c3aed', '#6d28d9', '#5b21b6'],
  status: ['#a78bfa', '#c4b5fd', '#94a3b8', '#f87171'],
}
export const AXIS_STYLE = { tick: { fill: '#94a3b8' }, axisLine: { stroke: '#475569' } }
export const TOOLTIP_STYLE = {
  contentStyle: { backgroundColor: '#1e293b', border: '1px solid rgba(139, 92, 246, 0.5)', borderRadius: '8px' },
  labelStyle: { color: '#f1f5f9', fontSize: '13px' },
  itemStyle: { color: '#c4b5fd' },
}
