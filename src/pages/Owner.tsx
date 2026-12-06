import {
  ArrowLeft,
  BadgeCheck,
  Boxes,
  ClipboardList,
  IndianRupee,
  Package,
  ShieldCheck,
  SlidersHorizontal,
  Store,
  Tractor,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'

import { EmptyState, LangSwitch, Logo, SectionHead, StatusPill } from '../components/ui'
import { categories, demoPartners, serviceById, services, tradeItems } from '../lib/data'
import { formatDate, inr, isOwnerIdentifier, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { useStore } from '../lib/store'

export function OwnerPage({ navigate }: { navigate: Navigate }) {
  const { t, l, lang } = useI18n()
  const { user, state, setPrice, setStock, setTradeStatus, notify, priceOf } = useStore()
  const [filter, setFilter] = useState<'all' | 'live' | 'done'>('all')
  const [search, setSearch] = useState('')

  const ownerOK = Boolean(user && user.role === 'owner' && (isOwnerIdentifier(user.email) || isOwnerIdentifier(user.phone)))

  if (!ownerOK) {
    return (
      <div className="page px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <div className="card mt-10 p-6 text-center">
          <ShieldCheck size={30} className="mx-auto text-muted" />
          <p className="mt-3 text-[16px] font-extrabold text-ink">{t('ownerOnlyTitle')}</p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted">{t('ownerOnlySub')}</p>
          <button onClick={() => navigate('services')} className="btn btn-primary mt-4 w-full">
            {t('backToServices')}
          </button>
        </div>
      </div>
    )
  }

  const onlineRegistered = state.profiles.filter((p) => p.online).length
  const onlineDemo = demoPartners.filter((p) => p.online).length
  const completed = state.orders.filter((o) => o.status === 'completed')
  const commission = completed.reduce((sum, order) => sum + Math.round(order.amount * 0.08), 0)
  const tradeValue = state.tradeOrders.reduce((sum, order) => sum + order.amount, 0)

  const orders = state.orders.filter((order) => {
    if (filter === 'live') return ['searching', 'requested', 'accepted', 'arrived', 'working'].includes(order.status)
    if (filter === 'done') return ['completed', 'cancelled'].includes(order.status)
    return true
  })

  const filteredServices = services.filter((service) =>
    `${service.name.en} ${service.name.kn}`.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <div className="page">
      <header className="px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <Logo size={40} />
            <div>
              <p className="eyebrow">{t('owner')}</p>
              <p className="text-[15px] font-extrabold leading-tight text-ink">{t('ownerTitle')}</p>
            </div>
          </div>
          <LangSwitch />
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-muted">{t('ownerSub')}</p>
      </header>

      <section className="grid grid-cols-2 gap-2 px-5 pt-4">
        <Kpi
          icon={<ClipboardList size={15} />}
          label={t('ordersPlaced')}
          value={String(state.orders.length)}
          note={`${state.orders.filter((o) => o.status !== 'cancelled').length} ${t('totalServiceOrders')}`}
          tone="#2f8c52"
        />
        <Kpi
          icon={<Users size={15} />}
          label={t('operatorsOnline')}
          value={String(onlineRegistered + onlineDemo)}
          note={`${state.profiles.length} ${t('registeredOperators').toLowerCase()}`}
          tone="#3f8fc4"
        />
        <Kpi
          icon={<IndianRupee size={15} />}
          label={t('commissionEarned')}
          value={inr(commission)}
          note="8%"
          tone="#a9722f"
        />
        <Kpi
          icon={<TrendingUp size={15} />}
          label={t('totalTradeRevenue')}
          value={inr(tradeValue)}
          note={`${state.tradeOrders.length} ${t('tradeOrdersAdmin').toLowerCase()}`}
          tone="#7a5ac2"
        />
      </section>

      <section className="px-5 pt-5">
        <SectionHead
          title={t('liveOrders')}
          sub={`${orders.length} ${t('totalServiceOrders')}`}
          action={
            <div className="flex gap-1">
              {(['all', 'live', 'done'] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className="chip !px-2 !py-1 text-[9px]"
                  data-on={filter === key}
                >
                  {key === 'all' ? t('all') : key === 'live' ? t('live') : t('statusCompleted')}
                </button>
              ))}
            </div>
          }
        />
        {orders.length === 0 ? (
          <EmptyState title={t('noOrders')} icon={<ClipboardList size={18} />} />
        ) : (
          <div className="space-y-1.5">
            {orders.slice(0, 12).map((order) => {
              const service = serviceById(order.serviceId)
              return (
                <div key={order.id} className="card flex items-center gap-2.5 p-2.5">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-wash text-leaf-deep">
                    {order.packageId ? <Boxes size={14} /> : <Tractor size={14} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-[11px] font-extrabold text-ink">
                        {service ? l(service.name) : order.packageId ?? order.serviceId}
                      </p>
                      <StatusPill status={order.status} />
                    </div>
                    <p className="mt-0.5 truncate text-[9px] text-muted">
                      {order.customerName} · {formatDate(order.date, lang)} · {order.slot}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11.5px] font-extrabold text-ink">{inr(order.amount)}</p>
                    <p className="text-[8px] text-muted">{order.id}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section className="px-5 pt-5">
        <SectionHead title={t('priceList')} sub={t('priceHint')} />
        <div className="relative mb-2">
          <SlidersHorizontal size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            className="field !py-2 !pl-8 !text-[12px]"
            placeholder={t('search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="card divide-y divide-line overflow-hidden">
          {filteredServices.map((service) => {
            const price = priceOf(service.id)
            return (
              <div key={service.id} className="flex items-center gap-2 px-3 py-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-bold text-ink">{l(service.name)}</p>
                  <p className="text-[8.5px] uppercase tracking-wide text-muted">
                    {l(categories.find((c) => c.id === service.category)!.name)}
                  </p>
                </div>
                <span className="text-[9px] text-muted">₹</span>
                <input
                  type="number"
                  key={`${service.id}-${price}`}
                  defaultValue={price}
                  min={1}
                  onBlur={(e) => {
                    const value = Number(e.target.value)
                    if (value > 0 && value !== price) {
                      setPrice(service.id, value)
                      notify(t('savedPrice'))
                    }
                  }}
                  className="w-[76px] rounded-lg border border-line bg-paper px-2 py-1 text-right text-[11px] font-extrabold text-ink outline-none focus:border-leaf"
                />
              </div>
            )
          })}
        </div>
        <p className="mt-1.5 text-[8.5px] text-muted">{t('priceHint')}</p>
      </section>

      <section className="px-5 pt-5">
        <SectionHead title={t('inventory')} sub={`${tradeItems.length} ${t('tradeTitle').toLowerCase()}`} />
        <div className="card divide-y divide-line overflow-hidden">
          {tradeItems.map((item) => {
            const stock = state.itemStock[item.id] ?? item.stock
            return (
              <div key={item.id} className="flex items-center gap-2 px-2.5 py-2">
                <img src={item.image} alt="" className="h-9 w-9 flex-none rounded-lg object-cover" loading="lazy" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10.5px] font-bold text-ink">{l(item.name)}</p>
                  <p className="text-[8.5px] text-muted">
                    {inr(item.price)} {l(item.unit)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setStock(item.id, Math.max(0, stock - 1))}
                    className="grid h-6 w-6 place-items-center rounded-md border border-line text-[12px] font-bold text-ink"
                  >
                    −
                  </button>
                  <span className={`w-8 text-center text-[11px] font-extrabold ${stock === 0 ? 'text-[#a42c1e]' : 'text-ink'}`}>
                    {stock}
                  </span>
                  <button
                    onClick={() => setStock(item.id, stock + 1)}
                    className="grid h-6 w-6 place-items-center rounded-md bg-leaf text-[12px] font-bold text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="px-5 pt-5">
        <SectionHead title={t('tradeOrdersAdmin')} sub={`${state.tradeOrders.length}`} />
        {state.tradeOrders.length === 0 ? (
          <EmptyState title={t('noOrders')} icon={<Package size={18} />} />
        ) : (
          <div className="space-y-1.5">
            {state.tradeOrders.map((order) => {
              const item = tradeItems.find((i) => i.id === order.itemId)
              const next =
                order.status === 'placed' ? 'confirmed' : order.status === 'confirmed' ? 'delivered' : null
              return (
                <div key={order.id} className="card p-2.5">
                  <div className="flex items-center gap-2">
                    <img src={item?.image ?? '/images/seed-paddy.jpg'} alt="" className="h-9 w-9 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10.5px] font-bold text-ink">{item ? l(item.name) : order.itemId}</p>
                      <p className="text-[8.5px] text-muted">
                        {order.customerName} · {order.qty} × {inr(order.amount / Math.max(1, order.qty))} · {order.id}
                      </p>
                    </div>
                    <span className="pill pill-neutral">{order.status}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <p className="flex-1 truncate text-[8.5px] text-muted">{order.address}</p>
                    {next ? (
                      <button
                        onClick={() => {
                          setTradeStatus(order.id, next)
                          notify(t('saved'))
                        }}
                        className="btn btn-sm btn-primary !py-1 !text-[9px]"
                      >
                        {next === 'confirmed' ? t('statusConfirmed') : t('statusDelivered')}
                      </button>
                    ) : (
                      <span className="flex items-center gap-1 text-[9px] font-bold text-leaf">
                        <BadgeCheck size={10} /> {t('statusDelivered')}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section className="px-5 pt-5">
        <div className="card flex items-center gap-2.5 p-3">
          <Store size={16} className="text-harvest" />
          <p className="text-[10px] leading-snug text-body">{t('savedOnDevice')}</p>
          <button onClick={() => navigate('profile')} className="ml-auto flex items-center gap-1 text-[9.5px] font-extrabold text-leaf-deep">
            <ArrowLeft size={11} className="rotate-180" /> {t('profile')}
          </button>
        </div>
      </section>
    </div>
  )
}

function Kpi({
  icon,
  label,
  value,
  note,
  tone,
}: {
  icon: ReactNode
  label: string
  value: string
  note: string
  tone: string
}) {
  return (
    <div className="card p-3">
      <div className="flex items-center gap-1.5" style={{ color: tone }}>
        {icon}
        <p className="text-[8.5px] font-extrabold uppercase tracking-[0.06em]">{label}</p>
      </div>
      <p className="mt-1.5 text-[19px] font-extrabold leading-none text-ink">{value}</p>
      <p className="mt-1 truncate text-[8.5px] text-muted">{note}</p>
    </div>
  )
}
