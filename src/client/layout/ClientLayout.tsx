import { Link, Outlet } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { APP_NAME, DEVELOPER_NAME } from '../../shared/constants'
import { LOGIN_PATH, REGISTER_PATH, ADMIN_PREFIX } from '../../shared/constants'

export function ClientLayout() {
  const { user, logout, isAdmin } = useAuth()

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 min-w-0">
      <header className="bg-slate-900/95 text-white border-b border-violet-500/50 shadow-[0_0_24px_rgba(139,92,246,0.2)] backdrop-blur">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-2">
          <Link to="/" className="text-lg sm:text-xl font-bold tracking-tight hover:text-violet-300 transition shrink-0">
            {APP_NAME}
          </Link>
          <nav className="flex flex-wrap items-center justify-end gap-2 sm:gap-4 md:gap-5">
            <Link to="/" className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Home</Link>
            <Link to="/search" className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Search Buses</Link>
            {user ? (
              <>
                <Link to="/my-tickets" className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">My Tickets</Link>
                {isAdmin && (
                  <Link to={ADMIN_PREFIX} className="text-violet-300 hover:text-violet-200 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Admin</Link>
                )}
                <span className="text-slate-400 text-sm font-medium truncate max-w-[120px] sm:max-w-none">{user.name}</span>
                <button type="button" onClick={logout} className="text-slate-400 hover:text-white text-sm font-medium px-3 py-2 rounded hover:bg-white/10 transition min-h-[44px] sm:min-h-0">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to={LOGIN_PATH} className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Login</Link>
                <Link to={REGISTER_PATH} className="text-slate-300 hover:text-violet-300 font-medium py-2 px-1 min-h-[44px] flex items-center sm:min-h-0">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-3 sm:px-4 py-6 sm:py-8 w-full min-w-0">
        <Outlet />
      </main>
      <footer className="bg-slate-900/95 text-slate-400 py-4 sm:py-5 text-center text-xs sm:text-sm border-t border-violet-500/30">
        <p>Developed by <span className="font-semibold text-violet-300">{DEVELOPER_NAME}</span></p>
      </footer>
    </div>
  )
}
