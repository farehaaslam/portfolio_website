'use client'

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

export type AppTheme = 'default' | 'daisyui'

interface ThemeContextValue {
  theme: AppTheme
  setTheme: (theme: AppTheme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setCurrentTheme] = useState<AppTheme>('default')

  const setTheme = useCallback((nextTheme: AppTheme) => {
    setCurrentTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useAppTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useAppTheme must be used within ThemeProvider')
  }

  return context
}
