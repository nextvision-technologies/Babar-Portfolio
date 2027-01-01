import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeSwitch() {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])

  function toggle() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.theme = next ? 'dark' : 'light' } catch { /* private browsing: applies to this visit only */ }
    setDark(next)
  }

  const Icon = dark ? Sun : Moon
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark theme" onClick={toggle} className="grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-raised">
      <Icon key={String(dark)} className="pop size-5" aria-hidden="true" />
    </button>
  )
}
