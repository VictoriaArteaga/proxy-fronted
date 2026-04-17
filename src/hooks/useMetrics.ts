import { useCallback, useState } from 'react'
import { getSummary } from '../api/metricsApi'
import usePolling from './usePolling'
import { POLL_INTERVAL } from '../utils/constants'
import type { MetricsSummary } from '../types'

interface UseMetricsResult {
  summary: MetricsSummary | null
  refresh: () => Promise<void>
}

export default function useMetrics(): UseMetricsResult {
  const [summary, setSummary] = useState<MetricsSummary | null>(null)

  const refresh = useCallback(async () => {
    const data = await getSummary()
    setSummary(data)
  }, [])

  usePolling(refresh, POLL_INTERVAL)
  return { summary, refresh }
}