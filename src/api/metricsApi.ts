import client from './client'
import type { LogEntry, LogFilters, MetricsSummary, PagedResponse } from '../types'

export const getSummary = (): Promise<MetricsSummary> =>
  client.get<MetricsSummary>('/api/metrics/summary').then(r => r.data)

export const getLogs = (filters: LogFilters): Promise<PagedResponse<LogEntry>> => {
  const params: Record<string, string | number> = {
    page: filters.page,
    size: filters.size,
  }
  if (filters.service) params.service = filters.service
  if (filters.status) params.status = filters.status
  if (filters.from) params.from = filters.from
  if (filters.to) params.to = filters.to
  return client
    .get<PagedResponse<LogEntry>>('/api/metrics/logs', { params })
    .then(r => r.data)
}

export const simulateLoad = (): Promise<{ generated: number }> =>
  client.post<{ generated: number }>('/api/metrics/simulate-load').then(r => r.data)