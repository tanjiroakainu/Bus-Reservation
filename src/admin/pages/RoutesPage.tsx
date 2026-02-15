import { useState, useMemo } from 'react'
import type { Route as RouteType } from '../../shared/types'
import { useData } from '../../contexts/DataContext'
import { formatCurrency } from '../../shared/constants'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

export function RoutesPage() {
  const { routes, buses, addRoute, updateRoute, deleteRoute, getBus } = useData()
  const routesByDate = useMemo(() => {
    const byDate: Record<string, number> = {}
    routes.forEach((r) => { byDate[r.date] = (byDate[r.date] ?? 0) + 1 })
    return Object.entries(byDate)
      .map(([date, count]) => ({ date, count, fill: CHART_COLORS.violet[0] }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-10)
  }, [routes])
  const [editing, setEditing] = useState<RouteType | null>(null)
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({
    from: '',
    to: '',
    departureTime: '08:00',
    arrivalTime: '12:00',
    busId: '',
    fare: 0,
    date: '',
    isActive: true,
  })

  const openAdd = () => {
    setAdding(true)
    setEditing(null)
    setForm({
      from: '',
      to: '',
      departureTime: '08:00',
      arrivalTime: '12:00',
      busId: buses[0]?.id ?? '',
      fare: 0,
      date: new Date().toISOString().slice(0, 10),
      isActive: true,
    })
  }

  const openEdit = (route: RouteType) => {
    setEditing(route)
    setAdding(false)
    setForm({
      from: route.from,
      to: route.to,
      departureTime: route.departureTime,
      arrivalTime: route.arrivalTime,
      busId: route.busId,
      fare: route.fare,
      date: route.date,
      isActive: route.isActive,
    })
  }

  const closeModal = () => {
    setAdding(false)
    setEditing(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const payload = {
      from: form.from,
      to: form.to,
      departureTime: form.departureTime,
      arrivalTime: form.arrivalTime,
      busId: form.busId,
      fare: form.fare,
      date: form.date,
      isActive: form.isActive,
    }
    if (editing) {
      updateRoute(editing.id, payload)
    } else if (adding) {
      addRoute(payload)
    }
    closeModal()
  }

  const handleDelete = (route: RouteType) => {
    const busName = getBus(route.busId)?.name ?? 'Bus'
    if (window.confirm(`Delete route ${route.from} → ${route.to} (${busName})?`)) deleteRoute(route.id)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-slate-100">Routes</h1>
        <button
          type="button"
          onClick={openAdd}
          className="bg-violet-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)]"
        >
          Add route
        </button>
      </div>
      {routesByDate.length > 0 && (
        <ChartCard title="Routes by date (last 10 dates)" className="mb-6">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={routesByDate} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" {...AXIS_STYLE} tick={{ fontSize: 10 }} />
                <YAxis {...AXIS_STYLE} allowDecimals={false} />
                <Tooltip {...TOOLTIP_STYLE} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      )}
      <div className="bg-slate-800/80 rounded-xl border border-violet-500/30 overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.08)]">
        <table className="w-full">
          <thead className="bg-slate-700/50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold text-slate-300">From → To</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Time</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Bus</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Date</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Fare</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Status</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => (
              <tr key={route.id} className="border-t border-violet-500/20 hover:bg-slate-700/30">
                <td className="px-4 py-3 text-slate-100">{route.from} → {route.to}</td>
                <td className="px-4 py-3 text-slate-400">{route.departureTime} - {route.arrivalTime}</td>
                <td className="px-4 py-3 text-slate-400">{getBus(route.busId)?.name ?? '-'}</td>
                <td className="px-4 py-3 text-slate-400">{route.date}</td>
                <td className="px-4 py-3 text-slate-400">{formatCurrency(route.fare)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-sm font-medium ${
                      route.isActive ? 'bg-violet-500/30 text-violet-300' : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${route.isActive ? 'bg-violet-500' : 'bg-red-500'}`} />
                    {route.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3 flex gap-2">
                  <button type="button" onClick={() => openEdit(route)} className="text-violet-400 hover:text-violet-300 text-sm">Edit</button>
                  <button type="button" onClick={() => handleDelete(route)} className="text-red-400 hover:text-red-300 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(adding || editing) && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-10 p-4">
          <div className="bg-slate-800 rounded-xl border border-violet-500/40 shadow-[0_0_32px_rgba(139,92,246,0.2)] max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold text-slate-100 mb-4">{editing ? 'Edit route' : 'Add route'}</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">From</label>
                  <input type="text" value={form.from} onChange={(e) => setForm((f) => ({ ...f, from: e.target.value }))} className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">To</label>
                  <input type="text" value={form.to} onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))} className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Departure</label>
                  <input type="time" value={form.departureTime} onChange={(e) => setForm((f) => ({ ...f, departureTime: e.target.value }))} className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Arrival</label>
                  <input type="time" value={form.arrivalTime} onChange={(e) => setForm((f) => ({ ...f, arrivalTime: e.target.value }))} className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Bus</label>
                <select value={form.busId} onChange={(e) => setForm((f) => ({ ...f, busId: e.target.value }))} className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500" required>
                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Date</label>
                  <input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Fare (₱)</label>
                  <input type="number" min={0} value={form.fare} onChange={(e) => setForm((f) => ({ ...f, fare: Number(e.target.value) || 0 }))} className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="route-active" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} className="rounded border-violet-500/50" />
                <label htmlFor="route-active" className="text-sm text-slate-400">Active (violet)</label>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="bg-violet-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)]">Save</button>
                <button type="button" onClick={closeModal} className="bg-slate-700 text-slate-300 px-4 py-2 rounded-lg font-medium hover:bg-slate-600 border border-violet-500/20">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
