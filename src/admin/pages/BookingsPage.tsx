import { useMemo } from 'react'
import type { Booking } from '../../shared/types'
import { useData } from '../../contexts/DataContext'
import { formatCurrency } from '../../shared/constants'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { ChartCard, CHART_COLORS, TOOLTIP_STYLE } from '../../components/ChartCard'

export function BookingsPage() {
  const { bookings, getRoute, updateBookingStatus, deleteBooking } = useData()
  const statusData = useMemo(() => {
    const s: Record<string, number> = { confirmed: 0, pending: 0, cancelled: 0 }
    bookings.forEach((b) => { s[b.status] = (s[b.status] ?? 0) + 1 })
    return [
      { name: 'Confirmed', value: s.confirmed, fill: CHART_COLORS.status[0] },
      { name: 'Pending', value: s.pending, fill: CHART_COLORS.status[1] },
      { name: 'Cancelled', value: s.cancelled, fill: CHART_COLORS.status[3] },
    ].filter((d) => d.value > 0)
  }, [bookings])

  const setStatus = (b: Booking, status: Booking['status']) => {
    updateBookingStatus(b.id, status)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-100 mb-4">Bookings (tickets)</h1>
      {statusData.length > 0 && (
        <ChartCard title="Bookings by status" className="mb-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name}: ${value}`}>
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={statusData[i].fill} />
                  ))}
                </Pie>
                <Tooltip {...TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      )}
      <div className="bg-slate-800/80 rounded-xl border border-violet-500/30 overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.08)]">
        <table className="w-full">
          <thead className="bg-slate-700/50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold text-slate-300">Route</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Passenger</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Seats</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Total</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Status</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Set status</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => {
              const route = getRoute(b.routeId)
              return (
                <tr key={b.id} className="border-t border-violet-500/20 hover:bg-slate-700/30">
                  <td className="px-4 py-3 text-slate-100">
                    {route ? `${route.from} → ${route.to}` : '-'}
                  </td>
                  <td className="px-4 py-3 text-slate-400">{b.passengerName}</td>
                  <td className="px-4 py-3 text-slate-400">{b.seats.join(', ')}</td>
                  <td className="px-4 py-3 text-slate-400">{formatCurrency(b.totalFare)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-sm font-medium ${
                        b.status === 'confirmed'
                          ? 'bg-violet-500/30 text-violet-300'
                          : b.status === 'cancelled'
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-violet-500/30 text-violet-400'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          b.status === 'confirmed' ? 'bg-violet-500' : b.status === 'cancelled' ? 'bg-red-500' : 'bg-violet-400'
                        }`}
                      />
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-1 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setStatus(b, 'confirmed')}
                      className="text-xs px-2 py-1 rounded bg-violet-500/30 text-violet-300 hover:bg-violet-500/40"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus(b, 'pending')}
                      className="text-xs px-2 py-1 rounded bg-violet-500/30 text-violet-400 hover:bg-violet-500/40"
                    >
                      Pending
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus(b, 'cancelled')}
                      className="text-xs px-2 py-1 rounded bg-red-500/20 text-red-400 hover:bg-red-500/30"
                    >
                      Cancel
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => { if (window.confirm('Delete this booking?')) deleteBooking(b.id) }}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
