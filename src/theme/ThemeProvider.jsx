import { createContext, useContext, useEffect, useState } from 'react'

const THEME_KEY = 'sdshc-theme'
const FONT_KEY = 'sdshc-font'

export const FONT_OPTIONS = [
  { id: 'mono', label: 'Mono' },
  { id: 'classic', label: 'Classic' },
  { id: 'browser', label: 'Browser' },
]

const ThemeContext = createContext(null)

function getInitialTheme() {
  const stored = typeof localStorage !== 'undefined' && localStorage.getItem(THEME_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return 'light'
}

function getInitialFont() {
  const stored = typeof localStorage !== 'undefined' && localStorage.getItem(FONT_KEY)
  return FONT_OPTIONS.some((f) => f.id === stored) ? stored : 'mono'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)
  const [font, setFont] = useState(getInitialFont)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch (e) { /* storage unavailable */ }
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-font', font)
    try {
      localStorage.setItem(FONT_KEY, font)
    } catch (e) { /* storage unavailable */ }
  }, [font])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, font, setFont }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
  return ctx
}
