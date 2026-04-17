import type { ServiceId } from '../types'

export const SERVICES: ServiceId[] = ['inventory', 'orders', 'payments']
export const POLL_INTERVAL = 3000
export const CHART_WINDOW = 20

// UI labels (Spanish)
export const SERVICE_LABELS: Record<ServiceId, string> = {
  inventory: 'Inventario',
  orders: 'Pedidos',
  payments: 'Pagos',
}