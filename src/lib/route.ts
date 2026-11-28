import type { ScreenId } from '@/data/content'

export type Route = 'menu' | ScreenId

const SCREENS: ScreenId[] = ['missions', 'skills', 'about', 'comms']

/** `#missions` → 'missions'. Empty or unknown hash → 'menu'. */
export function parseHash(hash = window.location.hash): Route {
  const id = hash.replace(/^#\/?/, '').toLowerCase()
  return (SCREENS as string[]).includes(id) ? (id as ScreenId) : 'menu'
}

/** Marks history entries this app pushed, so "Back" can use history.back() safely. */
export const PUSHED = 'mission-menu'
