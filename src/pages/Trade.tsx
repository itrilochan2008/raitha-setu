import {
  BadgeCheck,
  ChevronRight,
  Clock3,
  Leaf,
  MapPin,
  Package,
  Search,
  Store,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

import { Labeled, LangSwitch, Logo, SectionHead, Sheet } from '../components/ui'
import { marketUpdated, tradeItems } from '../lib/data'
import type { TradeGroup, TradeItem } from '../lib/data'
import { inr, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { stockTone, useStore } from '../lib/store'

const groups: Array<{ id: TradeGroup | 'all'; key: 'all' | 'cattle' | 'small' | 'seeds' | 'saplings' }> = [
  { id: 'all', key: 'all' },
  { id: 'cattle', key: 'cattle' },
  { id: 'small', key: 'small' },
  { id: 'seeds', key: 'seeds' },
  { id: 'saplings', key: 'saplings' },
]

export function TradePage({ navigate }: { navigate: Navigate }) {
  const { t, l } = useI18n()
  const { stockOf, state, user } = useStore()
  const [group, setGroup] = useState<TradeGroup | 'all'>('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<TradeItem | null>(null)

  const myOrders = state.tradeOrders.filter((o) => o.customerId === user?.id).length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tradeItems.filter((item) => {
      if (group !== 'all' && item.group !== group) return false
      if (!q) return true
      return `${item.name.en} ${item.name.kn} ${item.breed.en} ${item.breed.kn}`.toLowerCase().includes(q)
    })
  }, [group, query])

  return (
    <div className="page">
      <header className="px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <Logo size={40} />
            <div>
              <p className="eyebrow">{t('trade')}</p>
              <p className="text-[15px] font-extrabold leading-tight text-ink">{t('tradeTitle')}</p>
            </div>
          </div>
          <LangSwitch />
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-muted">{t('tradeSub')}</p>

        <div className="mt-3 flex items-center gap-2">
          <div className="relative flex-1">
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              className="field !pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('search')}
            />
          </div>
          <button
            onClick={() => navigate('trade-orders')}
            className="relative grid h-[42px] w-[42px] flex-none place-items-center rounded-xl border border-line bg-white text-leaf-deep"
            aria-label={t('myOrders')}
          >
            <Package size={17} />
            {myOrders ? (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-harvest px-1 text-[8px] font-extrabold text-white">
                {myOrders}
              </span>
            ) : null}
          </button>
        </div>

        <div className="-mx-5 mt-3 flex gap-1.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {groups.map((entry) => (
            <button
              key={entry.id}
              className="chip !py-1.5 text-[10.5px]"
              data-on={group === entry.id}
              onClick={() => setGroup(entry.id)}
            >
              {t(entry.key)}
            </button>
          ))}
        </div>

        <div className="mt-2 flex items-center gap-1.5 rounded-xl bg-[#fdf3df] px-2.5 py-2 text-[9.5px] font-semibold text-[#8a5a05]">
          <Clock3 size={11} /> {l(marketUpdated)}
          <span className="ml-auto flex items-center gap-1 font-extrabold">
            <MapPin size={10} /> Mandya · Ramanagara
          </span>
        </div>
      </header>

      <section className="px-5 pt-4">
        <SectionHead
          title={t('tradeTitle')}
          sub={`${filtered.length} ${t('stock').toLowerCase()}`}
          action={
            <button onClick={() => navigate('trade-orders')} className="flex items-center gap-1 text-[10.5px] font-extrabold text-leaf-deep">
              {t('myOrders')} <ChevronRight size={12} />
            </button>
          }
        />
        {filtered.length === 0 ? (
          <div className="card p-6 text-center">
            <Store size={20} className="mx-auto text-muted" />
            <p className="mt-2 text-[12px] font-bold text-ink">{t('noResults')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {filtered.map((item) => {
              const stock = stockOf(item.id)
              const tone = stockTone(item, stock)
              return (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className="card press overflow-hidden text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-wash">
                    <img
                      src={item.image}
                      alt={l(item.name)}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-white/90 px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wide text-forest backdrop-blur">
                      {item.group === 'cattle' ? t('cattle') : item.group === 'small' ? t('small') : item.group === 'seeds' ? t('seeds') : t('saplings')}
                    </span>
                    {tone !== 'ok' ? (
                      <span
                        className={`absolute right-1.5 top-1.5 rounded-full px-1.5 py-0.5 text-[8px] font-extrabold ${
                          tone === 'out' ? 'bg-[#fbe4e0] text-[#a42c1e]' : 'bg-[#ffe6b8] text-[#8f5b00]'
                        }`}
                      >
                        {tone === 'out' ? t('outOfStock') : t('lowStock')}
                      </span>
                    ) : null}
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-[9px] font-bold uppercase tracking-[0.06em] text-muted">{l(item.breed)}</p>
                    <p className="mt-0.5 line-clamp-1 text-[12px] font-extrabold text-ink">{l(item.name)}</p>
                    <div className="mt-1 flex items-end justify-between">
                      <p className="text-[13px] font-extrabold text-leaf-deep">
                        {inr(item.price)}
                        <span className="text-[8.5px] font-semibold text-muted">{l(item.unit)}</span>
                      </p>
                      <span
                        className={`flex items-center gap-0.5 text-[8.5px] font-extrabold ${
                          item.change >= 0 ? 'text-leaf' : 'text-[#a42c1e]'
                        }`}
                      >
                        {item.change >= 0 ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                        {Math.abs(item.change)}%
                      </span>
                    </div>
                    <p className="mt-1 text-[8.5px] font-semibold text-muted">
                      {stock > 0 ? `${stock} ${t('stockLeft')}` : t('outOfStock')}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </section>

      <section className="px-5 pt-6">
        <div className="flex items-center gap-2 rounded-2xl border border-[#d8e6cf] bg-[#f1f8e9] px-3 py-2.5">
          <Leaf size={14} className="text-leaf" />
          <p className="text-[10px] leading-snug text-body">
            <b className="text-ink">{t('todayRate')}</b> · {l(marketUpdated)}
          </p>
          <BadgeCheck size={13} className="ml-auto flex-none text-leaf" />
        </div>
      </section>

      <ItemSheet
        item={selected}
        onClose={() => setSelected(null)}
        onViewOrders={() => {
          setSelected(null)
          navigate('trade-orders')
        }}
      />
    </div>
  )
}

function ItemSheet({
  item,
  onClose,
  onViewOrders,
}: {
  item: TradeItem | null
  onClose: () => void
  onViewOrders: () => void
}) {
  const { t, l } = useI18n()
  const { user, stockOf, placeTradeOrder, notify } = useStore()
  const [qty, setQty] = useState(1)
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [placed, setPlaced] = useState(false)

  const stock = item ? stockOf(item.id) : 0

  useEffect(() => {
    setQty(1)
    setError('')
    setPlaced(false)
    setAddress('')
  }, [item?.id])

  function close() {
    setQty(1)
    setError('')
    setPlaced(false)
    setAddress('')
    onClose()
  }

  if (!item) return null

  function submit() {
    if (!item) return
    if (address.trim().length < 5) {
      setError(t('deliveryAddress'))
      return
    }
    const result = placeTradeOrder(item.id, qty, address)
    if (result === 'stock') {
      setError(t('outOfStock'))
      return
    }
    notify(t('orderPlaced'))
    setPlaced(true)
  }

  return (
    <Sheet
      open={Boolean(item)}
      onClose={close}
      title={l(item.name)}
      subtitle={l(item.breed)}
      footer={
        placed ? (
          <div className="grid grid-cols-2 gap-2">
            <button onClick={close} className="btn btn-ghost">
              {t('close')}
            </button>
            <button onClick={onViewOrders} className="btn btn-primary">
              {t('myOrders')}
            </button>
          </div>
        ) : (
          <button onClick={submit} disabled={stock < 1} className="btn btn-primary w-full">
            {t('placeOrder')} · {inr(item.price * qty)}
          </button>
        )
      }
    >
      {placed ? (
        <div className="py-6 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#e9f0d6] text-leaf-deep">
            <BadgeCheck size={26} />
          </div>
          <p className="mt-3 text-[16px] font-extrabold text-ink">{t('orderPlaced')}</p>
          <p className="mt-1 text-[11px] text-muted">{t('sellerNote')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-2xl">
            <img src={item.image} alt={l(item.name)} className="h-[190px] w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#071c0f]/70 to-transparent" />
            <div className="absolute inset-x-3 bottom-2 flex items-end justify-between">
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-lime">{t('todayRate')}</p>
                <p className="text-[20px] font-extrabold text-white">
                  {inr(item.price)}
                  <span className="text-[10px] font-semibold text-white/75">{l(item.unit)}</span>
                </p>
              </div>
              <span className="rounded-full bg-white/90 px-2 py-1 text-[9px] font-extrabold text-forest">
                {stock} {t('stockLeft')}
              </span>
            </div>
          </div>

          <p className="text-[11.5px] leading-relaxed text-body">{l(item.detail)}</p>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white px-3 py-2">
              <p className="text-[8.5px] font-extrabold uppercase tracking-wide text-muted">{t('breed')}</p>
              <p className="text-[10.5px] font-bold text-ink">{l(item.breed)}</p>
            </div>
            <div className="rounded-xl bg-white px-3 py-2">
              <p className="text-[8.5px] font-extrabold uppercase tracking-wide text-muted">{t('age')}</p>
              <p className="text-[10.5px] font-bold text-ink">{item.age ? l(item.age) : '—'}</p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-line bg-white px-3 py-2.5">
            <div>
              <p className="field-label !mb-0">{t('quantity')}</p>
              <p className="text-[9.5px] text-muted">{l(item.unit)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-8 w-8 place-items-center rounded-full border border-line text-[16px] font-bold"
                aria-label="minus"
              >
                −
              </button>
              <span className="w-7 text-center text-[15px] font-extrabold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(stock, q + 1))}
                className="grid h-8 w-8 place-items-center rounded-full bg-leaf text-[16px] font-bold text-white"
                aria-label="plus"
              >
                +
              </button>
            </div>
          </div>

          <Labeled label={t('deliveryAddress')}>
            <textarea
              className="field min-h-[58px] resize-none"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value)
                setError('')
              }}
              placeholder={user ? `${user.village}, ${user.district}` : t('addressPlaceholder')}
            />
          </Labeled>

          <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2">
            <span className="text-[11px] font-semibold text-muted">{t('total')}</span>
            <span className="text-[16px] font-extrabold text-leaf-deep">{inr(item.price * qty)}</span>
          </div>

          <p className="flex items-center gap-1.5 text-[9.5px] text-muted">
            <BadgeCheck size={11} className="text-leaf" /> {t('sellerNote')}
          </p>

          {error ? (
            <p className="rounded-xl border border-[#f1c9c2] bg-[#fbeae6] px-3 py-2 text-[11px] font-semibold text-[#a42c1e]">
              {error}
            </p>
          ) : null}
        </div>
      )}
    </Sheet>
  )
}
