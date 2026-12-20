import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

const THEME_OPTIONS = [
  { value: 'light', label: 'Light theme', icon: Sun },
  { value: 'system', label: 'System theme', icon: Monitor },
  { value: 'dark', label: 'Dark theme', icon: Moon },
] as const

export function ThemeToggle() {
  const { theme = 'system', setTheme } = useTheme()
  const activeIndex = Math.max(
    0,
    THEME_OPTIONS.findIndex((option) => option.value === theme)
  )

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="relative inline-grid grid-cols-3 items-center rounded-full border border-border/80 bg-background/70 p-1 shadow-xs backdrop-blur-md"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-1 size-7 rounded-full bg-muted shadow-xs transition-transform duration-200 ease-out dark:bg-foreground/12"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
        const isActive = theme === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              'relative z-10 inline-flex size-7 items-center justify-center rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
              isActive
                ? 'text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}
