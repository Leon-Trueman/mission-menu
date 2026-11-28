import type { ReactNode } from 'react'
import { setMuted, useMuted } from '@/lib/sfx'
import { ui } from '@/data/content'

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="kbd">{children}</kbd>
}

/** Sound toggle. Muted by default. Shortcut: M. */
export function SoundToggle() {
  const muted = useMuted()
  return (
    <button
      type="button"
      onClick={() => setMuted(!muted)}
      aria-pressed={!muted}
      className="btn-ghost bg-ink/80 px-3 py-1.5 text-xs"
      title="Toggle sound (M)"
    >
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor" stroke="none" />
        {muted ? <path d="M11 6l4 4M15 6l-4 4" /> : <path d="M11 5.5a3.5 3.5 0 010 5M12.8 3.6a6 6 0 010 8.8" />}
      </svg>
      <span>
        {ui.sound}: {muted ? ui.off : ui.on}
      </span>
    </button>
  )
}

/** Controller-style key hints. Hidden on small screens (touch). */
export function Hints({ items }: { items: { keys: string[]; label: string }[] }) {
  return (
    <ul className="hidden shrink-0 items-center gap-4 sm:flex" aria-label="Keyboard controls">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-1.5">
          {it.keys.map((k) => (
            <Kbd key={k}>{k}</Kbd>
          ))}
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-paper">{it.label}</span>
        </li>
      ))}
    </ul>
  )
}
