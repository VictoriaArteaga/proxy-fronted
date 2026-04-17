export const formatMs = (ms: number): string => `${Math.round(ms)}ms`

export const formatPercent = (n: number): string => `${(n * 100).toFixed(1)}%`

export const formatDate = (iso: string | null | undefined): string => {
  if (!iso) return ''
  return new Date(iso).toLocaleTimeString('es-CO', { hour12: false })
}