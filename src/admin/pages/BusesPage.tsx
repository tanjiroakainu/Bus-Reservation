import { useState, useMemo } from 'react'
import type { Bus } from '../../shared/types'
import { useData } from '../../contexts/DataContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

export function BusesPage() {
  const { buses, addBus, updateBus, deleteBus } = useData()
  const availabilityData = useMemo(() => {
    const available = buses.filter((b) => b.isAvailable).length
    const notAvailable = buses.length - available
    return [
      { name: 'Available', count: available, fill: CHART_COLORS.violet[0] },
      { name: 'Not available', count: notAvailable, fill: CHART_COLORS.status[3] },
    ].filter((d) => d.count > 0)
  }, [buses])
  const [editing, setEditing] = useState<Bus | null>(null)
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ name: '', plateNumber: '', capacity: 40, amenities: '', isAvailable: true })

  const openAdd = () => {
    setAdding(true)
    setEditing(null)
    setForm({ name: '', plateNumber: '', capacity: 40, amenities: '', isAvailable: true })
  }

  const openEdit = (bus: Bus) => {
    setEditing(bus)
    setAdding(false)
    setForm({
      name: bus.name,
      plateNumber: bus.plateNumber,
      capacity: bus.capacity,
      amenities: bus.amenities.join(', '),
      isAvailable: bus.isAvailable,
    })
  }

  const closeModal = () => {
    setAdding(false)
    setEditing(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const amenities = form.amenities.split(',').map((a) => a.trim()).filter(Boolean)
    if (editing) {
      updateBus(editing.id, {
        name: form.name,
        plateNumber: form.plateNumber,
        capacity: form.capacity,
        amenities,
        isAvailable: form.isAvailable,
      })
    } else if (adding) {
      addBus({
        name: form.name,
        plateNumber: form.plateNumber,
        capacity: form.capacity,
        amenities,
        isAvailable: form.isAvailable,
      })
    }
    closeModal()
  }

  const handleDelete = (bus: Bus) => {
    if (window.confirm(`Delete bus "${bus.name}"?`)) deleteBus(bus.id)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-slate-100">Buses</h1>
        <button
          type="button"
          onClick={openAdd}
          className="bg-violet-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)]"
        >
          Add bus
        </button>
      </div>
      {availabilityData.length > 0 && (
        <ChartCard title="Buses by availability" className="mb-6">
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={availabilityData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" {...AXIS_STYLE} />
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
              <th className="px-4 py-3 font-semibold text-slate-300">Name</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Plate</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Capacity</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Amenities</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Status</th>
              <th className="px-4 py-3 font-semibold text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {buses.map((bus) => (
              <tr key={bus.id} className="border-t border-violet-500/20 hover:bg-slate-700/30">
                <td className="px-4 py-3 text-slate-100">{bus.name}</td>
                <td className="px-4 py-3 text-slate-400">{bus.plateNumber}</td>
                <td className="px-4 py-3 text-slate-400">{bus.capacity}</td>
                <td className="px-4 py-3 text-slate-400">{bus.amenities.join(', ')}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-sm font-medium ${
                      bus.isAvailable ? 'bg-violet-500/30 text-violet-300' : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${bus.isAvailable ? 'bg-violet-500' : 'bg-red-500'}`} />
                    {bus.isAvailable ? 'Available' : 'Not available'}
                  </span>
                </td>
                <td className="px-4 py-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(bus)}
                    className="text-violet-400 hover:text-violet-300 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(bus)}
                    className="text-red-400 hover:text-red-300 text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(adding || editing) && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-10 p-4">
          <div className="bg-slate-800 rounded-xl border border-violet-500/40 shadow-[0_0_32px_rgba(139,92,246,0.2)] max-w-md w-full p-6">
            <h2 className="text-lg font-bold text-slate-100 mb-4">{editing ? 'Edit bus' : 'Add bus'}</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Plate number</label>
                <input
                  type="text"
                  value={form.plateNumber}
                  onChange={(e) => setForm((f) => ({ ...f, plateNumber: e.target.value }))}
                  className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Capacity</label>
                <input
                  type="number"
                  min={1}
                  value={form.capacity}
                  onChange={(e) => setForm((f) => ({ ...f, capacity: Number(e.target.value) || 1 }))}
                  className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Amenities (comma-separated)</label>
                <input
                  type="text"
                  value={form.amenities}
                  onChange={(e) => setForm((f) => ({ ...f, amenities: e.target.value }))}
                  className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500"
                  placeholder="AC, WiFi, USB"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="bus-available"
                  checked={form.isAvailable}
                  onChange={(e) => setForm((f) => ({ ...f, isAvailable: e.target.checked }))}
                  className="rounded border-violet-500/50"
                />
                <label htmlFor="bus-available" className="text-sm text-slate-400">Available (violet)</label>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="bg-violet-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                  {editing ? 'Save' : 'Add'}
                </button>
                <button type="button" onClick={closeModal} className="bg-slate-700 text-slate-300 px-4 py-2 rounded-lg font-medium hover:bg-slate-600 border border-violet-500/20">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
