import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend,
  CartesianGrid, ResponsiveContainer,
} from 'recharts'
import { SERVICES, SERVICE_LABELS, CHART_WINDOW } from '../../utils/constants'
import type { LogEntry, ServiceId } from '../../types'

interface Props {
  logs: LogEntry[]
}

const COLORS: Record<ServiceId, string> = {
  inventory: '#0ea5e9',
  orders: '#10b981',
  payments: '#f59e0b',
}

type ChartPoint = { idx: number } & Partial<Record<ServiceId, number>>

export default function ResponseTimeChart({ logs }: Props) {
  const byService: Record<ServiceId, LogEntry[]> = {
    inventory: [],
    orders: [],
    payments: [],
  }

  // Logs come in desc order — reverse to chronological
  const ascending = [...logs].reverse()
  ascending.forEach(l => {
    if (l.serviceId in byService) {
      byService[l.serviceId as ServiceId].push(l)
    }
  })

  const sliced: Record<ServiceId, LogEntry[]> = {
    inventory: byService.inventory.slice(-CHART_WINDOW),
    orders: byService.orders.slice(-CHART_WINDOW),
    payments: byService.payments.slice(-CHART_WINDOW),
  }
  const maxLen = Math.max(...SERVICES.map(s => sliced[s].length), 0)

  const data: ChartPoint[] = []
  for (let i = 0; i < maxLen; i++) {
    const point: ChartPoint = { idx: i + 1 }
    SERVICES.forEach(s => {
      if (sliced[s][i]) point[s] = sliced[s][i].durationMs
    })
    data.push(point)
  }

  return (
    <div className="card chart-card">
      <h3>Tiempo de respuesta (últimas {CHART_WINDOW} llamadas por servicio)</h3>
      {data.length === 0 ? (
        <p className="empty">Sin datos todavía — haz clic en "Simular carga"</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="idx" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" unit="ms" />
            <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)' }} />
            <Legend formatter={(value: string) => SERVICE_LABELS[value as ServiceId] ?? value} />
            {SERVICES.map(s => (
              <Line
                key={s}
                type="monotone"
                dataKey={s}
                stroke={COLORS[s]}
                strokeWidth={2}
                dot={false}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}