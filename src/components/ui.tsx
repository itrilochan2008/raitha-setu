import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEffect } from 'react'

import { useI18n } from '../lib/i18n'
import type { OrderStatus } from '../lib/store'

export function Sheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean
  onClose: () => void
  title?: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  if (!open) return null
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div className="sheet-grab" />
        <div className="flex items-start justify-between gap-3 px-5 pb-2 pt-2">
          <div>
            {title ? <h2 className="text-[18px] font-extrabold leading-tight">{title}</h2> : null}
            {subtitle ? <p className="small-note mt-1 pr-6">{subtitle}</p> : null}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 flex-none place-items-center rounded-full border border-line bg-white text-body"
          >
            <X size={15} />
          </button>
        </div>
        <div className="px-5 pb-3">{children}</div>
        {footer ? (
          <div className="sticky bottom-0 border-t border-line bg-paper/95 px-5 pb-4 pt-3 backdrop-blur">{footer}</div>
        ) : null}
      </div>
    </>
  )
}

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <div
      className="relative grid flex-none place-items-center overflow-hidden rounded-[13px] text-white shadow-[0_10px_22px_-12px_rgba(12,45,25,0.9)]"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(155deg,#5cc17a 0%,#237b45 55%,#11502c 100%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.45), inset 0 -6px 12px rgba(0,0,0,.28)',
      }}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" width={size * 0.66} height={size * 0.66} fill="none">
        <path d="M6 20h20v4H6z" fill="#eafbe2" opacity=".9" />
        <path d="M9 20V14h8l3 6" fill="#eafbe2" />
        <circle cx="11" cy="24" r="3.4" fill="#0d2f1c" stroke="#eafbe2" strokeWidth="1.6" />
        <circle cx="23" cy="24" r="2.6" fill="#0d2f1c" stroke="#eafbe2" strokeWidth="1.6" />
        <path d="M19 9c3-3 6-2 7-2 0 2 0 6-4 8" stroke="#c8f08a" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useI18n()
  return (
    <div className={`flex rounded-full border border-line bg-white/90 p-1 ${compact ? 'gap-0.5' : 'gap-1'}`}>
      <button
        onClick={() => setLang('en')}
        data-on={lang === 'en'}
        className={`rounded-full px-2.5 py-1 text-[10.5px] font-extrabold ${lang === 'en' ? 'bg-forest text-white' : 'text-muted'}`}
      >
        EN
      </button>
      <button
        onClick={() => setLang('kn')}
        data-on={lang === 'kn'}
        className={`rounded-full px-2.5 py-1 text-[10.5px] font-extrabold ${lang === 'kn' ? 'bg-forest text-white' : 'text-muted'}`}
      >
        ಕನ್ನಡ
      </button>
    </div>
  )
}

export function TractorLoader({ label, small = false }: { label?: string; small?: boolean }) {
  const { t } = useI18n()
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      <svg viewBox="0 0 120 72" width={small ? 74 : 112} height={small ? 45 : 68} aria-hidden>
        <defs>
          <linearGradient id="tl-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#41a35f" />
            <stop offset="1" stopColor="#176b3a" />
          </linearGradient>
        </defs>
        <ellipse cx="60" cy="66" rx="48" ry="4" fill="#0d2117" opacity=".1" />
        <rect x="16" y="38" width="52" height="18" rx="4" fill="url(#tl-body)" />
        <path d="M42 38V22h16l8 16" fill="url(#tl-body)" />
        <rect x="46" y="25" width="10" height="9" rx="2" fill="#cfead6" opacity=".85" />
        <rect x="6" y="34" width="12" height="6" rx="2" fill="#123f26" />
        <circle cx="36" cy="55" r="12" fill="#12251a" />
        <g className="wheel-spin" style={{ transformOrigin: '36px 55px' }}>
          <circle cx="36" cy="55" r="7.5" fill="#9fbb8f" />
          <path d="M36 47v16M30 51.5l12 7M42 51.5l-12 7" stroke="#12251a" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <circle cx="76" cy="58" r="8" fill="#12251a" />
        <g className="wheel-spin" style={{ transformOrigin: '76px 58px', animationDuration: '.8s' }}>
          <circle cx="76" cy="58" r="5" fill="#9fbb8f" />
          <path d="M76 53v10M71.5 55.5l9 5M80.5 55.5l-9 5" stroke="#12251a" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </svg>
      <p className="small-note font-semibold">{label ?? t('loading')}</p>
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-leaf/70 pulse-soft"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </div>
  )
}

export function StatusPill({ status }: { status: OrderStatus }) {
  const { t } = useI18n()
  const map: Record<OrderStatus, { label: string; cls: string }> = {
    searching: { label: t('statusSearching'), cls: 'pill-blue' },
    requested: { label: t('statusRequested'), cls: 'pill-warn' },
    accepted: { label: t('statusAccepted'), cls: 'pill-warn' },
    arrived: { label: t('statusArrived'), cls: 'pill-blue' },
    working: { label: t('statusWorking'), cls: 'pill-blue' },
    completed: { label: t('statusCompleted'), cls: 'pill-ok' },
    cancelled: { label: t('statusCancelled'), cls: 'pill-bad' },
  }
  const item = map[status]
  return <span className={`pill ${item.cls}`}>{item.label}</span>
}

export function OrderTimeline({ status }: { status: OrderStatus }) {
  const { t } = useI18n()
  const steps = [t('statusRequested'), t('statusAccepted'), t('statusArrived'), t('statusWorking'), t('statusCompleted')]
  const order: OrderStatus[] = ['requested', 'accepted', 'arrived', 'working', 'completed']
  const index = order.indexOf(status === 'searching' ? 'requested' : status)
  return (
    <ol className="mt-3 space-y-2">
      {steps.map((label, i) => {
        const done = index > i || status === 'completed'
        const active = index === i && status !== 'completed'
        return (
          <li key={label} className="flex items-center gap-2.5">
            <span
              className={`grid h-5 w-5 flex-none place-items-center rounded-full text-[9px] font-extrabold ${
                done ? 'bg-leaf text-white' : active ? 'bg-lime text-forest ring-2 ring-leaf/30' : 'bg-wash text-muted'
              }`}
            >
              {done ? '✓' : i + 1}
            </span>
            <span className={`text-[12px] ${done || active ? 'font-bold text-ink' : 'text-muted'}`}>{label}</span>
            {active ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-leaf pulse-soft" /> : null}
          </li>
        )
      })}
    </ol>
  )
}

export function OtpCode({ label, code, note }: { label: string; code: string; note: string }) {
  return (
    <div className="rounded-2xl border border-leaf/25 bg-[#f1f9e8] p-3">
      <div className="flex items-center justify-between">
        <p className="eyebrow text-leaf-deep">{label}</p>
        <span className="flex gap-1">
          {code.split('').map((d, i) => (
            <span
              key={i}
              className="grid h-7 w-6 place-items-center rounded-md border border-leaf/25 bg-white text-[14px] font-extrabold text-ink shadow-sm"
            >
              {d}
            </span>
          ))}
        </span>
      </div>
      <p className="mt-1.5 text-[11px] leading-snug text-body/80">{note}</p>
    </div>
  )
}

export function EmptyState({ title, note, icon }: { title: string; note?: string; icon?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-2 px-5 py-7 text-center">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-wash text-leaf">{icon}</div>
      <p className="text-[13.5px] font-extrabold text-ink">{title}</p>
      {note ? <p className="small-note max-w-[240px] leading-relaxed">{note}</p> : null}
    </div>
  )
}

export function Labeled({
  label,
  error,
  children,
  hint,
}: {
  label: string
  error?: string
  children: ReactNode
  hint?: string
}) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      {children}
      {error ? <span className="field-error">{error}</span> : null}
      {hint ? <span className="small-note mt-1 block">{hint}</span> : null}
    </label>
  )
}

export function SectionHead({
  title,
  sub,
  action,
}: {
  title: string
  sub?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <h2 className="section-title">{title}</h2>
        {sub ? <p className="small-note mt-0.5">{sub}</p> : null}
      </div>
      {action}
    </div>
  )
}

export function WhatsAppFab() {
  const { t } = useI18n()
  return (
    <a
      href="https://chat.whatsapp.com/B7HULDupfib4HJDaCtQDYC"
      target="_blank"
      rel="noreferrer"
      className="wa-fab"
      aria-label={t('community')}
      title={t('community')}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.13-.42-2.15-1.33-.8-.71-1.33-1.58-1.48-1.88-.15-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.67-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.25-4.36c0-4.53 3.69-8.22 8.23-8.22 2.2 0 4.26.86 5.81 2.41a8.17 8.17 0 0 1 2.41 5.82c0 4.54-3.69 8.21-8.23 8.21z" />
      </svg>
    </a>
  )
}
