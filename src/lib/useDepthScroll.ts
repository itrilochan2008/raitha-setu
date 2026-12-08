import { useEffect } from 'react'

/**
 * Scroll depth engine — deliberately cheap.
 *
 * One throttled frame (~30fps) computes how far each nearby card has risen
 * through the viewport and writes a single `--d` value. Reads happen in their
 * own pass so the browser never has to re-layout mid-loop, tiny changes are
 * skipped, and only elements near the viewport are touched.
 */
function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value
}

export function useDepthScroll(key: unknown) {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let trail = 0
    let lastPaint = 0
    let lastScroll = -1
    let items: HTMLElement[] = []

    const collect = () => {
      items = Array.from(document.querySelectorAll<HTMLElement>('.card, .hero-3d, [data-depth]'))
        .filter((el) => !el.closest('.sheet, .bottom-nav, .tab-overlay, .intro, .fixed'))
        .slice(0, 60)
    }

    const paint = () => {
      frame = 0
      const vh = window.innerHeight

      // Pass 1: read all geometry first (one layout, no interleaved writes).
      const near: Array<{ el: HTMLElement; top: number }> = []
      for (const el of items) {
        const rect = el.getBoundingClientRect()
        if (rect.bottom < -120 || rect.top > vh + 120) continue
        near.push({ el, top: rect.top })
      }

      // Pass 2: write only what actually moved enough to notice.
      for (const { el, top } of near) {
        const next = clamp01((vh - top) / (vh * 0.94))
        const previous = el.dataset.d === undefined ? 1 : Number(el.dataset.d)
        if (Math.abs(next - previous) < 0.015) continue
        const value = next.toFixed(3)
        el.dataset.d = value
        el.style.setProperty('--d', value)
      }

      const max = document.documentElement.scrollHeight - vh
      const scroll = max > 0 ? clamp01(window.scrollY / max) : 0
      if (Math.abs(scroll - lastScroll) > 0.006) {
        lastScroll = scroll
        document.documentElement.style.setProperty('--scroll', scroll.toFixed(3))
      }
    }

    const step = (time: number) => {
      // Cap the work at ~30fps; a trailing tick catches the end of a fling.
      if (time - lastPaint < 32) {
        frame = 0
        window.clearTimeout(trail)
        trail = window.setTimeout(() => {
          if (!frame) frame = window.requestAnimationFrame(step)
        }, 34)
        return
      }
      lastPaint = time
      paint()
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(step)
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
      window.clearTimeout(trail)
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [key])
}
