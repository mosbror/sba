export type ThemeChoice = 'auto' | 'light' | 'dark'

const STORAGE_KEY = 'sba-theme'

export function useTheme() {
  const theme = useState<ThemeChoice>('theme-choice', () => 'auto')

  // Läser det sparade valet. Anropas i onMounted så att servern och klienten renderar lika.
  function load(): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      theme.value = stored === 'light' || stored === 'dark' ? stored : 'auto'
    } catch {
      theme.value = 'auto'
    }
  }

  function setTheme(choice: ThemeChoice): void {
    theme.value = choice

    try {
      if (choice === 'auto') {
        localStorage.removeItem(STORAGE_KEY)
      } else {
        localStorage.setItem(STORAGE_KEY, choice)
      }
    } catch {
      // Lagring kan vara blockerad (t.ex. privat läge). Valet gäller då bara tills sidan laddas om.
    }

    if (choice === 'auto') {
      document.documentElement.removeAttribute('data-theme')
    } else {
      document.documentElement.setAttribute('data-theme', choice)
    }
  }

  return { theme, load, setTheme }
}
