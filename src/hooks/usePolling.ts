import { useEffect, useRef, type DependencyList } from 'react'

export default function usePolling(
  fn: () => Promise<void> | void,
  interval: number,
  deps: DependencyList = []
): void {
  const savedFn = useRef(fn)
  useEffect(() => {
    savedFn.current = fn
  })

  useEffect(() => {
    let cancelled = false
    const tick = async () => {
      if (cancelled) return
      try {
        await savedFn.current()
      } catch (e) {
        console.error(e)
      }
    }
    tick()
    const id = setInterval(tick, interval)
    return () => {
      cancelled = true
      clearInterval(id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interval, ...deps])
}