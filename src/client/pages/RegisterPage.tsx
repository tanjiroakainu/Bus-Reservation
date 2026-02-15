import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useAuth } from '../../contexts/AuthContext'
import { useData } from '../../contexts/DataContext'
import { APP_NAME, LOGIN_PATH } from '../../shared/constants'
import { ChartCard, CHART_COLORS, AXIS_STYLE, TOOLTIP_STYLE } from '../../components/ChartCard'

export function RegisterPage() {
  const { user, register } = useAuth()
  const { buses, routes, bookings } = useData()
  const navigate = useNavigate()
  const overviewData = [
    { name: 'Buses', count: buses.length, fill: CHART_COLORS.violet[0] },
    { name: 'Routes', count: routes.length, fill: CHART_COLORS.violet[1] },
    { name: 'Bookings', count: bookings.length, fill: CHART_COLORS.violet[2] },
  ]
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) navigate('/', { replace: true })
  }, [user, navigate])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!name.trim() || !email.trim() || !password || !confirm) {
      setError('Please fill in all fields.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (register(name.trim(), email.trim(), password)) {
      navigate('/', { replace: true })
    } else {
      setError('This email is already registered.')
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-slate-800/90 rounded-2xl p-6 border border-violet-500/40 shadow-[0_0_32px_rgba(139,92,246,0.15)]">
        <h1 className="text-2xl font-bold text-white mb-1">Create account</h1>
        <p className="text-slate-400 text-sm mb-6">{APP_NAME}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p className="text-red-400 text-sm bg-red-500/20 px-3 py-2 rounded-lg border border-red-500/50">{error}</p>
          )}
          <div>
            <label htmlFor="reg-name" className="block text-sm font-medium text-slate-300 mb-1">Name</label>
            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="reg-email" className="block text-sm font-medium text-slate-300 mb-1">Email</label>
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="reg-password" className="block text-sm font-medium text-slate-300 mb-1">Password</label>
            <input
              id="reg-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
              placeholder="At least 6 characters"
            />
          </div>
          <div>
            <label htmlFor="reg-confirm" className="block text-sm font-medium text-slate-300 mb-1">Confirm password</label>
            <input
              id="reg-confirm"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full bg-slate-700/50 border border-violet-500/30 rounded-lg px-3 py-2 text-slate-100 focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-violet-600 text-white py-2 rounded-lg font-medium hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] transition"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-slate-400 text-sm">
          Already have an account?{' '}
          <Link to={LOGIN_PATH} className="text-violet-400 hover:text-violet-300 hover:underline">Sign in</Link>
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
