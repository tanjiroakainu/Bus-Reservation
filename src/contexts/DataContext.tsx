import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { Bus, Route, Booking } from '../shared/types'
import { DATA_STORAGE_KEY } from '../shared/constants'
import { initialBuses, initialRoutes, initialBookings } from '../shared/data'

export interface AppData {
  buses: Bus[]
  routes: Route[]
  bookings: Booking[]
}

function migrateBus(b: Bus & { isAvailable?: boolean }): Bus {
  return { ...b, isAvailable: b.isAvailable ?? true }
}

function migrateRoute(r: Route & { isActive?: boolean }): Route {
  return { ...r, isActive: r.isActive ?? true }
}

function loadData(): AppData {
  try {
    const raw = localStorage.getItem(DATA_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as AppData
      return {
        buses: Array.isArray(parsed.buses) ? parsed.buses.map(migrateBus) : initialBuses,
        routes: Array.isArray(parsed.routes) ? parsed.routes.map(migrateRoute) : initialRoutes,
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : initialBookings,
      }
    }
  } catch {
    // ignore
  }
  return { buses: initialBuses, routes: initialRoutes, bookings: initialBookings }
}

function saveData(data: AppData) {
  localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data))
}

interface DataContextValue extends AppData {
  addBus: (bus: Omit<Bus, 'id'>) => void
  updateBus: (id: string, bus: Partial<Bus>) => void
  deleteBus: (id: string) => void
  addRoute: (route: Omit<Route, 'id'>) => void
  updateRoute: (id: string, route: Partial<Route>) => void
  deleteRoute: (id: string) => void
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void
  updateBookingStatus: (id: string, status: Booking['status']) => void
  deleteBooking: (id: string) => void
  getTakenSeatsForRoute: (routeId: string) => number[]
  getBus: (id: string) => Bus | undefined
  getRoute: (id: string) => Route | undefined
}

const DataContext = createContext<DataContextValue | null>(null)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(loadData)

  const persist = useCallback((next: AppData) => {
    setData(next)
    saveData(next)
  }, [])

  const addBus = useCallback(
    (bus: Omit<Bus, 'id'>) => {
      const id = `b-${Date.now()}`
      const next = { ...data, buses: [...data.buses, { ...bus, id }] }
      persist(next)
    },
    [data, persist]
  )

  const updateBus = useCallback(
    (id: string, updates: Partial<Bus>) => {
      const next = {
        ...data,
        buses: data.buses.map((b) => (b.id === id ? { ...b, ...updates } : b)),
      }
      persist(next)
    },
    [data, persist]
  )

  const deleteBus = useCallback(
    (id: string) => {
      const next = { ...data, buses: data.buses.filter((b) => b.id !== id) }
      persist(next)
    },
    [data, persist]
  )

  const addRoute = useCallback(
    (route: Omit<Route, 'id'>) => {
      const id = `r-${Date.now()}`
      const next = { ...data, routes: [...data.routes, { ...route, id }] }
      persist(next)
    },
    [data, persist]
  )

  const updateRoute = useCallback(
    (id: string, updates: Partial<Route>) => {
      const next = {
        ...data,
        routes: data.routes.map((r) => (r.id === id ? { ...r, ...updates } : r)),
      }
      persist(next)
    },
    [data, persist]
  )

  const deleteRoute = useCallback(
    (id: string) => {
      const next = { ...data, routes: data.routes.filter((r) => r.id !== id) }
      persist(next)
    },
    [data, persist]
  )

  const addBooking = useCallback(
    (booking: Omit<Booking, 'id' | 'createdAt'>) => {
      const id = `bk-${Date.now()}`
      const createdAt = new Date().toISOString()
      const next = { ...data, bookings: [...data.bookings, { ...booking, id, createdAt }] }
      persist(next)
    },
    [data, persist]
  )

  const updateBookingStatus = useCallback(
    (id: string, status: Booking['status']) => {
      const next = {
        ...data,
        bookings: data.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
      }
      persist(next)
    },
    [data, persist]
  )

  const deleteBooking = useCallback(
    (id: string) => {
      const next = { ...data, bookings: data.bookings.filter((b) => b.id !== id) }
      persist(next)
    },
    [data, persist]
  )

  const getTakenSeatsForRoute = useCallback(
    (routeId: string): number[] => {
      const confirmedOrPending = data.bookings.filter(
        (b) => b.routeId === routeId && (b.status === 'confirmed' || b.status === 'pending')
      )
      const seats: number[] = []
      confirmedOrPending.forEach((b) => seats.push(...b.seats))
      return [...new Set(seats)]
    },
    [data.bookings]
  )

  const getBus = useCallback((id: string) => data.buses.find((b) => b.id === id), [data.buses])
  const getRoute = useCallback((id: string) => data.routes.find((r) => r.id === id), [data.routes])

  const value = useMemo<DataContextValue>(
    () => ({
      ...data,
      addBus,
      updateBus,
      deleteBus,
      addRoute,
      updateRoute,
      deleteRoute,
      addBooking,
      updateBookingStatus,
      deleteBooking,
      getTakenSeatsForRoute,
      getBus,
      getRoute,
    }),
    [
      data,
      addBus,
      updateBus,
      deleteBus,
      addRoute,
      updateRoute,
      deleteRoute,
      addBooking,
      updateBookingStatus,
      deleteBooking,
      getTakenSeatsForRoute,
      getBus,
      getRoute,
    ]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
