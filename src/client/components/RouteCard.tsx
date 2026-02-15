import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Route } from '../../shared/types'
import { formatCurrency } from '../../shared/constants'

interface RouteCardProps {
  route: Route
  busName: string
  capacity: number
  takenSeats: number[]
  showBookButton?: boolean
}

export function RouteCard({ route, busName, capacity, takenSeats, showBookButton = true }: RouteCardProps) {
  const [showSeats, setShowSeats] = useState(false)
  const bookedCount = takenSeats.length
  const availableCount = capacity - bookedCount
  const isFullyBooked = availableCount <= 0

  return (
    <div className="bg-slate-800/80 rounded-2xl p-5 border border-violet-500/30 hover:shadow-[0_0_24px_rgba(139,92,246,0.15)] transition-shadow">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-100">
            {route.from} → {route.to}
          </p>
          <div className="mt-1 text-slate-400 text-sm">
            <span className="font-medium text-slate-300">Schedule:</span>{' '}
            {route.date} · {route.departureTime} – {route.arrivalTime}
          </div>
          <p className="text-slate-500 text-sm mt-0.5">{busName}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-slate-400">Passengers / seats:</span>
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-sm font-medium ${
                isFullyBooked ? 'bg-red-500/20 text-red-400' : 'bg-violet-500/30 text-violet-300'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isFullyBooked ? 'bg-red-500' : 'bg-violet-500'}`} />
              {bookedCount} booked, {availableCount} available ({capacity} total)
            </span>
          </div>

          {/* View seats: toggle and legend */}
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setShowSeats((s) => !s)}
              className="text-sm font-medium text-violet-400 hover:text-violet-300 hover:underline py-2 min-h-[44px] flex items-center sm:min-h-0 sm:py-0"
            >
              {showSeats ? 'Hide seats' : 'View seats'}
            </button>
            {showSeats && (
              <div className="mt-2 p-3 bg-slate-700/50 rounded-lg border border-violet-500/20">
                <p className="text-xs text-slate-400 mb-2">
                  <span className="inline-flex items-center gap-1 mr-3">
                    <span className="inline-block w-3 h-3 rounded bg-violet-500" /> Not chosen (available)
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block w-3 h-3 rounded bg-red-500" /> Chosen (booked)
                  </span>
                </p>
                <div className="flex flex-wrap gap-1.5" aria-label="Seat map">
                  {Array.from({ length: capacity }, (_, i) => i + 1).map((seatNum) => {
                    const booked = takenSeats.includes(seatNum)
                    return (
                      <span
                        key={seatNum}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded text-xs font-medium ${
                          booked
                            ? 'bg-red-500 text-white'
                            : 'bg-violet-500 text-white'
                        }`}
                        title={booked ? `Seat ${seatNum} booked` : `Seat ${seatNum} available`}
                      >
                        {seatNum}
                      </span>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="text-lg font-bold text-violet-400">{formatCurrency(route.fare)}</span>
          {showBookButton && (
            <Link
              to={`/booking/${route.id}`}
              className={`inline-flex items-center justify-center px-5 py-3 sm:py-2 rounded-xl text-sm font-medium min-h-[44px] sm:min-h-0 transition ${
                isFullyBooked
                  ? 'bg-slate-600 text-slate-500 cursor-not-allowed pointer-events-none'
                  : 'bg-violet-600 text-white hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)]'
              }`}
            >
              {isFullyBooked ? 'Fully booked' : 'Book'}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
