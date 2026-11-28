// Screen transition: a red diagonal slash wipes across (in), the screen swaps underneath,
// then the slash leaves (out). Total about 500 ms. With reduced motion it becomes a short fade.
import { prefersReducedMotion } from './motion'

export const WIPE_HALF_MS = 250
const FADE_HALF_MS = 120

// Band with a slanted left and right edge. "Covered" = the band spans the whole viewport.
const EMPTY_RIGHT = 'polygon(130% 0%, 130% 0%, 110% 100%, 110% 100%)'
const COVERED = 'polygon(-30% 0%, 130% 0%, 110% 100%, -50% 100%)'
const EMPTY_LEFT = 'polygon(-30% 0%, -30% 0%, -50% 100%, -50% 100%)'

function run(el: HTMLElement, frames: Keyframe[], duration: number, delay = 0, easing = 'cubic-bezier(0.7, 0, 0.3, 1)') {
  return el.animate(frames, { duration, delay, easing, fill: 'both' }).finished
}

/**
 * Plays the wipe on the overlay layers. `swap` runs while the screen is fully covered.
 * `layers[0]` is the main red band, the other layers trail it slightly.
 */
export async function slashWipe(overlay: HTMLElement, layers: HTMLElement[], swap: () => void) {
  if (typeof overlay.animate !== 'function') {
    swap() // no Web Animations API: switch instantly
    return
  }
  overlay.style.visibility = 'visible'
  try {
    if (prefersReducedMotion()) {
      // Fade through ink only (the last layer); no slash, no red flash.
      layers.forEach((l, i) => (l.style.clipPath = i === layers.length - 1 ? COVERED : EMPTY_RIGHT))
      await run(overlay, [{ opacity: 0 }, { opacity: 1 }], FADE_HALF_MS, 0, 'linear')
      swap()
      await run(overlay, [{ opacity: 1 }, { opacity: 0 }], FADE_HALF_MS, 0, 'linear')
    } else {
      overlay.style.opacity = '1'
      // layers[0] is the red band on top. Under-layers lead on the way in and trail on the way out,
      // so a thin black/white edge shows around the red slash.
      const last = layers.length - 1
      await Promise.all(
        layers.map((l, i) =>
          run(l, [{ clipPath: EMPTY_RIGHT }, { clipPath: COVERED }], WIPE_HALF_MS - (last - i) * 30, (last - i) * 30),
        ),
      )
      swap()
      await Promise.all(
        layers.map((l, i) => run(l, [{ clipPath: COVERED }, { clipPath: EMPTY_LEFT }], WIPE_HALF_MS - i * 30, i * 30)),
      )
    }
  } finally {
    overlay.getAnimations({ subtree: true }).forEach((a) => a.cancel())
    overlay.style.visibility = 'hidden'
    overlay.style.opacity = ''
  }
}
