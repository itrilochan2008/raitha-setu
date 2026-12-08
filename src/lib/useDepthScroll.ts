import { useEffect } from 'react'

/**
 * Scroll depth engine.
 *
 * Writes `--d` (0 → 1) on every card as it lifts into the viewport, and
 * `--scroll` (0 → 1) on the document for the top progress rail. No
 * dependencies, no layout thrash beyond one rAF batch per scroll frame.
 */
function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value
}

export function useDepthScroll(key: unknown) {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let items: HTMLElement[] = []

    const collect = () => {
      items = Array.from(document.querySelectorAll<HTMLElement>('.card, .hero-3d, [data-depth]')).filter(
        (el) => !el.closest('.sheet, .bottom-nav, .tab-overlay, .intro, .fixed'),
      )
    }

    const paint = () => {
      frame = 0
      const vh = window.innerHeight
      for (const el of items) {
        const rect = el.getBoundingClientRect()
        if (rect.bottom < -100 || rect.top > vh + 100) continue
        const progress = clamp01((vh - rect.top) / (vh * 0.94))
        el.style.setProperty('--d', progress.toFixed(3))
      }
      const max = document.documentElement.scrollHeight - vh
      document.documentElement.style.setProperty('--scroll', (max > 0 ? clamp01(window.scrollY / max) : 0).toFixed(3))
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint)
    }

    collect()
    paint()
    const settle = window.setTimeout(() => {
      collect()
      schedule()
    }, 380)

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.clearTimeout(settle)
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [key])
}
