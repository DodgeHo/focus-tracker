import { FocusTracker } from './FocusTracker'
import { prefersReducedMotion } from './prefersReducedMotion'

export function disableTransitions(focusTracker: FocusTracker) {
  const tracker = focusTracker.indicatorEl
  const container = focusTracker.containerEl
  tracker.style.transition = 'none'
  container.style.transition = 'none'
}

/**
 * Enables transitions unless the user prefers reduced motion.
 */
export function enableTransitions(focusTracker: FocusTracker) {
  if (prefersReducedMotion()) {
    disableTransitions(focusTracker)
    return
  }

  const tracker = focusTracker.indicatorEl
  const container = focusTracker.containerEl
  tracker.style.transition = 'ease-in-out all 200ms'
  container.style.transition = 'ease-in-out all 200ms'
}
