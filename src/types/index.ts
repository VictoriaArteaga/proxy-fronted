export type ServiceId = 'inventory' | 'orders' | 'payments'
export type LogStatus = 'SUCCESS' | 'ERROR'

export interface LogEntry {
  requestId: string
  serviceId: string
  operation: string
  durationMs: number
  status: LogStatus
  timestamp: string
  params: unknown[]
  response: unknown
  errorTrace: string | null
}

export interface ServiceMetrics {
  serviceId: string
  totalCalls: number
  successCount: number
  errorCount: number
  errorRate: number
  avgDurationMs: number
  hasIssues: boolean
}

export interface MetricsSummary {
  services: ServiceMetrics[]
}

export interface PagedResponse<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface LogFilters {
  service?: string
  status?: LogStatus | ''
  from?: string
  to?: string
  fromLocal?: string
  toLocal?: string
  page: number
  size: number
}