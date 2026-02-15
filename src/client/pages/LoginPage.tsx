import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useAuth } from '../../contexts/AuthContext'
import { useData } from '../../contexts/DataContext'
import { APP_NAME, REGISTER_PATH, ADMIN_PREFIX } from '../../shared/constants'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

function getRedirectPath(userRole: 'admin' | 'user', from: string): string {
  if (userRole === 'admin') return ADMIN_PREFIX
  if (from.startsWith(ADMIN_PREFIX)) return '/'
  return from || '/'
}

export function LoginPage() {
  const { user, login } = useAuth()
  const { buses, routes, bookings } = useData()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/'
  const overviewData = [
    { name: 'Buses', count: buses.length, fill: CHART_COLORS.violet[0] },
    { name: 'Routes', count: routes.length, fill: CHART_COLORS.violet[1] },
    { name: 'Bookings', count: bookings.length, fill: CHART_COLORS.violet[2] },
  ]

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) navigate(getRedirectPath(user.role, from), { replace: true })
  }, [user, from, navigate])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Please enter email and password.')
      return
    }
    const loggedInUser = login(email.trim(), password)
    if (loggedInUser) {
      navigate(getRedirectPath(loggedInUser.role, from), { replace: true })
    } else {
      setError('Invalid email or password.')
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-slate-800/90 rounded-2xl p-6 border border-violet-500/40 shadow-[0_0_32px_rgba(139,92,246,0.15)]">
        <h1 className="text-2xl font-bold text-white mb-1">Sign in</h1>
        <p className="text-slate-400 text-sm mb-6">{APP_NAME}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p className="text-red-400 text-sm bg-red-500/20 px-3 py-2 rounded-lg border border-red-500/50">{error}</p>
          )}
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-300 mb-1">Email</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-300 mb-1">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-violet-600 text-white py-2 rounded-lg font-medium hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] transition"
          >
            Sign in
          </button>
        </form>
        <p className="mt-4 text-center text-slate-400 text-sm">
          Don&apos;t have an account?{' '}
          <Link to={REGISTER_PATH} className="text-violet-400 hover:text-violet-300 hover:underline">Register</Link>
        </p>
        <ChartCard title="System at a glance" className="mt-6">
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overviewData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" {...AXIS_STYLE} tick={{ fontSize: 11 }} />
                <YAxis {...AXIS_STYLE} allowDecimals={false} />
                <Tooltip {...TOOLTIP_STYLE} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
