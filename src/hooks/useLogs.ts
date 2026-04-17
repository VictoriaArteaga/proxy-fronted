import { useCallback, useState } from 'react'
import { getLogs } from '../api/metricsApi'
import usePolling from './usePolling'
import { POLL_INTERVAL } from '../utils/constants'
import type { LogEntry, LogFilters, PagedResponse } from '../types'

const EMPTY: PagedResponse<LogEntry> = {
  content: [],
  page: 0,
  size: 20,
  totalElements: 0,
  totalPages: 0,
}

interface UseLogsResult {
  data: PagedResponse<LogEntry>
  refresh: () => Promise<void>
}

export default function useLogs(filters: LogFilters): UseLogsResult {
  const [data, setData] = useState<PagedResponse<LogEntry>>(EMPTY)

  const refresh = useCallback(async () => {
    const res = await getLogs(filters)
    setData(res)
  }, [filters])

  usePolling(refresh, POLL_INTERVAL, [filters])
  return { data, refresh }
}