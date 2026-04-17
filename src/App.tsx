import { useState } from 'react'
import Dashboard from './components/dashboard/Dashboard'
import LogsTable from './components/logs/LogsTable'
import LogFilters from './components/logs/LogFilters'
import SimulateLoadButton from './components/controls/SimulateLoadButton'
import useMetrics from './hooks/useMetrics'
import useLogs from './hooks/useLogs'
import type { LogFilters as LogFiltersType } from './types'

// Stable reference so polling doesn't restart on every render
const CHART_FILTERS: LogFiltersType = { page: 0, size: 150 }

export default function App() {
  const [filters, setFilters] = useState<LogFiltersType>({ page: 0, size: 20 })
  const { summary, refresh: refreshMetrics } = useMetrics()
  const { data: logsData, refresh: refreshLogs } = useLogs(filters)
  const { data: chartLogs, refresh: refreshChart } = useLogs(CHART_FILTERS)

  const handleSimulated = () => {
    refreshMetrics()
    refreshLogs()
    refreshChart()
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Panel de Monitoreo del Proxy</h1>
          <p className="subtitle">Observabilidad en tiempo real</p>
        </div>
        <SimulateLoadButton onDone={handleSimulated} />
      </header>

      <main className="app-main">
        <Dashboard summary={summary} recentLogs={chartLogs.content} />
        <section>
          <LogFilters filters={filters} setFilters={setFilters} />
          <LogsTable data={logsData} setFilters={setFilters} />
        </section>
      </main>
    </div>
  )
}