import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { menu, type ScreenId } from '@/data/content'
import { parseHash, PUSHED, type Route } from '@/lib/route'
import { slashWipe } from '@/lib/transition'
import { prefersReducedMotion } from '@/lib/motion'
import { isMuted, setMuted, sfx } from '@/lib/sfx'
import { Boot } from '@/components/Boot'
import { MainMenu } from '@/components/MainMenu'
import { MissionsScreen } from '@/components/screens/MissionsScreen'
import { SkillsScreen } from '@/components/screens/SkillsScreen'
import { AboutScreen } from '@/components/screens/AboutScreen'
import { CommsScreen } from '@/components/screens/CommsScreen'

const BOOT_KEY = 'mission-menu:booted'
const BASE_TITLE = 'LT // Mission Menu · Leon Trueman Tambunan'

function indexOf(route: Route) {
  const i = menu.findIndex((m) => m.id === route)
  return i < 0 ? 0 : i
}

function shouldBoot() {
  try {
    return !prefersReducedMotion() && !sessionStorage.getItem(BOOT_KEY)
  } catch {
    return false
  }
}

export default function App() {
  const [shown, setShown] = useState<Route>(() => parseHash())
  const [selected, setSelected] = useState(() => indexOf(parseHash()))
  const [booting, setBooting] = useState(shouldBoot)

  const shownRef = useRef<Route>(shown)
  const targetRef = useRef<Route>(shown)
  const busy = useRef(false)
  const overlay = useRef<HTMLDivElement>(null)
  const layerRed = useRef<HTMLDivElement>(null)
  const layerPaper = useRef<HTMLDivElement>(null)
  const layerInk = useRef<HTMLDivElement>(null)

  const endBoot = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_KEY, '1')
    } catch {
      /* private mode: boot again next time */
    }
    setBooting(false)
  }, [])

  /** Plays the wipe and swaps to the latest requested route (requests during a wipe are merged). */
  const transitionTo = useCallback(async (to: Route) => {
    targetRef.current = to
    if (busy.current) return
    busy.current = true
    try {
      while (targetRef.current !== shownRef.current) {
        const dest = targetRef.current
        const layers = [layerRed.current!, layerPaper.current!, layerInk.current!]
        await slashWipe(overlay.current!, layers, () => {
          shownRef.current = dest
          flushSync(() => {
            setShown(dest)
            if (dest !== 'menu') setSelected(indexOf(dest))
          })
        })
      }
    } finally {
      busy.current = false
    }
  }, [])

  const open = useCallback(
    (id: ScreenId) => {
      if (busy.current) return
      sfx.confirm()
      history.pushState({ [PUSHED]: true }, '', `#${id}`)
      void transitionTo(id)
    },
    [transitionTo],
  )

  const back = useCallback(() => {
    if (busy.current) return
    sfx.back()
    if (history.state && history.state[PUSHED]) {
      history.back() // popstate drives the transition
    } else {
      // Opened by a deep link: stay on the site, just drop the hash.
      history.replaceState(null, '', window.location.pathname + window.location.search)
      void transitionTo('menu')
    }
  }, [transitionTo])

  // Browser Back / Forward and manual hash edits.
  useEffect(() => {
    const sync = () => void transitionTo(parseHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [transitionTo])

  // Global keys: Esc = back, M = sound.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'Escape' && shownRef.current !== 'menu') {
        e.preventDefault()
        back()
      } else if (e.key === 'm' || e.key === 'M') {
        setMuted(!isMuted())
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [back])

  useEffect(() => {
    document.title = shown === 'menu' ? BASE_TITLE : `${menu[indexOf(shown)].label} · ${BASE_TITLE}`
  }, [shown])

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div key={shown} className="absolute inset-0">
        {shown === 'menu' && (
          <MainMenu selected={selected} onSelect={setSelected} onConfirm={open} autoFocus={!booting} />
        )}
        {shown === 'missions' && <MissionsScreen onBack={back} />}
        {shown === 'skills' && <SkillsScreen onBack={back} />}
        {shown === 'about' && <AboutScreen onBack={back} />}
        {shown === 'comms' && <CommsScreen onBack={back} />}
      </div>

      {/* Transition overlay: ink and paper layers under the red slash. */}
      <div
        ref={overlay}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
        style={{ visibility: 'hidden' }}
      >
        <div ref={layerInk} className="absolute inset-0 bg-ink" />
        <div ref={layerPaper} className="absolute inset-0 bg-paper" />
        <div ref={layerRed} className="absolute inset-0 bg-red" />
      </div>

      {booting && <Boot onDone={endBoot} />}
    </div>
  )
}
