import { useEffect, useState } from 'react'
import { boot } from '@/data/content'

const LINE_MS = 170 // 4 lines, last one at ~680 ms
const TOTAL_MS = 1050 // then a 150 ms fade, so the whole boot stays under 1.2 s
const FADE_MS = 150

/** Short boot log over the menu. The menu is already rendered underneath. */
export function Boot({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const timers = boot.lines.map((_, i) => window.setTimeout(() => setShown(i + 1), (i + 1) * LINE_MS))
    timers.push(window.setTimeout(() => setLeaving(true), TOTAL_MS))
    timers.push(window.setTimeout(onDone, TOTAL_MS + FADE_MS))

    // Any key or click skips. Capture phase, so the key does not also act on the menu.
    const skip = (e: Event) => {
      e.preventDefault()
      e.stopImmediatePropagation()
      onDone()
    }
    window.addEventListener('keydown', skip, true)
    window.addEventListener('pointerdown', skip, true)
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', skip, true)
      window.removeEventListener('pointerdown', skip, true)
    }
  }, [onDone])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-ink px-6 transition-opacity duration-150 ${
        leaving ? 'opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-label={boot.title}
    >
      <div className="w-full max-w-md">
        <p className="slant mb-5 text-4xl text-paper sm:text-5xl">
          <span className="text-red">LT</span> // Mission Menu
        </p>
        <ul className="space-y-1 font-mono text-sm text-mute" aria-hidden="true">
          {boot.lines.map((line, i) => (
            <li key={line} className={i < shown ? 'visible' : 'invisible'}>
              <span className="text-red-bright">&gt;</span> {line}
            </li>
          ))}
        </ul>
        <div className="mt-5 h-1 w-full bg-ink-3">
          <div
            className="h-full bg-red transition-[width] duration-150"
            style={{ width: `${(shown / boot.lines.length) * 100}%` }}
          />
        </div>
        <p className="label mt-4">{boot.skip}</p>
      </div>
    </div>
  )
}
