import { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useAuth } from '../../contexts/AuthContext'
import { useData } from '../../contexts/DataContext'
import { formatCurrency } from '../../shared/constants'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

export function BookingPage() {
  const { routeId } = useParams<{ routeId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { routes, getBus, getTakenSeatsForRoute, addBooking } = useData()

  const route = routeId ? routes.find((r) => r.id === routeId) : null
  const bus = route ? getBus(route.busId) : null
  const takenSeats = route ? getTakenSeatsForRoute(route.id) : []
  const seatChartData = useMemo(() => {
    if (!bus) return []
    const filled = takenSeats.length
    const available = bus.capacity - filled
    return [
      { name: 'Booked', seats: filled, fill: CHART_COLORS.status[3] },
      { name: 'Available', seats: available, fill: CHART_COLORS.violet[0] },
    ]
  }, [bus, takenSeats.length])

  const [name, setName] = useState(user?.name ?? '')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState(user?.email ?? '')
  const [seats, setSeats] = useState<number[]>([])

  if (!route || !bus) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-400">Route not found.</p>
        <button onClick={() => navigate('/search')} className="mt-4 text-violet-400 hover:text-violet-300 hover:underline">
          Back to Search
        </button>
      </div>
    )
  }

  const toggleSeat = (n: number) => {
    if (takenSeats.includes(n)) return
    setSeats((prev) => (prev.includes(n) ? prev.filter((s) => s !== n) : [...prev, n]))
  }

  const total = seats.length * route.fare

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (seats.length === 0) return
    addBooking({
      routeId: route.id,
      userId: user?.id,
      passengerName: name,
      passengerPhone: phone,
      passengerEmail: email,
      seats,
      totalFare: total,
      status: 'confirmed',
    })
    navigate('/my-tickets')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-100 mb-4">Book: {route.from} → {route.to}</h1>
      <p className="text-slate-400 mb-4">{route.departureTime} · {bus.name}</p>

      {seatChartData.length > 0 && (
        <ChartCard title="Seats for this trip" className="mb-6">
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seatChartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" {...AXIS_STYLE} tick={{ fontSize: 11 }} />
                <YAxis {...AXIS_STYLE} allowDecimals={false} />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [v ?? 0, 'Seats']} />
                <Bar dataKey="seats" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-slate-800/80 rounded-xl border border-violet-500/30 p-4 space-y-3 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
          <h2 className="font-semibold text-slate-100">Passenger details</h2>
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
          />
          <input
            type="tel"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
          />
        </div>

        <div className="bg-slate-800/80 rounded-xl border border-violet-500/30 p-4 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
          <h2 className="font-semibold text-slate-100 mb-3">Select seats (capacity: {bus.capacity})</h2>
          <p className="text-slate-400 text-sm mb-2">Violet = your selection, grey = already booked</p>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: bus.capacity }, (_, i) => i + 1).map((n) => {
              const taken = takenSeats.includes(n)
              const selected = seats.includes(n)
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => toggleSeat(n)}
                  disabled={taken}
                  className={`w-10 h-10 min-w-[44px] min-h-[44px] rounded-lg border-2 font-medium touch-manipulation ${
                    taken
                      ? 'bg-slate-600 border-slate-500 cursor-not-allowed text-slate-400'
                      : selected
                        ? 'bg-violet-600 border-violet-500 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]'
                        : 'border-violet-500/50 bg-slate-700/50 text-slate-200 hover:border-violet-500 hover:bg-slate-700'
                  }`}
                >
                  {n}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center justify-between bg-slate-800/80 rounded-xl border border-violet-500/30 p-4 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
          <span className="font-semibold text-slate-100">Total: {formatCurrency(total)}</span>
          <button
            type="submit"
            disabled={seats.length === 0}
            className="bg-violet-600 text-white px-6 py-3 rounded-xl font-medium disabled:opacity-50 hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] min-h-[44px] transition"
          >
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
  )
}
