import { Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { useData } from '../../contexts/DataContext'
import { ADMIN_PREFIX } from '../../shared/constants'
import { RouteMap } from '../../components/RouteMap'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

export function DashboardPage() {
  const { buses, routes, bookings } = useData()

  const overviewData = [
    { name: 'Buses', count: buses.length, fill: CHART_COLORS.violet[0] },
    { name: 'Routes', count: routes.length, fill: CHART_COLORS.violet[1] },
    { name: 'Bookings', count: bookings.length, fill: CHART_COLORS.violet[2] },
  ]
  const statusCounts = { confirmed: 0, pending: 0, cancelled: 0 }
  bookings.forEach((b) => { statusCounts[b.status] = (statusCounts[b.status as keyof typeof statusCounts] ?? 0) + 1 })
  const statusData = [
    { name: 'Confirmed', value: statusCounts.confirmed, fill: CHART_COLORS.status[0] },
    { name: 'Pending', value: statusCounts.pending, fill: CHART_COLORS.status[1] },
    { name: 'Cancelled', value: statusCounts.cancelled, fill: CHART_COLORS.status[3] },
  ].filter((d) => d.value > 0)
  const showPie = statusData.length > 0

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-100 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Overview (counts)">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overviewData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" {...AXIS_STYLE} />
                <YAxis {...AXIS_STYLE} allowDecimals={false} />
                <Tooltip {...TOOLTIP_STYLE} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        {showPie && (
          <ChartCard title="Bookings by status">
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
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-violet-500 border border-violet-500/30 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
          <p className="text-slate-400 text-sm">Buses</p>
          <p className="text-2xl font-bold text-white">{buses.length}</p>
          <Link to={`${ADMIN_PREFIX}/buses`} className="text-violet-400 text-sm hover:text-violet-300 hover:underline">View all</Link>
        </div>
        <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-violet-400 border border-violet-500/30 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
          <p className="text-slate-400 text-sm">Routes</p>
          <p className="text-2xl font-bold text-white">{routes.length}</p>
          <Link to={`${ADMIN_PREFIX}/routes`} className="text-violet-400 text-sm hover:text-violet-300 hover:underline">View all</Link>
        </div>
        <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-violet-400 border border-violet-500/30 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
          <p className="text-slate-400 text-sm">Bookings</p>
          <p className="text-2xl font-bold text-white">{bookings.length}</p>
          <Link to={`${ADMIN_PREFIX}/bookings`} className="text-violet-400 text-sm hover:text-violet-300 hover:underline">View all</Link>
        </div>
      </div>
      <div className="bg-slate-800/80 rounded-xl border border-violet-500/30 p-4 mb-8 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
        <h2 className="font-semibold text-slate-100 mb-2">Quick actions</h2>
        <div className="flex flex-wrap gap-2">
          <Link to={`${ADMIN_PREFIX}/buses`} className="bg-slate-700/80 px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-violet-500/30 hover:text-violet-300 border border-violet-500/20">Manage Buses</Link>
          <Link to={`${ADMIN_PREFIX}/routes`} className="bg-slate-700/80 px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-violet-500/30 hover:text-violet-300 border border-violet-500/20">Manage Routes</Link>
          <Link to={`${ADMIN_PREFIX}/bookings`} className="bg-slate-700/80 px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-violet-500/30 hover:text-violet-300 border border-violet-500/20">View Bookings</Link>
          <Link to={`${ADMIN_PREFIX}/occupancy`} className="bg-slate-700/80 px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-violet-500/30 hover:text-violet-300 border border-violet-500/20">Bus Occupancy</Link>
        </div>
      </div>

      <div className="bg-slate-800/80 rounded-xl border border-violet-500/30 p-4 shadow-[0_0_20px_rgba(139,92,246,0.08)]">
        <h2 className="font-semibold text-slate-100 mb-2">Route map</h2>
        <p className="text-slate-400 text-sm mb-4">Service areas across the Philippines.</p>
        <div className="rounded-lg overflow-hidden border border-violet-500/20">
          <RouteMap className="h-80" />
        </div>
      </div>
    </div>
  )
}
