import { ArrowLeft, BadgeCheck, Package, Store } from 'lucide-react'

import { EmptyState } from '../components/ui'
import { tradeItems } from '../lib/data'
import { formatDate, inr, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { useStore } from '../lib/store'

export function TradeOrdersPage({ navigate }: { navigate: Navigate }) {
  const { t, l, lang } = useI18n()
  const { state, user } = useStore()
  const orders = state.tradeOrders.filter((o) => o.customerId === user?.id)

  const statusClass = {
    placed: 'pill-warn',
    confirmed: 'pill-blue',
    delivered: 'pill-ok',
  } as const

  const statusLabel = {
    placed: t('statusPlaced'),
    confirmed: t('statusConfirmed'),
    delivered: t('statusDelivered'),
  } as const

  return (
    <div className="page" style={{ paddingBottom: 40 }}>
      <header className="flex items-center gap-3 px-4 pt-[max(16px,env(safe-area-inset-top))]">
        <button
          onClick={() => navigate('trade')}
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink"
          aria-label={t('back')}
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <p className="eyebrow">{t('trade')}</p>
          <h1 className="text-[17px] font-extrabold leading-tight">{t('myOrders')}</h1>
        </div>
        <button
          onClick={() => navigate('trade')}
          className="ml-auto grid h-9 w-9 place-items-center rounded-full bg-leaf text-white"
          aria-label={t('trade')}
        >
          <Store size={15} />
        </button>
      </header>

      <div className="space-y-2.5 px-4 pt-4">
        {orders.length === 0 ? (
          <EmptyState title={t('noTradeOrders')} note={t('tradeSub')} icon={<Package size={20} />} />
        ) : (
          orders.map((order) => {
            const item = tradeItems.find((i) => i.id === order.itemId)
            return (
              <div key={order.id} className="card p-3">
                <div className="flex items-start gap-2.5">
                  <img
                    src={item?.image ?? '/images/seed-paddy.jpg'}
                    alt=""
                    className="h-14 w-14 flex-none rounded-xl object-cover"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[12.5px] font-extrabold text-ink">
                        {item ? l(item.name) : order.itemId}
                      </p>
                      <span className={`pill ${statusClass[order.status]}`}>{statusLabel[order.status]}</span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-muted">
                      {order.qty} × {inr(order.amount / Math.max(1, order.qty))} · {inr(order.amount)}
                    </p>
                    <p className="mt-0.5 text-[9.5px] text-muted">
                      {t('orderedOn')} {formatDate(new Date(order.createdAt).toISOString(), lang)} · {order.id}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-start gap-1.5 rounded-xl bg-paper px-2.5 py-2">
                  <BadgeCheck size={11} className="mt-0.5 flex-none text-leaf" />
                  <p className="text-[9.5px] leading-snug text-body">{order.address}</p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
