export interface Bus {
  id: string
  name: string
  plateNumber: string
  capacity: number
  amenities: string[]
  isAvailable: boolean
}

export interface Route {
  id: string
  from: string
  to: string
  departureTime: string
  arrivalTime: string
  busId: string
  fare: number
  date: string
  isActive: boolean
}

export interface Booking {
  id: string
  routeId: string
  userId?: string
  passengerName: string
  passengerPhone: string
  passengerEmail: string
  seats: number[]
  totalFare: number
  status: 'pending' | 'confirmed' | 'cancelled'
  createdAt: string
}

export type RouteWithBus = Route & { bus?: Bus }

export type UserRole = 'admin' | 'user'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
}
