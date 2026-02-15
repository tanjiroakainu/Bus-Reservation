export const APP_NAME = 'Bus Reservation System'
export const THEME_NAME = 'VioletCore'
export const DEVELOPER_NAME = 'Raminder Jangao'
export const ADMIN_PREFIX = '/admin'
export const CLIENT_PREFIX = ''
export const LOGIN_PATH = '/login'
export const REGISTER_PATH = '/register'
export const AUTH_STORAGE_KEY = 'bus-reservation-user'
export const USERS_STORAGE_KEY = 'bus-reservation-users'
export const DATA_STORAGE_KEY = 'bus-reservation-data'

/** Philippine Peso */
export const CURRENCY_CODE = 'PHP'
export const CURRENCY_SYMBOL = '₱'

export function formatCurrency(amount: number): string {
  return `${CURRENCY_SYMBOL}${Number(amount).toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
}
