import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(QUERY).matches
}

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => false)
}

/**
 * Programmatic focus on load is blocked in cross-origin iframes until the visitor interacts
 * (Chrome logs a permissions-policy violation). Only auto-focus when top-level or after activation.
 */
export function canAutoFocus() {
  if (typeof window === 'undefined') return false
  let topLevel = false
  try {
    topLevel = window.self === window.top
  } catch {
    topLevel = false
  }
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation
  return topLevel || Boolean(ua?.hasBeenActive)
}
