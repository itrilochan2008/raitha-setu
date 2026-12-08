import { useEffect } from 'react'

import { useI18n } from '../lib/i18n'
import { Logo } from './ui'

/** Five-second opening: a real tractor in a paddy field — reveal, push in, light sweep, engine rumble, iris to the wheel. */
export function Intro({ onDone }: { onDone: () => void }) {
  const { t } = useI18n()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone()
      return
    }
    const timer = window.setTimeout(onDone, 5000)
    return () => window.clearTimeout(timer)
  }, [onDone])

  return (
    <div className="intro intro-fade" onClick={onDone} role="presentation">
      <div className="intro-stage">
        <img
          className="intro-photo"
          src="/images/intro-tractor.jpg"
          alt=""
          draggable={false}
          fetchPriority="high"
        />
        <div className="intro-glow" />
        <div className="intro-sweep" />
        <div className="intro-vignette" />
        <div className="intro-dust" />
      </div>

      <div className="intro-iris" />

      <div className="intro-top absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-[max(22px,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2.5">
          <Logo size={42} />
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-lime/90">Raitha Setu</p>
            <p className="text-[13px] font-bold text-white/90">ರೈತ ಸೇತು</p>
          </div>
        </div>
        <span className="rounded-full border border-white/25 bg-[#0b5c33]/45 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
          Karnataka
        </span>
      </div>

      <div className="intro-bottom absolute inset-x-0 bottom-0 px-6 pb-[max(34px,env(safe-area-inset-bottom))]">
        <div className="mb-3 h-[2px] w-10 rounded-full bg-lime" />
        <h1 className="display text-[30px] leading-[1.08] text-white">
          {t('appName')}
          <span className="mt-1 block text-[13px] font-semibold uppercase tracking-[0.3em] text-lime/90">
            Book the machine. Grow the field.
          </span>
        </h1>
        <p className="mt-3 max-w-[280px] text-[12px] leading-relaxed text-white/70">{t('appTag')}</p>
        <p className="intro-skip mt-5 text-[9px] font-bold uppercase tracking-[0.3em] text-white/45">
          Tap to skip
        </p>
      </div>

      <div className="intro-rail">
        <span />
      </div>
    </div>
  )
}
