import { Link, Outlet } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { APP_NAME, ADMIN_PREFIX, DEVELOPER_NAME } from '../../shared/constants'

export function AdminLayout() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 min-w-0">
      <header className="bg-slate-900/95 text-white border-b border-violet-500/50 shadow-[0_0_24px_rgba(139,92,246,0.2)] backdrop-blur">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-2">
          <Link to={ADMIN_PREFIX} className="text-lg sm:text-xl font-bold tracking-tight text-violet-200 hover:text-violet-100 transition shrink-0">
            {APP_NAME} · Admin
          </Link>
          <nav className="flex flex-wrap items-center justify-end gap-2 sm:gap-4 md:gap-5">
            <Link to={ADMIN_PREFIX} className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Dashboard</Link>
            <Link to={`${ADMIN_PREFIX}/buses`} className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Buses</Link>
            <Link to={`${ADMIN_PREFIX}/routes`} className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Routes</Link>
            <Link to={`${ADMIN_PREFIX}/bookings`} className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Bookings</Link>
            <Link to={`${ADMIN_PREFIX}/occupancy`} className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Occupancy</Link>
            <span className="text-slate-400 text-sm font-medium truncate max-w-[100px] sm:max-w-none">{user?.name}</span>
            <button type="button" onClick={logout} className="text-slate-400 hover:text-white text-sm font-medium px-3 py-2 rounded hover:bg-violet-500/20 transition min-h-[44px] sm:min-h-0">
              Logout
            </button>
          </nav>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-3 sm:px-4 py-6 sm:py-8 w-full min-w-0 overflow-x-auto">
        <Outlet />
      </main>
      <footer className="bg-slate-900/95 text-slate-400 py-4 text-center text-sm border-t border-violet-500/30">
        <p>Developed by <span className="font-semibold text-violet-300">{DEVELOPER_NAME}</span></p>
      </footer>
    </div>
  )
}
