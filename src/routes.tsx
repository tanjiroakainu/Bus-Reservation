import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ClientLayout } from './client/layout/ClientLayout'
import { AdminLayout } from './admin/layout/AdminLayout'
import { HomePage } from './client/pages/HomePage'
import { SearchPage } from './client/pages/SearchPage'
import { BookingPage } from './client/pages/BookingPage'
import { MyTicketsPage } from './client/pages/MyTicketsPage'
import { LoginPage } from './client/pages/LoginPage'
import { RegisterPage } from './client/pages/RegisterPage'
import { DashboardPage } from './admin/pages/DashboardPage'
import { BusesPage } from './admin/pages/BusesPage'
import { RoutesPage } from './admin/pages/RoutesPage'
import { BookingsPage } from './admin/pages/BookingsPage'
import { BusOccupancyPage } from './admin/pages/BusOccupancyPage'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AdminRoute } from './components/AdminRoute'
import { ADMIN_PREFIX } from './shared/constants'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ClientLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      {
        path: 'booking/:routeId',
        element: (
          <ProtectedRoute>
            <BookingPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'my-tickets',
        element: (
          <ProtectedRoute>
            <MyTicketsPage />
          </ProtectedRoute>
        ),
      },
      { path: 'admin', element: <Navigate to={ADMIN_PREFIX} replace /> },
    ],
  },
  {
    path: ADMIN_PREFIX,
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'buses', element: <BusesPage /> },
      { path: 'routes', element: <RoutesPage /> },
      { path: 'bookings', element: <BookingsPage /> },
      { path: 'occupancy', element: <BusOccupancyPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
