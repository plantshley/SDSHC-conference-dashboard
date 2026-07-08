import { useState, useRef, useEffect } from 'react'
import './InfoPopover.css'

// Small "(i)" button that reveals a definitions panel on click.
export default function InfoPopover({ label = 'Definitions', title, items }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <span className="info-popover" ref={ref}>
      <button
        type="button"
        className="info-popover-btn"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        i
      </button>
      {open && (
        <div className="info-popover-panel" role="dialog" aria-label={title}>
          {title && <div className="info-popover-title">{title}</div>}
          <dl className="info-popover-list">
            {items.map((it) => (
              <div className="info-popover-row" key={it.term}>
                <dt>{it.term}</dt>
                <dd>{it.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </span>
  )
}
