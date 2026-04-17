import client from './client'

type CallPayload = { params: unknown[] }

export const callInventory = (operation: string, params: unknown[]): Promise<unknown> =>
  client.post<unknown>(`/api/services/inventory/${operation}`, { params } as CallPayload).then(r => r.data)

export const callOrders = (operation: string, params: unknown[]): Promise<unknown> =>
  client.post<unknown>(`/api/services/orders/${operation}`, { params } as CallPayload).then(r => r.data)

export const callPayments = (operation: string, params: unknown[]): Promise<unknown> =>
  client.post<unknown>(`/api/services/payments/${operation}`, { params } as CallPayload).then(r => r.data)