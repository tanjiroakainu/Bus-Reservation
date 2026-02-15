import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useAuth } from '../../contexts/AuthContext'
import { useData } from '../../contexts/DataContext'
import { formatCurrency } from '../../shared/constants'
import { ChartCard, CHART_COLORS, TOOLTIP_STYLE } from '../../components/ChartCard'

export function MyTicketsPage() {
  const { user } = useAuth()
  const { bookings, getRoute, updateBookingStatus } = useData()

  const myBookings = user ? bookings.filter((b) => b.userId === user.id) : []
  const myStatusData = useMemo(() => {
    const s: Record<string, number> = { confirmed: 0, pending: 0, cancelled: 0 }
    myBookings.forEach((b) => { s[b.status] = (s[b.status] ?? 0) + 1 })
    return [
      { name: 'Confirmed', value: s.confirmed, fill: CHART_COLORS.status[0] },
      { name: 'Pending', value: s.pending, fill: CHART_COLORS.status[1] },
      { name: 'Cancelled', value: s.cancelled, fill: CHART_COLORS.status[3] },
    ].filter((d) => d.value > 0)
  }, [myBookings])

  const handleCancel = (bookingId: string) => {
    if (window.confirm('Cancel this booking? The seats will become available again.')) {
      updateBookingStatus(bookingId, 'cancelled')
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-4">My Tickets</h1>
      {myBookings.length > 0 && myStatusData.length > 0 && (
        <ChartCard title="My bookings by status" className="mb-6">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={myStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, value }) => `${name}: ${value}`}>
                  {myStatusData.map((_, i) => (
                    <Cell key={i} fill={myStatusData[i].fill} />
                  ))}
                </Pie>
                <Tooltip {...TOOLTIP_STYLE} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      )}
      {myBookings.length === 0 ? (
        <p className="text-slate-400">
          You have no bookings yet. <Link to="/search" className="text-violet-400 hover:text-violet-300 hover:underline">Search buses</Link> to book.
        </p>
      ) : (
        <div className="space-y-4">
          {myBookings.map((b) => {
            const route = getRoute(b.routeId)
            const canCancel = b.status !== 'cancelled'
            return (
              <div
                key={b.id}
                className={`bg-slate-800/80 rounded-2xl p-4 sm:p-5 border-l-4 border-violet-500/50 shadow-[0_0_20px_rgba(139,92,246,0.08)] transition ${
                  b.status === 'cancelled' ? 'border-slate-500 opacity-75' : 'border-violet-500'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-100">
                      {route ? `${route.from} → ${route.to}` : 'Route'}
                    </p>
                    <p className="text-slate-400 text-sm">{b.passengerName} · {b.passengerEmail}</p>
                    <p className="text-slate-500 text-sm">Seats: {b.seats.join(', ')} · {formatCurrency(b.totalFare)}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex px-2 py-1 rounded text-sm font-medium shrink-0 ${
                        b.status === 'confirmed'
                          ? 'bg-violet-500/30 text-violet-300'
                          : b.status === 'cancelled'
                            ? 'bg-slate-600 text-slate-400'
                            : 'bg-violet-500/30 text-violet-300'
                      }`}
                    >
                      {b.status}
                    </span>
                    {canCancel && (
                      <button
                        type="button"
                        onClick={() => handleCancel(b.id)}
                        className="px-3 py-1.5 rounded-lg text-sm font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/40 transition min-h-[44px] sm:min-h-0"
                      >
                        Cancel booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
