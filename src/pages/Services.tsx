import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  Drone,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Tractor,
  Truck,
  Users,
  Wheat,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { LucideIcon } from 'lucide-react'

import { MapView } from '../components/MapView'
import { LangSwitch, Logo, SectionHead, Sheet, StatusPill } from '../components/ui'
import { categories, districtById, districts, haversineKm, packages, serviceById, services } from '../lib/data'
import type { CategoryId } from '../lib/data'
import { inr, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { useStore } from '../lib/store'

const categoryIcons: Record<CategoryId, LucideIcon> = {
  tractor: Tractor,
  jcb: Truck,
  labour: Users,
  harvester: Wheat,
  machines: Drone,
}

export function ServicesPage({
  district,
  onDistrict,
  navigate,
}: {
  district: string
  onDistrict: (id: string) => void
  navigate: Navigate
}) {
  const { t, l } = useI18n()
  const { user, activeOrder, state } = useStore()
  const [locationSheet, setLocationSheet] = useState(false)
  const [coords, setCoords] = useState<[number, number]>(districtById(district).center)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    setCoords(districtById(district).center)
    setNotice('')
  }, [district])

  // Real, signed-in operators who switched themselves on — nothing seeded.
  const partners = useMemo(
    () => state.profiles.filter((p) => p.online && p.district === district),
    [district, state.profiles],
  )
  const onlineCount = partners.length
  const unit = districtById(district)

  const markers = useMemo(
    () => [
      { id: 'me', lat: coords[0], lng: coords[1], kind: 'me' as const, label: t('yourLocation') },
      ...partners.map((p) => ({ id: p.userId, lat: p.lat, lng: p.lng, kind: 'partner' as const, label: p.name })),
    ],
    [coords, partners, t],
  )

  const activeName = activeOrder
    ? activeOrder.packageId
      ? packages.find((p) => p.id === activeOrder.packageId)?.name
      : serviceById(activeOrder.serviceId)?.name
    : null

  function useGps() {
    if (!navigator.geolocation) {
      setNotice(t('gpsError'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next: [number, number] = [position.coords.latitude, position.coords.longitude]
        setCoords(next)
        const nearest = [...districts].sort(
          (a, b) => haversineKm(next, a.center) - haversineKm(next, b.center),
        )[0]
        onDistrict(nearest.id)
        setNotice(t('locationSet'))
        setLocationSheet(false)
      },
      () => setNotice(t('gpsError')),
      { timeout: 9000, maximumAge: 60000 },
    )
  }

  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' })

  return (
    <div className="page">
      <header className="px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Logo size={40} />
            <div>
              <p className="eyebrow">{t('greeting')}</p>
              <p className="text-[15px] font-extrabold leading-tight text-ink">{user?.name}</p>
            </div>
          </div>
          <LangSwitch />
        </div>

        <button
          onClick={() => setLocationSheet(true)}
          className="mt-3 flex w-full items-center gap-2 rounded-2xl border border-line bg-white/80 px-3 py-2.5 text-left"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-lime/50 text-leaf-deep">
            <MapPin size={14} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-muted">
              {t('yourLocation')}
            </span>
            <span className="block truncate text-[12px] font-bold text-ink">
              {l(unit.name)} · {today}
            </span>
          </span>
          <span className="text-[10px] font-extrabold text-leaf-deep">{t('change')}</span>
          <ChevronRight size={13} className="text-muted" />
        </button>
      </header>

      <div className="ticker mt-3" aria-hidden>
        <div className="ticker-track">
          {[...categories, ...categories].map((category, index) => (
            <span key={`${category.id}-${index}`}>
              {l(category.name)}
              <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <div className="px-5">
        {activeOrder && activeName ? (
          <button
            onClick={() => navigate('tracking', { orderId: activeOrder.id })}
            className="mt-3 w-full overflow-hidden rounded-[20px] border border-leaf/20 bg-white p-3.5 text-left shadow-[0_14px_30px_-22px_rgba(15,60,30,.7)] fade-up"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-leaf-deep">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf pulse-soft" />
                {t('activeOrder')}
              </span>
              <StatusPill status={activeOrder.status} />
            </div>
            <div className="mt-2 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-extrabold text-ink">{l(activeName)}</p>
                <p className="mt-0.5 truncate text-[11px] text-muted">
                  {activeOrder.operatorName
                    ? `${t('yourPartner')}: ${activeOrder.operatorName}`
                    : activeOrder.mode === 'instant'
                      ? t('searchSub')
                      : t('waitingAccept')}
                </p>
              </div>
              <span className="flex flex-none items-center gap-1 text-[11.5px] font-extrabold text-leaf-deep">
                {t('track')} <ArrowRight size={13} />
              </span>
            </div>
          </button>
        ) : null}
      </div>

      <section className="px-5 pt-4">
        <div className="hero-3d relative overflow-hidden rounded-[24px] border border-white/50 shadow-[0_30px_60px_-30px_rgba(122,92,52,.75)]">
          <img src="/images/svc-tractor.jpg" alt="" className="h-[248px] w-full object-cover" />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(120deg, rgba(7,26,14,.9) 8%, rgba(7,26,14,.45) 55%, rgba(7,26,14,.1))' }}
          />
          <div className="absolute inset-0 flex flex-col justify-between p-4">
            <span className="flex w-fit items-center gap-1.5 rounded-full border border-white/25 bg-[#0b5c33]/45 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.14em] text-lime backdrop-blur">
              <Sparkles size={10} /> {t('trustLine')}
            </span>
            <div>
              <h1 className="display max-w-[250px] text-[26px] leading-[1.08] text-white">{t('homeTitle')}</h1>
              <p className="mt-1.5 max-w-[250px] text-[11.5px] leading-relaxed text-white/75">{t('homeSub')}</p>
              <div className="mt-3 flex items-center gap-2">
                <a href="#categories" className="btn btn-lime btn-sm">
                  {t('allServices')} <ArrowRight size={13} />
                </a>
                <span className="rounded-full bg-white/10 px-2.5 py-1.5 text-[10px] font-bold text-white/85 backdrop-blur">
                  {onlineCount} {t('onlinePartners')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="scroll-mt-4 px-5 pt-6">
        <SectionHead
          title={t('allServices')}
          sub={t('fiveCategories')}
          action={
            <span className="pill pill-neutral">
              <Clock3 size={10} /> 7:00 – 17:00
            </span>
          }
        />
        <div className="grid grid-cols-2 gap-2.5">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.id]
            const count = services.filter((s) => s.category === category.id).length
            const wide = index === 0
            return (
              <button
                key={category.id}
                onClick={() => navigate('category', { categoryId: category.id })}
                className={`press relative overflow-hidden rounded-[20px] border border-line text-left shadow-card ${
                  wide ? 'col-span-2 h-[132px]' : 'h-[138px]'
                }`}
              >
                <img src={category.image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <div
                  className="absolute inset-0"
                  style={{
                    background: wide
                      ? 'linear-gradient(90deg, rgba(6,22,12,.9) 12%, rgba(6,22,12,.35) 72%, rgba(6,22,12,.12))'
                      : 'linear-gradient(180deg, rgba(6,22,12,.08) 10%, rgba(6,22,12,.9) 92%)',
                  }}
                />
                <div className={`absolute inset-0 flex ${wide ? 'items-center' : 'flex-col justify-end'} p-3.5`}>
                  <div className="flex items-start justify-between">
                    <span
                      className="grid h-9 w-9 place-items-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur"
                      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,.35)' }}
                    >
                      <Icon size={17} strokeWidth={2} />
                    </span>
                    {wide ? (
                      <span className="rounded-full bg-white/15 px-2 py-1 text-[9.5px] font-bold text-white backdrop-blur">
                        {count} {t('services').toLowerCase()}
                      </span>
                    ) : null}
                  </div>
                  <div className={wide ? 'ml-3 max-w-[185px]' : 'mt-2'}>
                    <p className="text-[14px] font-extrabold leading-tight text-white">{l(category.name)}</p>
                    <p className="mt-1 line-clamp-2 text-[10px] leading-snug text-white/70">{l(category.tag)}</p>
                    {!wide ? (
                      <p className="mt-1.5 text-[10px] font-extrabold text-lime">
                        {count} {t('services').toLowerCase()} →
                      </p>
                    ) : null}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <section className="pt-7">
        <div className="px-5">
          <SectionHead title={t('packagesTitle')} sub={t('packagesSub')} />
        </div>
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {packages.map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => navigate('service', { packageId: pkg.id })}

              className="relative w-[236px] flex-none snap-start overflow-hidden rounded-[20px] border border-line bg-white text-left shadow-card"
            >
              <div className="relative h-[104px]">
                <img src={pkg.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-linear-to-t from-[#071c0f]/85 to-transparent" />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-lime px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-forest">
                  {l(pkg.badge)}
                </span>
                <div className="absolute inset-x-2.5 bottom-2">
                  <p className="text-[13px] font-extrabold text-white">{l(pkg.name)}</p>
                  <p className="text-[9.5px] text-white/70">
                    {pkg.acres} {t('acresCovered')} · {l(pkg.duration)}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between p-2.5">
                <div>
                  <p className="text-[15px] font-extrabold text-ink">{inr(pkg.price)}</p>
                  <p className="text-[9.5px] text-muted">{t('bookPackage')}</p>
                </div>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-wash text-leaf-deep">
                  <ArrowRight size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="px-5 pt-6">
        <SectionHead
          title={t('nearbyTitle')}
          sub={t('nearbySub')}
          action={
            <button onClick={() => setLocationSheet(true)} className="chip !py-1.5 text-[10px]">
              <Navigation size={11} /> {t('useGps')}
            </button>
          }
        />
        <div className="card overflow-hidden">
          <MapView center={coords} markers={markers} height={176} zoom={12} interactive={false} />
          <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf pulse-soft" />
              {onlineCount} {t('onlinePartners')} · {l(unit.name)}
            </div>
            <span className="text-[9.5px] text-muted">{t('mapHint')}</span>
          </div>
          <div className="divide-y divide-line">
            {partners.length === 0 ? (
              <p className="px-3 py-3 text-[10.5px] leading-snug text-muted">{t('noOperatorsNear')}</p>
            ) : (
              partners.slice(0, 2).map((partner) => (
                <div key={partner.userId} className="flex items-center gap-2.5 px-3 py-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-wash text-leaf-deep">
                    <Tractor size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-extrabold text-ink">{partner.name}</p>
                    <p className="truncate text-[10px] text-muted">{partner.machine || partner.village}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-extrabold text-leaf-deep">
                      {haversineKm(coords, [partner.lat, partner.lng]).toFixed(0)} {t('kmAway')}
                    </p>
                    <p className="text-[9px] text-muted">{t('online')}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="px-5 pt-6">
        <div className="rounded-[20px] border border-line bg-white p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-leaf" />
            <p className="text-[11.5px] font-extrabold text-ink">{t('verified')}</p>
            <span className="ml-auto pill pill-ok">OTP</span>
          </div>
          <p className="mt-1.5 text-[10.5px] leading-relaxed text-muted">{t('trustLine')}</p>
        </div>
      </section>

      <Sheet
        open={locationSheet}
        onClose={() => setLocationSheet(false)}
        title={t('chooseDistrict')}
        subtitle={t('nearbySub')}
      >
        <div className="space-y-2">
          {districts.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onDistrict(item.id)
                setLocationSheet(false)
              }}
              className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left ${
                item.id === district ? 'border-leaf bg-[#e9f0d6]' : 'border-line bg-white'
              }`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-wash text-leaf-deep">
                <MapPin size={16} />
              </span>
              <span className="flex-1">
                <span className="block text-[13px] font-extrabold text-ink">{l(item.name)}</span>
                <span className="block text-[10px] text-muted">{item.villages.slice(0, 3).join(' · ')}</span>
              </span>
              {item.id === district ? <span className="text-[11px] font-extrabold text-leaf-deep">✓</span> : null}
            </button>
          ))}
          <button onClick={useGps} className="btn btn-dark w-full">
            <Navigation size={14} /> {t('useGps')}
          </button>
          {notice ? <p className="small-note text-center">{notice}</p> : null}
          <div className="flex items-center justify-center gap-1.5 pt-1 text-[9.5px] text-muted">
            <CalendarDays size={11} /> {t('today')} · 7:00 AM – 5:00 PM
          </div>
        </div>
      </Sheet>
    </div>
  )
}

