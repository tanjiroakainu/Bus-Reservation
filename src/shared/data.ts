import type { Bus, Route, Booking } from './types'

export const initialBuses: Bus[] = [
  { id: 'b1', name: 'Victory Liner', plateNumber: 'ABC 1234', capacity: 45, amenities: ['AC', 'WiFi', 'USB', 'Restroom'], isAvailable: true },
  { id: 'b2', name: 'Solid North', plateNumber: 'XYZ 5678', capacity: 42, amenities: ['AC', 'WiFi'], isAvailable: true },
  { id: 'b3', name: 'DLTB Bicol Isarog', plateNumber: 'DEF 9012', capacity: 40, amenities: ['AC', 'Restroom'], isAvailable: true },
  { id: 'b4', name: 'Jam Liner', plateNumber: 'GHI 3456', capacity: 35, amenities: ['AC', 'WiFi'], isAvailable: true },
  { id: 'b5', name: 'ALPS The Bus', plateNumber: 'JKL 7890', capacity: 38, amenities: ['AC', 'WiFi', 'Restroom'], isAvailable: true },
  { id: 'b6', name: 'Genesis Transport', plateNumber: 'MNO 2345', capacity: 44, amenities: ['AC', 'WiFi', 'USB'], isAvailable: true },
  { id: 'b7', name: 'Partas', plateNumber: 'PQR 6789', capacity: 41, amenities: ['AC', 'Restroom'], isAvailable: true },
  { id: 'b8', name: 'Ceres Liner', plateNumber: 'STU 1122', capacity: 50, amenities: ['AC', 'WiFi', 'Restroom'], isAvailable: true },
]

export const initialRoutes: Route[] = [
  { id: 'r1', from: 'Manila', to: 'Baguio', departureTime: '06:00', arrivalTime: '12:30', busId: 'b1', fare: 650, date: '2025-03-01', isActive: true },
  { id: 'r2', from: 'Baguio', to: 'Manila', departureTime: '14:00', arrivalTime: '20:30', busId: 'b1', fare: 650, date: '2025-03-01', isActive: true },
  { id: 'r3', from: 'Manila', to: 'Vigan', departureTime: '21:00', arrivalTime: '05:00', busId: 'b2', fare: 750, date: '2025-03-02', isActive: true },
  { id: 'r4', from: 'Vigan', to: 'Manila', departureTime: '22:00', arrivalTime: '06:00', busId: 'b2', fare: 750, date: '2025-03-03', isActive: true },
  { id: 'r5', from: 'Manila', to: 'Naga', departureTime: '08:00', arrivalTime: '14:00', busId: 'b3', fare: 580, date: '2025-03-01', isActive: true },
  { id: 'r6', from: 'Naga', to: 'Manila', departureTime: '15:00', arrivalTime: '21:00', busId: 'b3', fare: 580, date: '2025-03-02', isActive: true },
  { id: 'r7', from: 'Manila', to: 'Batangas', departureTime: '05:30', arrivalTime: '07:30', busId: 'b4', fare: 180, date: '2025-03-01', isActive: true },
  { id: 'r8', from: 'Batangas', to: 'Manila', departureTime: '08:00', arrivalTime: '10:00', busId: 'b4', fare: 180, date: '2025-03-01', isActive: true },
  { id: 'r9', from: 'Manila', to: 'Lucena', departureTime: '06:00', arrivalTime: '09:30', busId: 'b5', fare: 320, date: '2025-03-01', isActive: true },
  { id: 'r10', from: 'Lucena', to: 'Manila', departureTime: '10:00', arrivalTime: '13:30', busId: 'b5', fare: 320, date: '2025-03-01', isActive: true },
  { id: 'r11', from: 'Manila', to: 'Olongapo', departureTime: '07:00', arrivalTime: '10:00', busId: 'b6', fare: 250, date: '2025-03-02', isActive: true },
  { id: 'r12', from: 'Olongapo', to: 'Manila', departureTime: '11:00', arrivalTime: '14:00', busId: 'b6', fare: 250, date: '2025-03-02', isActive: true },
  { id: 'r13', from: 'Manila', to: 'Laoag', departureTime: '20:00', arrivalTime: '06:00', busId: 'b7', fare: 850, date: '2025-03-02', isActive: true },
  { id: 'r14', from: 'Laoag', to: 'Manila', departureTime: '19:00', arrivalTime: '05:00', busId: 'b7', fare: 850, date: '2025-03-03', isActive: true },
  { id: 'r15', from: 'Cebu City', to: 'Bato', departureTime: '06:00', arrivalTime: '09:00', busId: 'b8', fare: 220, date: '2025-03-01', isActive: true },
  { id: 'r16', from: 'Bato', to: 'Cebu City', departureTime: '10:00', arrivalTime: '13:00', busId: 'b8', fare: 220, date: '2025-03-01', isActive: true },
  { id: 'r17', from: 'Manila', to: 'Legazpi', departureTime: '21:00', arrivalTime: '06:00', busId: 'b3', fare: 720, date: '2025-03-03', isActive: true },
  { id: 'r18', from: 'Manila', to: 'Baguio', departureTime: '22:00', arrivalTime: '04:30', busId: 'b2', fare: 620, date: '2025-03-02', isActive: true },
]

export const initialBookings: Booking[] = [
  { id: 'bk1', routeId: 'r1', passengerName: 'Maria Santos', passengerPhone: '+639171234567', passengerEmail: 'maria.santos@email.com', seats: [1, 2], totalFare: 1300, status: 'confirmed', createdAt: '2025-02-15T10:00:00Z' },
  { id: 'bk2', routeId: 'r5', passengerName: 'Juan Dela Cruz', passengerPhone: '+639281234567', passengerEmail: 'juan.delacruz@email.com', seats: [5, 6, 7], totalFare: 1740, status: 'confirmed', createdAt: '2025-02-16T08:30:00Z' },
  { id: 'bk3', routeId: 'r7', passengerName: 'Ana Reyes', passengerPhone: '+639391234567', passengerEmail: 'ana.reyes@email.com', seats: [10], totalFare: 180, status: 'confirmed', createdAt: '2025-02-17T14:00:00Z' },
  { id: 'bk4', routeId: 'r3', passengerName: 'Pedro Garcia', passengerPhone: '+639201234567', passengerEmail: 'pedro.garcia@email.com', seats: [15, 16], totalFare: 1500, status: 'pending', createdAt: '2025-02-18T09:00:00Z' },
  { id: 'bk5', routeId: 'r15', passengerName: 'Carmen Lopez', passengerPhone: '+639171234568', passengerEmail: 'carmen.lopez@email.com', seats: [3, 4], totalFare: 440, status: 'confirmed', createdAt: '2025-02-19T11:00:00Z' },
]

/** @deprecated Use DataContext; kept for types. */
export const mockBuses = initialBuses
export const mockRoutes = initialRoutes
export const mockBookings = initialBookings
