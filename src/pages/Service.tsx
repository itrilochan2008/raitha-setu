import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Clock3,
  IndianRupee,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Timer,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { MapView } from '../components/MapView'
import { Labeled, Sheet } from '../components/ui'
import {
  categories,
  defaultQty,
  districtById,
  districts,
  packageById,
  serviceById,
  timeSlots,
  todayISO,
  unitFieldLabel,
  unitSuffix,
} from '../lib/data'
import type { Package, Service } from '../lib/data'
import { inr, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { useStore } from '../lib/store'

type Mode = 'instant' | 'scheduled'

export function ServicePage({
  serviceId,
  packageId,
  district,
  navigate,
}: {
  serviceId?: string
  packageId?: string
  district: string
  navigate: Navigate
}) {
  const { t, l } = useI18n()
  const { priceOf } = useStore()
  const service = serviceId ? serviceById(serviceId) : undefined
  const pkg = packageId ? packageById(packageId) : undefined
  const [open, setOpen] = useState<Mode | null>(null)

  if (!service && !pkg) {
    return (
      <div className="page px-5 pt-10">
        <button onClick={() => navigate('services')} className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} /> {t('backToServices')}
        </button>
        <p className="mt-4 text-[13px] font-bold">{t('noResults')}</p>
      </div>
    )
  }

  const title = pkg ? pkg.name : service!.name
  const blurb = pkg ? pkg.blurb : service!.blurb
  const image = pkg ? pkg.image : categories.find((c) => c.id === service!.category)?.image ?? '/images/svc-tractor.jpg'
  const price = pkg ? pkg.price : priceOf(service!.id)
  const unit = service?.unit ?? 'acre'

  return (
    <div className="page" style={{ paddingBottom: 132 }}>
      <div className="relative h-[250px] overflow-hidden">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,20,11,.55)_0%,rgba(5,20,11,.05)_38%,rgba(241,250,236,.98)_100%)]" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-[max(14px,env(safe-area-inset-top))]">
          <button
            onClick={() => navigate('services')}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-[#0b5c33]/50 text-white backdrop-blur"
            aria-label={t('back')}
          >
            <ArrowLeft size={16} />
          </button>
          <span className="rounded-full border border-white/25 bg-[#0b5c33]/45 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.14em] text-lime backdrop-blur">
            {pkg ? t('packagesTitle') : l(categories.find((c) => c.id === service!.category)!.name)}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-5 px-5">
          <h1 className="display text-[27px] leading-[1.1] text-white">{l(title)}</h1>
          <p className="mt-1 max-w-[310px] text-[11.5px] leading-relaxed text-white/80">{l(blurb)}</p>
        </div>
      </div>

      <div className="px-5">
        <div className="-mt-3 flex items-stretch gap-2">
          <div className="card flex flex-1 items-center gap-2 p-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime/40 text-leaf-deep">
              <IndianRupee size={15} />
            </span>
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted">
                {pkg ? t('bookPackage') : t('todayRate')}
              </p>
              <p className="text-[16px] font-extrabold leading-tight text-ink">
                {inr(price)}
                <span className="ml-0.5 text-[10px] font-semibold text-muted">
                  {pkg ? '' : l(unitSuffix[unit])}
                </span>
              </p>
            </div>
          </div>
          <div className="card flex items-center gap-2 px-3 py-3">
            <ShieldCheck size={16} className="text-leaf" />
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted">OTP</p>
              <p className="text-[10.5px] font-extrabold text-ink">{t('verified')}</p>
            </div>
          </div>
        </div>

        {pkg ? (
          <div className="card mt-3 p-4">
            <div className="flex items-center gap-2">
              <BadgeCheck size={15} className="text-leaf" />
              <p className="text-[12px] font-extrabold text-ink">{l(pkg.badge)}</p>
              <span className="ml-auto pill pill-neutral">
                <CalendarDays size={10} /> {l(pkg.duration)}
              </span>
            </div>
            <p className="mt-2 text-[11px] font-bold text-leaf-deep">
              {pkg.acres} {t('acresCovered')}
            </p>
            <p className="eyebrow mt-3">{t('includes')}</p>
            <ul className="mt-1.5 grid grid-cols-1 gap-1.5">
              {pkg.includes.map((item) => (
                <li key={item.en} className="flex items-center gap-2 text-[11px] text-body">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[#e9f0d6] text-[8px] font-extrabold text-leaf-deep">
                    ✓
                  </span>
                  {l(item)}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="card mt-3 space-y-2.5 p-4">
            <Step n={1} title={t('bookInstant')} note={t('searchSub')} icon={<Sparkles size={13} />} />
            <Step n={2} title={t('otpStart')} note={t('otpStartNote')} icon={<ShieldCheck size={13} />} />
            <Step n={3} title={t('otpEnd')} note={t('paymentNote')} icon={<Timer size={13} />} />
          </div>
        )}

        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2.5">
          <Clock3 size={14} className="text-leaf" />
          <p className="text-[10.5px] font-semibold text-body">7:00 AM – 5:00 PM · {l(districtById(district).name)}</p>
          <span className="ml-auto pill pill-ok">{t('available')}</span>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[460px] -translate-x-1/2 border-t border-line bg-paper/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        {pkg ? (
          <button onClick={() => setOpen('scheduled')} className="btn btn-primary w-full">
            <CalendarDays size={15} /> {t('bookPackage')} · {inr(pkg.price)}
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setOpen('instant')} className="btn btn-lime">
              <Sparkles size={15} /> {t('bookInstant')}
            </button>
            <button onClick={() => setOpen('scheduled')} className="btn btn-primary">
              <CalendarDays size={15} /> {t('scheduleLater')}
            </button>
          </div>
        )}
        <p className="mt-1.5 text-center text-[9.5px] text-muted">{t('trustLine')}</p>
      </div>

      <BookingSheet
        open={open !== null}
        mode={open ?? 'scheduled'}
        service={service}
        pkg={pkg}
        district={district}
        onClose={() => setOpen(null)}
        onBooked={(orderId) => {
          setOpen(null)
          navigate('tracking', { orderId })
        }}
      />
    </div>
  )
}

function Step({ n, title, note, icon }: { n: number; title: string; note: string; icon: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-forest text-[9px] font-extrabold text-lime">
        {n}
      </span>
      <div>
        <p className="flex items-center gap-1.5 text-[11.5px] font-extrabold text-ink">
          {icon} {title}
        </p>
        <p className="mt-0.5 text-[10px] leading-snug text-muted">{note}</p>
      </div>
    </div>
  )
}

function BookingSheet({
  open,
  mode,
  service,
  pkg,
  district,
  onClose,
  onBooked,
}: {
  open: boolean
  mode: Mode
  service?: Service
  pkg?: Package
  district: string
  onClose: () => void
  onBooked: (orderId: string) => void
}) {
  const { t, l } = useI18n()
  const { user, priceOf, createOrder, state } = useStore()
  const unit = service?.unit ?? 'acre'
  const unitPrice = pkg ? pkg.price : service ? priceOf(service.id) : 0
  const [qty, setQty] = useState(service ? defaultQty(unit) : 1)
  const [date, setDate] = useState(todayISO())
  const [slot, setSlot] = useState(timeSlots[2])
  const [address, setAddress] = useState(user ? `${user.village}, ${districtById(district).villages[0]}` : '')
  const [districtId, setDistrictId] = useState(district)
  const [coords, setCoords] = useState<[number, number]>(districtById(district).center)
  const [gpsNote, setGpsNote] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setQty(service ? defaultQty(unit) : 1)
    setDate(todayISO())
    setSlot(timeSlots[2])
    setDistrictId(district)
    setCoords(districtById(district).center)
    setError('')
    setGpsNote('')
    setAddress(user ? `${user.village}, ${districtById(district).villages[0]}` : '')
  }, [open, district, service, unit, user])

  const amount = pkg ? pkg.price : unitPrice * Math.max(1, qty)

  const markers = useMemo(
    () => [
      { id: 'me', lat: coords[0], lng: coords[1], kind: 'me' as const, label: t('fieldAddress') },
      ...state.profiles
        .filter((p) => p.online)
        .map((p) => ({ id: p.userId, lat: p.lat, lng: p.lng, kind: 'partner' as const, label: p.name })),
    ],
    [coords, state.profiles, t],
  )

  function useGps() {
    if (!navigator.geolocation) {
      setGpsNote(t('gpsError'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next: [number, number] = [pos.coords.latitude, pos.coords.longitude]
        setCoords(next)
        setGpsNote(t('locationSet'))
      },
      () => setGpsNote(t('gpsError')),
      { timeout: 9000, maximumAge: 60000 },
    )
  }

  function submit() {
    setError('')
    const cleanPhone = (user?.phone ?? '').replace(/\D/g, '')
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError(t('errPhone'))
      return
    }
    if (address.trim().length < 5) {
      setError(t('fieldAddress'))
      return
    }
    const orderId = createOrder({
      serviceId: service?.id ?? 'rotavator',
      packageId: pkg?.id,
      mode,
      date: mode === 'instant' ? todayISO() : date,
      slot: mode === 'instant' ? t('instant') : slot,
      qty: pkg ? 1 : qty,
      address,
      district: districtId,
      lat: coords[0],
      lng: coords[1],
    })
    if (orderId) onBooked(orderId)
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={mode === 'instant' ? t('searchTitle') : t('detailsTitle')}
      subtitle={mode === 'instant' ? t('searchSub') : t('detailsSub')}
    >
      <div className="space-y-3">
        <div className="rounded-2xl border border-line bg-white p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="eyebrow">{pkg ? t('packagesTitle') : t('serviceSummary')}</p>
              <p className="text-[12.5px] font-extrabold text-ink">{l(pkg ? pkg.name : service!.name)}</p>
            </div>
            <span className={`pill ${mode === 'instant' ? 'pill-warn' : 'pill-blue'}`}>
              {mode === 'instant' ? t('instant') : t('scheduled')}
            </span>
          </div>
          {mode === 'instant' ? (
            <p className="mt-1.5 flex items-center gap-1.5 text-[10.5px] font-semibold text-leaf-deep">
              <Sparkles size={12} /> {t('searchSub')}
            </p>
          ) : (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Labeled label={t('date')}>
                <input
                  type="date"
                  className="field"
                  value={date}
                  min={todayISO()}
                  onChange={(e) => setDate(e.target.value)}
                />
              </Labeled>
              <Labeled label={t('timeSlot')}>
                <select className="field" value={slot} onChange={(e) => setSlot(e.target.value)}>
                  {timeSlots.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Labeled>
            </div>
          )}
        </div>

        {!pkg ? (
          <div className="flex items-center justify-between rounded-2xl border border-line bg-white px-3 py-2.5">
            <div>
              <p className="field-label !mb-0">{l(unitFieldLabel[unit])}</p>
              <p className="text-[10px] text-muted">
                {inr(unitPrice)} {l(unitSuffix[unit])}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-8 w-8 place-items-center rounded-full border border-line bg-paper text-[16px] font-bold text-ink"
                aria-label="minus"
              >
                −
              </button>
              <span className="w-8 text-center text-[15px] font-extrabold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="grid h-8 w-8 place-items-center rounded-full bg-leaf text-[16px] font-bold text-white"
                aria-label="plus"
              >
                +
              </button>
            </div>
          </div>
        ) : null}

        <Labeled label={t('fieldAddress')}>
          <textarea
            className="field min-h-[62px] resize-none"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={t('addressPlaceholder')}
          />
        </Labeled>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="field-label !mb-0">{t('fieldLocation')}</span>
            <button onClick={useGps} className="chip !py-1 text-[10px]">
              <Navigation size={11} /> {t('useGps')}
            </button>
          </div>
          <MapView
            center={coords}
            markers={markers}
            height={160}
            zoom={12}
            onPick={(lat, lng) => {
              setCoords([lat, lng])
              setGpsNote(t('locationSet'))
            }}
          />
          <div className="mt-1.5 flex items-center justify-between">
            <p className="text-[9.5px] text-muted">{gpsNote || t('mapHint')}</p>
            <p className="flex items-center gap-1 text-[9.5px] font-bold text-leaf-deep">
              <MapPin size={10} /> {coords[0].toFixed(4)}, {coords[1].toFixed(4)}
            </p>
          </div>
          <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
            {districts.map((d) => (
              <button
                key={d.id}
                className="chip !py-1 text-[10px]"
                data-on={districtId === d.id}
                onClick={() => {
                  setDistrictId(d.id)
                  setCoords(d.center)
                }}
              >
                {l(d.name)}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-muted">{t('serviceCharge')}</span>
            <span className="text-[11.5px] font-bold text-ink">
              {inr(unitPrice)}
              {pkg ? '' : ` × ${qty}`}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between border-t border-dashed border-line pt-1.5">
            <span className="text-[12px] font-extrabold text-ink">{t('total')}</span>
            <span className="text-[17px] font-extrabold text-leaf-deep">{inr(amount)}</span>
          </div>
          <p className="mt-1 text-[9px] leading-snug text-muted">{t('platformFee')}</p>
        </div>

        {error ? (
          <p className="rounded-xl border border-[#f1c9c2] bg-[#fbeae6] px-3 py-2 text-[11px] font-semibold text-[#a42c1e]">
            {error}
          </p>
        ) : null}

        <button onClick={submit} className="btn btn-primary w-full">
          {mode === 'instant' ? (
            <>
              <Sparkles size={15} /> {t('findOperator')}
            </>
          ) : (
            <>
              <BadgeCheck size={15} /> {t('confirmBooking')}
            </>
          )}
        </button>
        <div className="flex items-center justify-center gap-1.5 pb-1 text-[9.5px] text-muted">
          <ShieldCheck size={10} /> {t('secureNote')}
        </div>
      </div>
    </Sheet>
  )
}
