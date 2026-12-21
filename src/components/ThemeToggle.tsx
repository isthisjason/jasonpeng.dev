import { Moon, Sun } from 'lucide-react'

type ThemeMode = 'light' | 'dark'
type ThemeToggleProps = {
  mode: ThemeMode
  onToggle: () => void
}

export default function ThemeToggle({ mode, onToggle }: ThemeToggleProps) {
  const currentLabel = mode === 'dark' ? 'Dark mode' : 'Light mode'
  const nextLabel = mode === 'dark' ? 'light mode' : 'dark mode'
  const label = `${currentLabel} is on. Switch to ${nextLabel}`
  const Icon = mode === 'dark' ? Moon : Sun

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="theme-toggle-button z-[80] inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-line-strong bg-raised px-4 text-sm text-ink-2 transition-[border-color,color,transform] duration-150 ease-out hover:border-ink-3 hover:text-ink active:scale-[0.98]"
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      <span className="theme-toggle-label">{currentLabel}</span>
    </button>
  )
}

export type { ThemeMode }
