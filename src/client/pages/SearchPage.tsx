import { useState, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useData } from '../../contexts/DataContext'
import { RouteCard } from '../components/RouteCard'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

export function SearchPage() {
  const { routes, getBus, getTakenSeatsForRoute } = useData()
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState('')

  const results = routes.filter((r) => {
    const bus = getBus(r.busId)
    if (!r.isActive || !bus?.isAvailable) return false
    return (
      (!from || r.from.toLowerCase().includes(from.toLowerCase())) &&
      (!to || r.to.toLowerCase().includes(to.toLowerCase())) &&
      (!date || r.date === date)
    )
  })

  const resultsByRoute = useMemo(() => {
    return results.slice(0, 8).map((r) => ({
      name: `${r.from}→${r.to}`.slice(0, 12),
      fare: r.fare,
      fill: CHART_COLORS.violet[0],
    }))
  }, [results])

  return (
    <div className="w-full max-w-4xl mx-auto min-w-0">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-4">Search Buses</h1>
      <p className="text-slate-400 text-sm mb-4">
        Philippine routes only. Click “View seats” on each trip to see seats not chosen (violet) or already booked (red). No login required to browse.
      </p>
      <div className="bg-slate-800/80 rounded-2xl border border-violet-500/30 p-4 sm:p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
        <input
          type="text"
          placeholder="From (e.g. Manila)"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="bg-slate-700/50 border border-violet-500/30 rounded-xl px-3 py-3 sm:py-2 min-h-[44px] sm:min-h-0 text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
        />
        <input
          type="text"
          placeholder="To (e.g. Baguio)"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="bg-slate-700/50 border border-violet-500/30 rounded-xl px-3 py-3 sm:py-2 min-h-[44px] sm:min-h-0 text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-slate-700/50 border border-violet-500/30 rounded-xl px-3 py-3 sm:py-2 min-h-[44px] sm:min-h-0 text-slate-100 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
        />
        <button type="button" className="bg-violet-600 text-white rounded-xl px-4 py-3 sm:py-2 font-medium hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] min-h-[44px] sm:min-h-0 transition">
          Search
        </button>
      </div>
      {results.length > 0 && resultsByRoute.length > 0 && (
        <ChartCard title="Results overview (fare by route)" className="mb-6">
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resultsByRoute} margin={{ top: 8, right: 8, left: 0, bottom: 24 }}>
                <XAxis dataKey="name" {...AXIS_STYLE} tick={{ fontSize: 10 }} />
                <YAxis {...AXIS_STYLE} tickFormatter={(v) => `₱${v}`} />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`₱${v ?? 0}`, 'Fare']} />
                <Bar dataKey="fare" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      )}
      <div className="space-y-4">
        {results.length === 0 ? (
          <p className="text-slate-400">No routes found. Try different search criteria.</p>
        ) : (
          results.map((route) => {
            const bus = getBus(route.busId)
            const takenSeats = getTakenSeatsForRoute(route.id)
            return (
              <RouteCard
                key={route.id}
                route={route}
                busName={bus?.name ?? 'Bus'}
                capacity={bus?.capacity ?? 0}
                takenSeats={takenSeats}
                showBookButton
              />
            )
          })
        )}
      </div>
    </div>
  )
}
