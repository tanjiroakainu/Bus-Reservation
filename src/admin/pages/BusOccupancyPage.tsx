import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useData } from '../../contexts/DataContext'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

export function BusOccupancyPage() {
  const { routes, getBus, getTakenSeatsForRoute } = useData()

  const rows = routes.map((route) => {
    const bus = getBus(route.busId)
    const takenSeats = getTakenSeatsForRoute(route.id)
    const bookedCount = takenSeats.length
    const capacity = bus?.capacity ?? 0
    const isFullyBooked = capacity > 0 && bookedCount >= capacity
    const passengerCount = bookedCount

    return {
      route,
      bus,
      capacity,
      passengerCount,
      isFullyBooked,
      takenSeats,
    }
  })

  const occupancyChartData = useMemo(
    () =>
      rows.slice(0, 12).map(({ route, passengerCount, capacity }) => ({
        route: `${route.from}→${route.to}`.slice(0, 10),
        passengers: passengerCount,
        capacity,
        fill: CHART_COLORS.violet[0],
      })),
    [rows]
  )

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-100 mb-2">Bus occupancy</h1>
      <p className="text-slate-400 text-sm mb-4">Passengers per route and whether the bus is fully booked.</p>
      {occupancyChartData.length > 0 && (
        <ChartCard title="Passengers vs capacity by route (top 12)" className="mb-6">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={occupancyChartData} margin={{ top: 8, right: 8, left: 0, bottom: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="route" {...AXIS_STYLE} tick={{ fontSize: 10 }} />
                <YAxis {...AXIS_STYLE} allowDecimals={false} />
                <Tooltip {...TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="passengers" name="Passengers" fill={CHART_COLORS.violet[0]} radius={[4, 4, 0, 0]} />
                <Bar dataKey="capacity" name="Capacity" fill={CHART_COLORS.violet[2]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      )}
      <div className="bg-slate-800/80 rounded-xl border border-violet-500/30 overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.08)]">
        <table className="w-full">
          <thead className="bg-slate-700/50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold text-slate-300">Bus</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Route</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Date · Time</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Passengers</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Capacity</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ route, bus, capacity, passengerCount, isFullyBooked }) => (
              <tr key={route.id} className="border-t border-violet-500/20 hover:bg-slate-700/30">
                <td className="px-4 py-3 text-slate-100">{bus?.name ?? '-'}</td>
                <td className="px-4 py-3 text-slate-100">{route.from} → {route.to}</td>
                <td className="px-4 py-3 text-slate-400">{route.date} · {route.departureTime}</td>
                <td className="px-4 py-3 text-slate-400">{passengerCount}</td>
                <td className="px-4 py-3 text-slate-400">{capacity}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-sm font-medium ${
                      isFullyBooked ? 'bg-red-500/20 text-red-400' : 'bg-violet-500/30 text-violet-300'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${isFullyBooked ? 'bg-red-500' : 'bg-violet-500'}`} />
                    {isFullyBooked ? 'Fully booked' : 'Available'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
