import ServiceCard from './ServiceCard'
import ResponseTimeChart from './ResponseTimeChart'
import Spinner from '../common/Spinner'
import type { LogEntry, MetricsSummary } from '../../types'

interface Props {
  summary: MetricsSummary | null
  recentLogs: LogEntry[]
}

export default function Dashboard({ summary, recentLogs }: Props) {
  if (!summary) return <Spinner />

  return (
    <section className="dashboard">
      <div className="service-cards-grid">
        {summary.services.map(s => (
          <ServiceCard key={s.serviceId} metrics={s} />
        ))}
      </div>
      <ResponseTimeChart logs={recentLogs} />
    </section>
  )
}