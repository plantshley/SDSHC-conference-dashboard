import { useTheme, FONT_OPTIONS } from '../theme/ThemeProvider'
import './ThemeControls.css'

export default function ThemeControls() {
  const { theme, toggleTheme, font, setFont } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className="theme-controls">
      <div className="font-toggle" role="group" aria-label="Font scheme">
        {FONT_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`font-toggle-btn ${font === opt.id ? 'active' : ''}`}
            aria-pressed={font === opt.id}
            onClick={() => setFont(opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="theme-toggle-btn"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <span aria-hidden="true">{isDark ? '☀︎' : '☽'}</span>
      </button>
    </div>
  )
}
