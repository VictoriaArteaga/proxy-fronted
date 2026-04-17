import type { LogStatus } from '../../types'

interface Props {
  status: LogStatus
}

const LABELS: Record<LogStatus, string> = {
  SUCCESS: 'Éxito',
  ERROR: 'Error',
}

export default function StatusBadge({ status }: Props) {
  const cls = status === 'SUCCESS' ? 'badge badge-success' : 'badge badge-error'
  return <span className={cls}>{LABELS[status]}</span>
}