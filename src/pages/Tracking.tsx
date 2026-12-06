import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Clock3,
  IndianRupee,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Tractor,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { MapView } from '../components/MapView'
import { EmptyState, OrderTimeline, OtpCode, StatusPill, TractorLoader } from '../components/ui'
import { demoPartners, districtById, haversineKm, packageById, serviceById } from '../lib/data'
import { formatDate, inr, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { useStore } from '../lib/store'

export function TrackingPage({ orderId, navigate }: { orderId?: string; navigate: Navigate }) {
  const { t, l, lang } = useI18n()
  const { orderById, cancelOrder, notify, state } = useStore()
  const order = orderId ? orderById(orderId) : undefined
  const [cancelOpen, setCancelOpen] = useState(false)

  const name = order
    ? order.packageId
      ? packageById(order.packageId)?.name
      : serviceById(order.serviceId)?.name
    : undefined

  const partner = order ? demoPartners.find((p) => p.id === order.operatorId) : undefined
  const partnerProfile = order ? state.profiles.find((p) => p.userId === order.operatorId) : undefined
  const partnerPos: [number, number] | null = partner
    ? [partner.lat, partner.lng]
    : partnerProfile
      ? [partnerProfile.lat, partnerProfile.lng]
      : null

  const nearby = useMemo(() => {
    if (!order) return []
    return demoPartners
      .filter((p) => p.online && p.categories.includes(serviceById(order.serviceId)?.category ?? 'tractor'))
      .map((p) => ({ partner: p, km: haversineKm([order.lat, order.lng], [p.lat, p.lng]) }))
      .filter((entry) => entry.km <= 30)
      .sort((a, b) => a.km - b.km)
  }, [order])

  if (!order || !name) {
    return (
      <div className="page px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <button onClick={() => navigate('services')} className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} /> {t('backToServices')}
        </button>
        <div className="mt-6">
          <EmptyState title={t('noOrders')} icon={<Tractor size={20} />} />
        </div>
      </div>
    )
  }

  const markers = [
    { id: 'me', lat: order.lat, lng: order.lng, kind: 'me' as const, label: t('fieldAddress') },
    ...(partnerPos
      ? [{ id: 'partner', lat: partnerPos[0], lng: partnerPos[1], kind: 'partner' as const, label: order.operatorName }]
      : nearby.slice(0, 4).map((entry) => ({
          id: entry.partner.id,
          lat: entry.partner.lat,
          lng: entry.partner.lng,
          kind: 'partner' as const,
          label: entry.partner.name,
        }))),
  ]

  const live = ['searching', 'requested', 'accepted', 'arrived', 'working'].includes(order.status)
  const showStartOtp = ['accepted', 'arrived', 'working', 'completed'].includes(order.status)
  const showEndOtp = ['working', 'completed'].includes(order.status)
  const phone = (order.operatorPhone ?? partner?.phone ?? '').replace(/\s/g, '')

  return (
    <div className="page" style={{ paddingBottom: 40 }}>
      <div className="flex items-center justify-between px-4 pt-[max(14px,env(safe-area-inset-top))]">
        <button
          onClick={() => navigate('services')}
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink"
          aria-label={t('back')}
        >
          <ArrowLeft size={16} />
        </button>
        <div className="text-center">
          <p className="eyebrow">{t('orderId')}</p>
          <p className="text-[12px] font-extrabold text-ink">{order.id}</p>
        </div>
        <StatusPill status={order.status} />
      </div>

      <div className="px-4 pt-3">
        <MapView center={[order.lat, order.lng]} markers={markers} height={205} zoom={13} interactive={false} />
      </div>

      <div className="px-4 pt-3">
        <div className="card p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="eyebrow">{order.mode === 'instant' ? t('instant') : t('scheduled')}</p>
              <h1 className="mt-0.5 text-[18px] font-extrabold leading-tight text-ink">{l(name)}</h1>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.1em] text-muted">{t('total')}</p>
              <p className="text-[16px] font-extrabold text-leaf-deep">{inr(order.amount)}</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Info icon={<CalendarDays size={12} />} label={t('date')} value={formatDate(order.date, lang)} />
            <Info icon={<Clock3 size={12} />} label={t('timeSlot')} value={order.slot} />
            <Info
              icon={<MapPin size={12} />}
              label={t('fieldAddress')}
              value={`${order.address || '—'}, ${l(districtById(order.district).name)}`}
            />
            <Info icon={<IndianRupee size={12} />} label={t('serviceSummary')} value={`${order.qty} × ${inr(order.amount / Math.max(1, order.qty))}`} />
          </div>
        </div>
      </div>

      {['searching', 'requested'].includes(order.status) ? (
        <div className="px-4 pt-3">
          <div className="card p-4">
            <TractorLoader label={order.mode === 'instant' ? t('searchTitle') : t('waitingAccept')} />
            <p className="text-center text-[10.5px] leading-relaxed text-muted">
              {order.mode === 'instant' ? t('searchSub') : t('searchSub')}
            </p>
            {nearby.length ? (
              <div className="mt-3 space-y-1.5">
                <p className="eyebrow">{t('availableNear')}</p>
                {nearby.slice(0, 3).map((entry) => (
                  <div key={entry.partner.id} className="flex items-center gap-2 rounded-xl bg-paper px-2.5 py-2">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-white text-leaf-deep">
                      <Tractor size={13} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-extrabold text-ink">{entry.partner.name}</p>
                      <p className="truncate text-[9.5px] text-muted">{l(entry.partner.machine)}</p>
                    </div>
                    <span className="text-[9.5px] font-bold text-leaf-deep">
                      {entry.km.toFixed(1)} {t('kmAway')}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 rounded-xl bg-[#fdf1d6] px-3 py-2 text-center text-[10.5px] font-semibold text-[#8f5b00]">
                {t('noOperatorsNear')}
              </p>
            )}
            <p className="mt-3 text-[9.5px] leading-relaxed text-muted">
              <ShieldCheck size={10} className="mr-1 inline" />
              {t('otpLocked')}
            </p>
          </div>
        </div>
      ) : null}

      {['accepted', 'arrived', 'working'].includes(order.status) ? (
        <div className="px-4 pt-3">
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-linear-to-b from-[#37a363] to-[#146638] text-[13px] font-extrabold text-white">
                {(order.operatorName ?? 'R').slice(0, 1)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="eyebrow">{t('yourPartner')}</p>
                <p className="truncate text-[14px] font-extrabold text-ink">{order.operatorName}</p>
                <p className="truncate text-[10px] text-muted">
                  {partner ? l(partner.machine) : partnerProfile?.machine || t('verified')}
                </p>
              </div>
              <a
                href={`tel:${phone}`}
                className="grid h-9 w-9 place-items-center rounded-full bg-leaf text-white"
                aria-label={t('callPartner')}
              >
                <Phone size={15} />
              </a>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#f3f8ee] px-2.5 py-2">
              <BadgeCheck size={13} className="text-leaf" />
              <p className="text-[10px] font-semibold text-body">
                {order.status === 'accepted'
                  ? t('searchSub')
                  : order.status === 'arrived'
                    ? t('otpStartNote')
                    : t('otpEndNote')}
              </p>
            </div>
            {order.simulated ? <p className="mt-2 text-[9px] leading-relaxed text-muted">{t('simulateNote')}</p> : null}
          </div>
        </div>
      ) : null}

      {showStartOtp ? (
        <div className="space-y-2 px-4 pt-3">
          <OtpCode label={t('otpStart')} code={order.startOtp} note={t('otpStartNote')} />
          {showEndOtp ? <OtpCode label={t('otpEnd')} code={order.endOtp} note={t('otpEndNote')} /> : null}
        </div>
      ) : null}

      <div className="px-4 pt-3">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <p className="section-title !text-[14px]">{t('progress')}</p>
            {live ? <span className="h-1.5 w-1.5 rounded-full bg-leaf pulse-soft" /> : null}
          </div>
          <OrderTimeline status={order.status} />
        </div>
      </div>

      {order.status === 'completed' ? (
        <div className="px-4 pt-3">
          <div className="card border-leaf/30 bg-[#f2f9ec] p-4">
            <div className="flex items-center gap-2">
              <BadgeCheck size={16} className="text-leaf" />
              <p className="text-[13px] font-extrabold text-ink">{t('statusCompleted')}</p>
              {order.completedAt ? (
                <span className="ml-auto text-[10px] text-muted">{formatDate(new Date(order.completedAt).toISOString(), lang)}</span>
              ) : null}
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-body">{t('total')}</span>
              <span className="text-[18px] font-extrabold text-leaf-deep">{inr(order.amount)}</span>
            </div>
            <p className="mt-1 text-[9.5px] leading-relaxed text-muted">{t('paymentNote')}</p>
            <button onClick={() => navigate('service', { serviceId: order.serviceId })} className="btn btn-primary mt-3 w-full">
              {t('bookAgain')}
            </button>
          </div>
        </div>
      ) : null}

      {order.status === 'cancelled' ? (
        <div className="px-4 pt-3">
          <div className="card p-4">
            <p className="text-[13px] font-extrabold text-[#a42c1e]">{t('orderCancelled')}</p>
            <button onClick={() => navigate('services')} className="btn btn-primary mt-3 w-full">
              {t('backToServices')}
            </button>
          </div>
        </div>
      ) : null}

      {live ? (
        <div className="px-4 pt-3">
          <button
            onClick={() => {
              if (!cancelOpen) {
                setCancelOpen(true)
                return
              }
              cancelOrder(order.id)
              notify(t('orderCancelled'))
              setCancelOpen(false)
            }}
            className="btn btn-danger w-full"
          >
            {cancelOpen ? t('confirm') : t('cancelBooking')}
          </button>
        </div>
      ) : null}

      <div className="mt-3 flex items-center justify-center gap-1.5 px-4 text-center text-[9px] text-muted">
        <Sparkles size={10} /> {t('paymentNote')}
      </div>
    </div>
  )
}

function Info({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-paper px-2.5 py-2">
      <p className="flex items-center gap-1 text-[8.5px] font-extrabold uppercase tracking-[0.08em] text-muted">
        {icon} {label}
      </p>
      <p className="mt-0.5 line-clamp-2 text-[10.5px] font-bold leading-snug text-ink">{value}</p>
    </div>
  )
}
