import { useState } from 'react'
import { simulateLoad } from '../../api/metricsApi'

interface Props {
  onDone?: () => void
}

export default function SimulateLoadButton({ onDone }: Props) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleClick = async () => {
    setLoading(true)
    setMessage('')
    try {
      const res = await simulateLoad()
      setMessage(`✓ Se generaron ${res.generated} llamadas`)
      onDone?.()
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : 'Error desconocido'
      setMessage(`✗ Error: ${errorMsg}`)
    } finally {
      setLoading(false)
      setTimeout(() => setMessage(''), 3000)
    }
  }

  return (
    <div className="simulate-load">
      <button onClick={handleClick} disabled={loading} className="btn-primary">
        {loading ? 'Simulando...' : 'Simular carga'}
      </button>
      {message && <span className="simulate-msg">{message}</span>}
    </div>
  )
}