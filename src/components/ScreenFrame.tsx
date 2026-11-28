import { useEffect, useRef, type ReactNode } from 'react'
import { ui } from '@/data/content'
import { canAutoFocus } from '@/lib/motion'
import { Hints, SoundToggle } from './Hud'

interface Props {
  index: number
  title: string
  operator: string
  onBack: () => void
  children: ReactNode
  hints?: { keys: string[]; label: string }[]
}

/** Shared layout for every sub-screen: back button, slanted title, operator line, scrollable body. */
export function ScreenFrame({ index, title, operator, onBack, children, hints = [] }: Props) {
  const heading = useRef<HTMLHeadingElement>(null)

  // Move focus to the screen title after the transition, so keyboard and screen reader users land here.
  useEffect(() => {
    if (canAutoFocus()) heading.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div className="absolute inset-0 flex flex-col bg-ink">
      {/* decorative diagonal red corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[4.25rem] w-2/3 bg-red sm:h-[5.5rem] sm:w-1/2"
        style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 40% 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[4.25rem] w-2/3 bg-paper sm:h-[5.5rem] sm:w-1/2"
        style={{ clipPath: 'polygon(26% 0, 27.5% 0, 37.5% 100%, 36% 100%)' }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3 px-4 pt-4 sm:px-8 sm:pt-6">
        <button type="button" onClick={onBack} className="btn">
          <span aria-hidden="true">←</span> {ui.back}
          <span className="hidden font-normal sm:inline">(Esc)</span>
        </button>
        <SoundToggle />
      </div>

      <main className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden" id="content">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-8 sm:pt-8">
          <p className="font-mono text-sm font-bold text-red-bright" aria-hidden="true">
            {String(index + 1).padStart(2, '0')} //
          </p>
          <h1
            ref={heading}
            tabIndex={-1}
            className="slant inline-block text-[3.5rem] leading-none text-paper focus-visible:shadow-none focus-visible:outline-none sm:text-[6rem]"
          >
            {title}
          </h1>
          <div aria-hidden="true" className="mt-2 h-2 w-40 -skew-x-[30deg] bg-red sm:w-64" />
          <p className="mt-5 max-w-2xl border-l-4 border-red pl-3 font-mono text-sm text-paper">
            <span className="font-bold text-red-bright">{ui.operator} //</span> {operator}
          </p>
          <div className="mt-8">{children}</div>
        </div>
      </main>

      <footer className="pointer-events-none absolute bottom-0 right-0 z-10 hidden p-6 sm:block">
        <div className="pointer-events-auto bg-ink px-3 py-2">
          <Hints items={[...hints, { keys: ['Esc'], label: ui.back }, { keys: ['M'], label: ui.sound }]} />
        </div>
      </footer>
    </div>
  )
}
