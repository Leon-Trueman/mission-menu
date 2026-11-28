// Synthesised UI sounds (Web Audio). No audio files.
// Muted by default; the AudioContext is only created after the visitor unmutes (a user gesture).
import { useSyncExternalStore } from 'react'

let ctx: AudioContext | null = null
let master: GainNode | null = null
let muted = true
const listeners = new Set<() => void>()

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
    master = ctx.createGain()
    master.gain.value = 0.5
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

interface Tone {
  type: OscillatorType
  from: number
  to: number
  dur: number
  gain: number
  delay?: number
}

function play(tones: Tone[]) {
  if (muted) return
  const ac = ensureContext()
  if (!ac || !master) return
  const t0 = ac.currentTime + 0.005
  for (const t of tones) {
    const start = t0 + (t.delay ?? 0)
    const osc = ac.createOscillator()
    const g = ac.createGain()
    osc.type = t.type
    osc.frequency.setValueAtTime(t.from, start)
    osc.frequency.exponentialRampToValueAtTime(t.to, start + t.dur)
    g.gain.setValueAtTime(0.0001, start)
    g.gain.exponentialRampToValueAtTime(t.gain, start + 0.005)
    g.gain.exponentialRampToValueAtTime(0.0001, start + t.dur)
    osc.connect(g).connect(master)
    osc.start(start)
    osc.stop(start + t.dur + 0.02)
  }
}

export const sfx = {
  /** Short high blip when the selection moves. */
  select: () => play([{ type: 'square', from: 1200, to: 1600, dur: 0.045, gain: 0.05 }]),
  /** Two rising notes when a choice is confirmed. */
  confirm: () =>
    play([
      { type: 'triangle', from: 660, to: 880, dur: 0.07, gain: 0.12 },
      { type: 'square', from: 1320, to: 1760, dur: 0.09, gain: 0.05, delay: 0.06 },
    ]),
  /** Falling note when going back. */
  back: () => play([{ type: 'triangle', from: 700, to: 260, dur: 0.12, gain: 0.12 }]),
}

export function isMuted() {
  return muted
}

export function setMuted(next: boolean) {
  muted = next
  if (!next) ensureContext() // called from a click/key handler, so the context may start
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useMuted() {
  return useSyncExternalStore(subscribe, isMuted, () => true)
}
