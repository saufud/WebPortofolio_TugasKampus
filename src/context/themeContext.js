import { createContext, useContext } from 'react'

export const ThemeContext = createContext(null)

/**
 * Access current theme state ('light' | 'dark') and toggle handler.
 */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}
