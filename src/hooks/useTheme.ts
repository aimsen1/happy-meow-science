import { useLayoutEffect, useState } from 'react'

export type Theme = 'light' | 'dark'
const key = 'happy-meow.theme'

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(key)
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* Storage can be unavailable in restricted browser sessions. */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try { localStorage.setItem(key, theme) } catch { /* Keep the in-memory preference. */ }
  }, [theme])
  return { theme, toggle: () => setTheme(value => value === 'dark' ? 'light' : 'dark') }
}
