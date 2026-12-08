import { ArrowLeft, ArrowRight, BadgeCheck, Clock3 } from 'lucide-react'

import { SectionHead } from '../components/ui'
import { categories, services } from '../lib/data'
import { inr, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { useStore } from '../lib/store'

export function CategoryPage({
  categoryId,
  navigate,
}: {
  categoryId?: string
  navigate: Navigate
}) {
  const { t, l } = useI18n()
  const { priceOf } = useStore()
  const category = categories.find((c) => c.id === categoryId) ?? categories[0]
  const list = services.filter((s) => s.category === category.id)

  return (
    <div className="page">
      <div className="relative h-[214px] overflow-hidden">
        <img src={category.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,20,11,.65)_0%,rgba(5,20,11,.15)_45%,rgba(241,250,236,.98)_100%)]" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-[max(14px,env(safe-area-inset-top))]">
          <button
            onClick={() => navigate('services')}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-[#0b5c33]/45 text-white backdrop-blur"
            aria-label={t('back')}
          >
            <ArrowLeft size={16} />
          </button>
          <span className="rounded-full border border-white/25 bg-[#0b5c33]/45 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/85 backdrop-blur">
            {list.length} {t('services').toLowerCase()}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-5 px-5">
          <h1 className="display text-[28px] leading-tight text-white">{l(category.name)}</h1>
          <p className="mt-1 max-w-[300px] text-[11.5px] leading-relaxed text-white/80">{l(category.tag)}</p>
        </div>
      </div>

      <div className="px-5 pt-1">
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5">
          <BadgeCheck size={16} className="text-leaf" />
          <p className="flex-1 text-[10.5px] leading-snug text-body">{t('trustLine')}</p>
          <span className="pill pill-neutral">
            <Clock3 size={10} /> 7–17
          </span>
        </div>

        <SectionHead title={t('selectService')} sub={t('bookThis')} />
        <div className="space-y-2.5">
          {list.map((service) => (
            <button
              key={service.id}
              onClick={() => navigate('service', { serviceId: service.id })}
              className="card press flex w-full items-center gap-3 p-3 text-left"
            >
              <div className="relative h-[62px] w-[72px] flex-none overflow-hidden rounded-2xl">
                <img src={category.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-[#0b5c33]/20" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-[13px] font-extrabold text-ink">{l(service.name)}</p>
                  {service.popular ? (
                    <span className="rounded-full bg-lime px-1.5 py-0.5 text-[8px] font-extrabold uppercase text-forest">
                      ★
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-muted">{l(service.blurb)}</p>
                <p className="mt-1 text-[12px] font-extrabold text-leaf-deep">
                  {inr(priceOf(service.id))}
                  <span className="ml-0.5 text-[9.5px] font-semibold text-muted">
                    {l({ en: service.unit === 'hour' ? '/hour' : service.unit === 'acre' ? '/acre' : service.unit === 'day' ? '/day' : service.unit === 'trip' ? '/trip' : '/tree', kn: service.unit === 'hour' ? '/ಗಂಟೆ' : service.unit === 'acre' ? '/ಎಕರೆ' : service.unit === 'day' ? '/ದಿನ' : service.unit === 'trip' ? '/ಪ್ರಯಾಣ' : '/ಮರ' })}
                  </span>
                </p>
              </div>
              <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-forest text-lime">
                <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
