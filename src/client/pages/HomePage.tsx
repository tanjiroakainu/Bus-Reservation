import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useData } from '../../contexts/DataContext'
import { RouteCard } from '../components/RouteCard'
import { RouteMap } from '../../components/RouteMap'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

export function HomePage() {
  const { routes, getBus, getTakenSeatsForRoute } = useData()

  const routesByDate = useMemo(() => {
    const active = routes.filter((r) => {
      const bus = getBus(r.busId)
      return r.isActive && bus?.isAvailable
    })
    const byDate: Record<string, number> = {}
    active.forEach((r) => { byDate[r.date] = (byDate[r.date] ?? 0) + 1 })
    return Object.entries(byDate)
      .map(([date, count]) => ({ date, count, fill: CHART_COLORS.violet[0] }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-7)
  }, [routes, getBus])

  const upcomingRoutes = routes
    .filter((r) => {
      const bus = getBus(r.busId)
      return r.isActive && bus?.isAvailable
    })
    .slice(0, 6)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12 px-4 py-8 bg-slate-800/80 backdrop-blur rounded-2xl border border-violet-500/40 shadow-[0_0_32px_rgba(139,92,246,0.15)]">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">Welcome to Bus Reservation</h1>
        <p className="text-slate-300 mb-7 max-w-xl mx-auto leading-relaxed">
          Book bus tickets across the Philippines. Use “View seats” to see which seats haven’t been chosen (violet) or are already booked (red). No login required to browse.
        </p>
        <Link
          to="/search"
          className="inline-block bg-violet-600 text-white px-7 py-3.5 rounded-xl font-semibold shadow-[0_0_24px_rgba(139,92,246,0.4)] hover:bg-violet-500 hover:shadow-[0_0_28px_rgba(139,92,246,0.5)] transition-all duration-200"
        >
          Search Buses
        </Link>
      </div>

      {routesByDate.length > 0 && (
        <section className="mt-10">
          <ChartCard title="Upcoming trips by date (last 7 dates)">
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={routesByDate} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" {...AXIS_STYLE} tick={{ fontSize: 11 }} />
                  <YAxis {...AXIS_STYLE} allowDecimals={false} />
                  <Tooltip {...TOOLTIP_STYLE} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-xl font-bold text-slate-100 mb-1">Where we operate</h2>
        <p className="text-slate-400 text-sm mb-4">Our bus routes across the Philippines. Click markers to see city names.</p>
        <div className="bg-slate-800/60 rounded-2xl p-2 border border-violet-500/30 overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.1)]">
          <RouteMap title="" className="h-80 rounded-xl overflow-hidden" />
        </div>
      </section>

      {upcomingRoutes.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-100 mb-1">Upcoming schedules</h2>
          <p className="text-slate-400 text-sm mb-4">
            Philippine routes. Click “View seats” to see seats not chosen (violet) vs chosen/booked (red). Sign in to book.
          </p>
          <div className="space-y-4">
            {upcomingRoutes.map((route) => {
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
            })}
          </div>
          <div className="mt-6 text-center">
            <Link to="/search" className="text-violet-400 font-semibold hover:text-violet-300 hover:underline inline-flex items-center gap-1">
              View all schedules →
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}
