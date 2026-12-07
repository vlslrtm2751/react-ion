import { useState } from 'react'

export default function Tr() {
  const [active, setActive] = useState(false)

  return (
    <div className="tr-experiment">
      <button
        type="button"
        className="tr-button"
        onClick={() => setActive((current) => !current)}
      >
        {active ? 'Reset transition' : 'Run transition'}
      </button>
      <div className={active ? 'tr-box tr-box--active' : 'tr-box'} />
    </div>
  )
}
