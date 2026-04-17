import type { ServiceId, ServiceMetrics } from '../../types'
import { formatMs, formatPercent } from '../../utils/formatters'
import { SERVICE_LABELS } from '../../utils/constants'

interface Props {
  metrics: ServiceMetrics
}

export default function ServiceCard({ metrics }: Props) {
  const successRate = metrics.totalCalls === 0 ? 0 : 1 - metrics.errorRate
  const hasProblem = metrics.hasIssues
  const label = SERVICE_LABELS[metrics.serviceId as ServiceId] ?? metrics.serviceId

  return (
    <div className={`card service-card ${hasProblem ? 'card-error' : ''}`}>
      <div className="service-card-header">
        <h3>{label}</h3>
        {hasProblem && (
          <span className="alert-badge">
            ⚠ {formatPercent(metrics.errorRate)} errores
          </span>
        )}
      </div>
      <div className="service-card-metrics">
        <div className="metric">
          <span className="metric-label">Total de llamadas</span>
          <span className="metric-value">{metrics.totalCalls}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Tasa de éxito</span>
          <span className="metric-value">{formatPercent(successRate)}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Tiempo promedio</span>
          <span className="metric-value">{formatMs(metrics.avgDurationMs)}</span>
        </div>
      </div>
    </div>
  )
}