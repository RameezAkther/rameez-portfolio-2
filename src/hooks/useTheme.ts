import { useState } from 'react'

export function useTheme() {
  const [isLight, setIsLight] = useState(
    () => document.documentElement.dataset.theme === 'light',
  )

  function toggleTheme() {
    const theme = isLight ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setIsLight(!isLight)

    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Keep the selection for this page when storage is disabled.
    }
  }

  return { isLight, toggleTheme }
}
