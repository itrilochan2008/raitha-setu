import {
  BadgeCheck,
  BellRing,
  CalendarDays,
  Check,
  Clock3,
  IndianRupee,
  MapPin,
  Navigation,
  Phone,
  Power,
  Settings2,
  Tractor,
  Users,
  WifiOff,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { EmptyState, LangSwitch, Logo, SectionHead, Sheet, StatusPill } from '../components/ui'
import { categories, categoryOf, districtById, districts, haversineKm, serviceById } from '../lib/data'
import type { CategoryId } from '../lib/data'
import { formatDate, inr, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { useStore } from '../lib/store'
import type { Order } from '../lib/store'

export function OperatorPage({ navigate }: { navigate: Navigate }) {
  const { t, l, lang } = useI18n()
  const {
    user,
    profile,
    state,
    setOnlineStatus,
    acceptOrder,
    declineOrder,
    markArrived,
    verifyStart,
    verifyEnd,
    operatorStats,
    notify,
  } = useStore()
  const [setupOpen, setSetupOpen] = useState(false)
  const [, setTick] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setTick((v) => v + 1), 1000)
    return () => window.clearInterval(id)
  }, [])

  if (!user || !profile) {
    return (
      <div className="page px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <EmptyState title={t('operatorTitle')} note={t('roleProviderSub')} icon={<Users size={20} />} />
        <button onClick={() => navigate('profile')} className="btn btn-primary mt-4 w-full">
          {t('profileTitle')}
        </button>
      </div>
    )
  }

  const stats = operatorStats(profile.userId)
  const radius = profile.radiusKm
  const now = Date.now()

  const incoming = state.orders
    .filter((order) => {
      if (order.status !== 'searching') return false
      if (order.operatorId) return false
      if (order.declinedBy.includes(profile.userId)) return false
      if (!profile.categories.includes(categoryOf(order.serviceId) as CategoryId)) return false
      const dist = haversineKm([profile.lat, profile.lng], [order.lat, order.lng])
      return dist <= radius && now - order.createdAt < 180000
    })
    .slice(0, 2)

  const available = state.orders.filter((order) => {
    if (order.status !== 'requested') return false
    if (order.operatorId) return false
    if (order.declinedBy.includes(profile.userId)) return false
    if (!profile.categories.includes(categoryOf(order.serviceId) as CategoryId)) return false
    return haversineKm([profile.lat, profile.lng], [order.lat, order.lng]) <= radius
  })

  const active = state.orders.filter(
    (order) => order.operatorId === profile.userId && ['accepted', 'arrived', 'working'].includes(order.status),
  )
  const completed = state.orders.filter(
    (order) => order.operatorId === profile.userId && order.status === 'completed',
  )

  function toggleOnline() {
    if (!profile) return
    if (!profile.online && profile.categories.length === 0) {
      notify(t('selectServiceFirst'))
      setSetupOpen(true)
      return
    }
    setOnlineStatus(!profile.online)
    notify(profile.online ? t('goOffline') : t('goOnline'))
  }

  return (
    <div className="page">
      <header className="px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <Logo size={40} />
            <div>
              <p className="eyebrow">{t('operator')}</p>
              <p className="text-[15px] font-extrabold leading-tight text-ink">{t('operatorTitle')}</p>
            </div>
          </div>
          <LangSwitch />
        </div>

        <button
          onClick={toggleOnline}
          className="mt-3 flex w-full items-center gap-3 rounded-[22px] border p-3.5 text-left transition"
          style={{
            borderColor: profile.online ? 'rgba(75,139,63,.45)' : 'var(--color-line)',
            background: profile.online
              ? 'linear-gradient(135deg,#f5efdd,#dfe6c0)'
              : 'rgba(255,255,255,.92)',
            boxShadow: profile.online ? '0 22px 40px -26px rgba(90,106,52,.65)' : 'var(--shadow-card)',
          }}
        >
          <span
            className={`grid h-11 w-11 flex-none place-items-center rounded-2xl ${
              profile.online ? 'bg-white text-leaf-deep' : 'bg-wash text-leaf-deep'
            }`}
          >
            {profile.online ? <Power size={20} /> : <WifiOff size={19} />}
          </span>
          <span className="min-w-0 flex-1">
            <span
              className="block text-[9px] font-extrabold uppercase tracking-[0.14em]"
              style={{ color: profile.online ? 'var(--color-leaf-deep)' : 'var(--color-muted)' }}
            >
              {profile.online ? t('online') : t('offline')}
            </span>
            <span
              className="mt-0.5 block text-[11px] font-semibold leading-snug"
              style={{ color: profile.online ? 'var(--color-body)' : 'var(--color-body)' }}
            >
              {profile.online ? t('onlineNowLabel') : t('offlineNowLabel')}
            </span>
          </span>
          <span className="toggle" data-on={profile.online} />
        </button>

        <div className="mt-2.5 grid grid-cols-3 gap-2">
          <MiniStat icon={<Tractor size={12} />} label={t('completedJobs')} value={String(stats.completed)} />
          <MiniStat icon={<IndianRupee size={12} />} label={t('earnings')} value={inr(stats.earned)} />
          <MiniStat icon={<BellRing size={12} />} label={t('activeJobsCount')} value={String(stats.active)} />
        </div>
      </header>

      <section className="px-5 pt-4">
        <div className="flex items-center gap-2 rounded-2xl border border-line bg-white p-3">
          <div className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-linear-to-b from-[#5da049] to-[#356b2c] text-[13px] font-extrabold text-white">
            {profile.name.slice(0, 1)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-[12.5px] font-extrabold text-ink">{profile.name}</p>
              {stats.completed === 0 ? (
                <span className="pill pill-neutral">{t('newPartner')}</span>
              ) : (
                <BadgeCheck size={12} className="text-leaf" />
              )}
            </div>
            <p className="truncate text-[10px] text-muted">
              {profile.machine || profile.village} · {l(districtById(profile.district).name)}
            </p>
          </div>
          <button
            onClick={() => setSetupOpen(true)}
            className="grid h-8 w-8 flex-none place-items-center rounded-full border border-line text-body"
            aria-label={t('operatorDetails')}
          >
            <Settings2 size={14} />
          </button>
        </div>
        <p className="mt-1.5 text-center text-[9px] text-muted">{t('noFake')}</p>
      </section>

      {profile.online ? (
        <section className="px-5 pt-5">
          <SectionHead
            title={t('incomingTitle')}
            sub={t('incomingSub')}
            action={incoming.length ? <span className="pill pill-bad">● LIVE</span> : null}
          />
          {incoming.length === 0 ? (
            <div className="card flex items-center gap-3 p-3.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-wash text-leaf-deep">
                <BellRing size={16} className="ring-bell" />
              </span>
              <p className="text-[11px] font-semibold text-body">{t('noIncoming')}</p>
              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-leaf pulse-soft" />
            </div>
          ) : (
            <div className="space-y-2.5">
              {incoming.map((order) => (
                <InstantCard
                  key={order.id}
                  order={order}
                  profileLat={profile.lat}
                  profileLng={profile.lng}
                  onAccept={() => {
                    if (acceptOrder(order.id)) notify(t('jobAccepted'))
                  }}
                  onDecline={() => declineOrder(order.id)}
                  navigate={navigate}
                />
              ))}
            </div>
          )}
        </section>
      ) : null}

      <section className="px-5 pt-5">
        <SectionHead title={t('availableWork')} sub={`${radius} km · ${profile.online ? t('online') : t('offline')}`} />
        {!profile.online ? (
          <div className="card flex items-center gap-2.5 p-3.5">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-wash text-leaf-deep">
              <Power size={16} />
            </span>
            <p className="text-[11px] font-semibold leading-snug text-body">{t('goOnlineForWork')}</p>
            <button onClick={toggleOnline} className="btn btn-sm btn-primary ml-auto flex-none !text-[10.5px]">
              {t('goOnline')}
            </button>
          </div>
        ) : available.length === 0 ? (
          <div className="card px-4 py-3">
            <p className="text-[11px] font-semibold text-muted">{t('noAvailable')}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {available.map((order) => (
              <ScheduledCard
                key={order.id}
                order={order}
                lat={profile.lat}
                lng={profile.lng}
                onAccept={() => {
                  if (acceptOrder(order.id)) notify(t('jobAccepted'))
                }}
                onDecline={() => declineOrder(order.id)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="px-5 pt-5">
        <SectionHead title={t('myActiveJobs')} sub={stats.active ? String(stats.active) : undefined} />
        {active.length === 0 ? (
          <div className="card px-4 py-3">
            <p className="text-[11px] font-semibold text-muted">{t('noActive')}</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {active.map((order) => (
              <ActiveJob
                key={order.id}
                order={order}
                onArrived={() => {
                  markArrived(order.id)
                  notify(t('statusArrived'))
                }}
                onStart={(code) => {
                  const ok = verifyStart(order.id, code)
                  if (ok) notify(t('started'))
                  return ok
                }}
                onFinish={(code) => {
                  const ok = verifyEnd(order.id, code)
                  if (ok) notify(t('jobCompleted'))
                  return ok
                }}
              />
            ))}
          </div>
        )}
      </section>

      <section className="px-5 pt-5">
        <SectionHead title={t('completedJobs')} sub={`${inr(stats.earned)} · ${t('perJobEarning')}`} />
        {completed.length === 0 ? (
          <div className="card px-4 py-3">
            <p className="text-[11px] font-semibold text-muted">{t('noFake')}</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {completed.map((order) => {
              const service = serviceById(order.serviceId)
              return (
                <div key={order.id} className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e9f0d6] text-leaf-deep">
                    <Check size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-extrabold text-ink">{service ? l(service.name) : order.serviceId}</p>
                    <p className="text-[9.5px] text-muted">
                      {order.completedAt ? formatDate(new Date(order.completedAt).toISOString(), lang) : ''} · {order.customerName}
                    </p>
                  </div>
                  <p className="text-[11.5px] font-extrabold text-leaf-deep">{inr(Math.round(order.amount * 0.92))}</p>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section className="px-5 pt-4">
        <button onClick={() => setSetupOpen(true)} className="btn btn-ghost w-full">
          <Settings2 size={14} /> {t('operatorDetails')}
        </button>
      </section>

      <SetupSheet open={setupOpen} onClose={() => setSetupOpen(false)} />
    </div>
  )
}

function MiniStat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white px-2.5 py-2">
      <p className="flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-[0.08em] text-muted">
        {icon} {label}
      </p>
      <p className="mt-0.5 truncate text-[13px] font-extrabold text-ink">{value}</p>
    </div>
  )
}

function InstantCard({
  order,
  profileLat,
  profileLng,
  onAccept,
  onDecline,
  navigate,
}: {
  order: Order
  profileLat: number
  profileLng: number
  onAccept: () => void
  onDecline: () => void
  navigate: Navigate
}) {
  const { t } = useI18n()
  const seconds = Math.max(0, 180 - Math.floor((Date.now() - order.createdAt) / 1000))
  const km = haversineKm([profileLat, profileLng], [order.lat, order.lng])
  return (
    <div className="card border-ink bg-[#fff4d9] p-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#8f5b00]">
          <BellRing size={11} className="ring-bell" /> {t('incomingTitle')}
        </span>
        <span className="pill pill-warn">{t('expires')} {seconds}s</span>
      </div>
      <div className="mt-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-extrabold text-ink">{order.customerName}</p>
          <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-muted">{order.address}</p>
          <p className="mt-1 flex items-center gap-2 text-[9.5px] font-bold text-leaf-deep">
            <span className="flex items-center gap-0.5"><MapPin size={9} /> {km.toFixed(1)} {t('kmAway')}</span>
            <span className="flex items-center gap-0.5"><Clock3 size={9} /> {t('instant')}</span>
          </p>
        </div>
        <p className="flex-none text-[16px] font-extrabold text-ink">{inr(order.amount)}</p>
      </div>
      <div className="mt-2.5 flex gap-2">
        <button onClick={onDecline} className="btn btn-sm btn-ghost flex-1 !text-[11px]">
          <X size={12} /> {t('decline')}
        </button>
        <button onClick={onAccept} className="btn btn-sm btn-primary flex-1 !text-[11px]">
          <Check size={12} /> {t('accept')}
        </button>
      </div>
      <button onClick={() => navigate('tracking', { orderId: order.id })} className="mt-1 w-full text-center text-[8.5px] font-semibold text-muted">
        {t('orderId')} {order.id}
      </button>
    </div>
  )
}

function ScheduledCard({
  order,
  lat,
  lng,
  onAccept,
  onDecline,
}: {
  order: Order
  lat: number
  lng: number
  onAccept: () => void
  onDecline: () => void
}) {
  const { t, lang } = useI18n()
  const km = haversineKm([lat, lng], [order.lat, order.lng])
  return (
    <div className="card flex items-center gap-2.5 p-3">
      <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-[#e9f0d6] text-leaf-deep">
        <CalendarDays size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11.5px] font-extrabold text-ink">{order.customerName}</p>
        <p className="truncate text-[9.5px] text-muted">
          {formatDate(order.date, lang)} · {order.slot} · {km.toFixed(1)} {t('kmAway')}
        </p>
      </div>
      <div className="text-right">
        <p className="text-[12px] font-extrabold text-ink">{inr(order.amount)}</p>
        <div className="mt-1 flex gap-1">
          <button onClick={onDecline} className="rounded-lg border border-line px-1.5 py-0.5 text-[9px] font-bold text-muted">
            {t('decline')}
          </button>
          <button onClick={onAccept} className="rounded-lg bg-leaf px-1.5 py-0.5 text-[9px] font-bold text-white">
            {t('accept')}
          </button>
        </div>
      </div>
    </div>
  )
}

function ActiveJob({
  order,
  onArrived,
  onStart,
  onFinish,
}: {
  order: Order
  onArrived: () => void
  onStart: (code: string) => boolean
  onFinish: (code: string) => boolean
}) {
  const { t } = useI18n()
  const phone = order.customerPhone.replace(/\s/g, '')
  return (
    <div className="card p-3.5">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted">{order.id}</p>
        <StatusPill status={order.status} />
      </div>
      <div className="mt-1.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-extrabold text-ink">{order.customerName}</p>
          <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-muted">{order.address}</p>
          <p className="mt-1 text-[9.5px] font-semibold text-leaf-deep">
            {order.slot} · {order.qty} · {inr(order.amount)}
          </p>
        </div>
        <a
          href={`tel:${phone}`}
          className="grid h-8 w-8 flex-none place-items-center rounded-full bg-leaf text-white"
          aria-label={t('callPartner')}
        >
          <Phone size={13} />
        </a>
      </div>

      {order.status === 'accepted' ? (
        <button onClick={onArrived} className="btn btn-primary mt-2.5 w-full !py-2 !text-[11.5px]">
          <MapPin size={13} /> {t('arrivedBtn')}
        </button>
      ) : null}

      {order.status === 'arrived' ? (
        <OtpAction
          label={t('enterStartOtp')}
          cta={t('verifyStart')}
          onVerify={onStart}
        />
      ) : null}

      {order.status === 'working' ? (
        <OtpAction
          label={t('enterEndOtp')}
          cta={t('finishJob')}
          onVerify={onFinish}
        />
      ) : null}
    </div>
  )
}

function OtpAction({ label, cta, onVerify }: { label: string; cta: string; onVerify: (code: string) => boolean }) {
  const { t } = useI18n()
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  return (
    <div className="mt-2.5">
      <div className="flex gap-2">
        <input
          className="field !py-2 text-center !text-[15px] font-extrabold tracking-[0.4em]"
          inputMode="numeric"
          maxLength={4}
          value={code}
          placeholder="••••"
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, '').slice(0, 4))
            setError(false)
          }}
          aria-label={label}
        />
        <button
          onClick={() => {
            if (code.length < 4) {
              setError(true)
              return
            }
            const ok = onVerify(code)
            if (!ok) setError(true)
            else setCode('')
          }}
          className="btn btn-primary flex-none !px-3 !text-[11px]"
        >
          {cta}
        </button>
      </div>
      <p className={`mt-1 text-[9.5px] ${error ? 'font-bold text-[#a42c1e]' : 'text-muted'}`}>
        {error ? t('invalidOtp') : label}
      </p>
    </div>
  )
}

function SetupSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, l, lang } = useI18n()
  const { profile, updateOperator, notify, state } = useStore()
  const [machine, setMachine] = useState('')
  const [village, setVillage] = useState('')
  const [district, setDistrict] = useState('mandya')
  const [radius, setRadius] = useState(25)
  const [picked, setPicked] = useState<CategoryId[]>([])
  const [coords, setCoords] = useState<[number, number]>([12.5223, 76.8951])
  const [gpsNote, setGpsNote] = useState('')

  useEffect(() => {
    if (!open || !profile) return
    setMachine(profile.machine)
    setVillage(profile.village)
    setDistrict(profile.district)
    setRadius(profile.radiusKm)
    setPicked(profile.categories)
    setCoords([profile.lat, profile.lng])
    setGpsNote('')
  }, [open, profile])

  if (!profile) return null

  function toggleCategory(id: CategoryId) {
    setPicked((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]))
  }

  function useGps() {
    if (!navigator.geolocation) {
      setGpsNote(t('gpsError'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords([pos.coords.latitude, pos.coords.longitude])
        setGpsNote(t('locationSet'))
      },
      () => setGpsNote(t('gpsError')),
      { timeout: 9000, maximumAge: 60000 },
    )
  }

  return (
    <Sheet open={open} onClose={onClose} title={t('operatorDetails')} subtitle={t('perJobEarning')}>
      <div className="space-y-3">
        <div className="rounded-2xl border border-line bg-white p-3">
          <p className="field-label">{t('operatorServices')}</p>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => toggleCategory(category.id)}
                className="chip !py-1.5 text-[10px]"
                data-on={picked.includes(category.id)}
              >
                {l(category.name)}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="field-label">{t('machineName')}</span>
          <input
            className="field"
            value={machine}
            onChange={(e) => setMachine(e.target.value)}
            placeholder="Mahindra 575 DI · rotavator"
          />
        </label>

        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="field-label">{t('village')}</span>
            <input className="field" value={village} onChange={(e) => setVillage(e.target.value)} />
          </label>
          <label className="block">
            <span className="field-label">{t('district')}</span>
            <select
              className="field"
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value)
                const d = districts.find((item) => item.id === e.target.value)
                if (d) setCoords(d.center)
              }}
            >
              {districts.map((d) => (
                <option key={d.id} value={d.id}>
                  {l(d.name)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="rounded-2xl border border-line bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="field-label !mb-0">{t('workRadius')}</span>
            <span className="text-[11px] font-extrabold text-leaf-deep">{radius} km</span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="mt-2 w-full accent-[#1f7a43]"
          />
          <div className="mt-1 flex items-center justify-between">
            <button onClick={useGps} className="chip !py-1 text-[9.5px]">
              <Navigation size={10} /> {t('useGps')}
            </button>
            <span className="text-[9px] text-muted">
              {gpsNote || `${coords[0].toFixed(3)}, ${coords[1].toFixed(3)}`}
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            if (picked.length === 0) {
              notify(t('selectServiceFirst'))
              return
            }
            updateOperator({
              categories: picked,
              machine,
              village,
              district,
              radiusKm: radius,
              lat: coords[0],
              lng: coords[1],
            })
            onClose()
          }}
          className="btn btn-primary w-full"
        >
          <Check size={15} /> {t('saveServices')}
        </button>
        <p className="text-center text-[9px] text-muted">
          {l(districtById(district).name)} · {formatDate(new Date().toISOString(), lang)} ·{' '}
          {state.profiles.filter((p) => p.online).length} {t('operatorsOnline').toLowerCase()}
        </p>
      </div>
    </Sheet>
  )
}
