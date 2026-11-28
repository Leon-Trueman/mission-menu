import { useEffect, useRef } from 'react'
import { menu, profile, ui, type ScreenId } from '@/data/content'
import { sfx } from '@/lib/sfx'
import { canAutoFocus } from '@/lib/motion'
import { Hero } from './Hero'
import { Hints, SoundToggle } from './Hud'

interface Props {
  selected: number
  onSelect: (index: number) => void
  onConfirm: (id: ScreenId) => void
  /** Focus the selected item on mount (after boot, or when coming back from a screen). */
  autoFocus: boolean
}

// Each row sits a little further right and is rotated a little, like a stacked game menu.
const ROWS = [
  { x: '0rem', r: -7 },
  { x: '1.2rem', r: -4 },
  { x: '2rem', r: -1.5 },
  { x: '2.6rem', r: 1.5 },
]

const BANNER = 'polygon(3% 0, 100% 8%, 96% 100%, 0 90%)'

export function MainMenu({ selected, onSelect, onConfirm, autoFocus }: Props) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (autoFocus && canAutoFocus()) buttons.current[selected]?.focus({ preventScroll: true })
    // only on mount / when autoFocus flips on
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFocus])

  const move = (next: number) => {
    const i = (next + menu.length) % menu.length
    if (i !== selected) sfx.select()
    onSelect(i)
    buttons.current[i]?.focus({ preventScroll: true })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(selected + 1),
      ArrowRight: () => move(selected + 1),
      ArrowUp: () => move(selected - 1),
      ArrowLeft: () => move(selected - 1),
      Home: () => move(0),
      End: () => move(menu.length - 1),
    }
    const fn = keys[e.key]
    if (fn) {
      e.preventDefault()
      fn()
    }
  }

  const current = menu[selected]

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <Hero index={selected} />

      <header className="absolute left-4 right-44 top-4 z-10 sm:left-6 sm:right-48 sm:top-5">
        <h1 className="slant text-2xl leading-none text-paper sm:text-3xl">{profile.name}</h1>
        <p className="mt-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper sm:text-xs">
          {profile.role} // {profile.focus}
        </p>
      </header>

      <div className="absolute right-4 top-4 z-10 sm:right-6 sm:top-5">
        <SoundToggle />
      </div>

      <nav
        aria-label="Main menu"
        className="absolute inset-x-0 bottom-28 z-10 flex justify-end pr-10 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:pr-[10vw]"
        onKeyDown={onKeyDown}
      >
        <ul className="flex flex-col items-start">
          {menu.map((item, i) => {
            const active = i === selected
            const row = ROWS[i] ?? ROWS[0]
            return (
              <li key={item.id} style={{ transform: `translateX(${row.x}) rotate(${row.r}deg)` }}>
                <button
                  ref={(el) => (buttons.current[i] = el)}
                  type="button"
                  tabIndex={active ? 0 : -1}
                  aria-current={active ? 'true' : undefined}
                  aria-describedby={active ? 'operator-line' : undefined}
                  onFocus={() => i !== selected && onSelect(i)}
                  onMouseEnter={() => i !== selected && move(i)}
                  onClick={() => {
                    onSelect(i)
                    onConfirm(item.id)
                  }}
                  className="relative isolate flex items-baseline gap-3 px-3 text-left"
                >
                  {/* red shadow block + white selection banner */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-20 translate-x-2 translate-y-2 bg-red transition-opacity duration-150 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ clipPath: BANNER }}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-10 origin-left bg-paper transition-transform duration-150 ease-out ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    style={{ clipPath: BANNER }}
                  />
                  <span aria-hidden="true" className={`font-mono text-sm font-bold ${active ? 'text-ink' : 'text-paper'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`slant text-[3.25rem] leading-[1.1] xs:text-[3.75rem] sm:text-[4.5rem] lg:text-[5.5rem] ${
                      active ? 'text-red' : 'text-paper'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <footer className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-4 sm:p-6">
        <p
          id="operator-line"
          className="max-w-sm border-l-4 border-red bg-ink px-3 py-2 font-mono text-xs text-paper sm:text-sm"
        >
          <span className="font-bold text-red-bright">{ui.operator} //</span> {current.operator}
        </p>
        <Hints
          items={[
            { keys: ['↑', '↓'], label: ui.select },
            { keys: ['Enter'], label: ui.confirm },
            { keys: ['M'], label: ui.sound },
          ]}
        />
      </footer>
    </div>
  )
}
