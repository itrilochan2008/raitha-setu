import { CircleUserRound, ShieldCheck, Store, Tractor, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'

import { useI18n } from '../lib/i18n'

export type TabId = 'services' | 'trade' | 'operator' | 'owner' | 'profile'

type TabDef = {
  id: TabId
  Icon: LucideIcon
  colors: [string, string]
  overlay: [string, string]
  caption: { en: string; kn: string }
}

export const tabDefs: Record<TabId, TabDef> = {
  services: {
    id: 'services',
    Icon: Tractor,
    colors: ['#37c061', '#128a3f'],
    overlay: ['#46d075', '#0f8a41'],
    caption: { en: 'Machines & labour', kn: 'ಯಂತ್ರ ಮತ್ತು ಕಾರ್ಮಿಕ' },
  },
  trade: {
    id: 'trade',
    Icon: Store,
    colors: ['#ffc14f', '#ef9d17'],
    overlay: ['#ffcf72', '#e08f0c'],
    caption: { en: 'Livestock & seeds', kn: 'ಜಾನುವಾರು ಮತ್ತು ಬೀಜ' },
  },
  operator: {
    id: 'operator',
    Icon: Users,
    colors: ['#5cb8e6', '#2a7fb8'],
    overlay: ['#7acdf5', '#2275ad'],
    caption: { en: 'Work & earnings', kn: 'ಕೆಲಸ ಮತ್ತು ಗಳಿಕೆ' },
  },
  owner: {
    id: 'owner',
    Icon: ShieldCheck,
    colors: ['#9b7bff', '#6a45e0'],
    overlay: ['#b39bff', '#5a37d0'],
    caption: { en: 'Orders & pricing', kn: 'ಆರ್ಡರ್ ಮತ್ತು ಬೆಲೆ' },
  },
  profile: {
    id: 'profile',
    Icon: CircleUserRound,
    colors: ['#3fc7a8', '#128f74'],
    overlay: ['#5bddbe', '#0d8067'],
    caption: { en: 'Your account', kn: 'ನಿಮ್ಮ ಖಾತೆ' },
  },
}

export function BottomNav({
  tabs,
  active,
  onSelect,
}: {
  tabs: TabId[]
  active: TabId
  onSelect: (tab: TabId) => void
}) {
  const { t } = useI18n()
  return (
    <nav className="bottom-nav" aria-label="Main">
      <div className="nav-inner">
        {tabs.map((id) => {
          const def = tabDefs[id]
          const label = t(id)
          const Icon = def.Icon
          return (
            <button
              key={id}
              className="nav-item"
              data-active={active === id}
              onClick={() => onSelect(id)}
              aria-label={label}
              aria-current={active === id ? 'page' : undefined}
            >
              <span
                className="nav-tile"
                style={{ '--t1': def.colors[0], '--t2': def.colors[1] } as CSSProperties}
              >
                <Icon size={20} strokeWidth={2.1} />
              </span>
              <span className="nav-label">{label}</span>
              <span className="nav-dot" />
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export function TabTransition({ tab }: { tab: TabId }) {
  const { l, t } = useI18n()
  const def = tabDefs[tab]
  const Icon = def.Icon
  return (
    <div className="tab-overlay" aria-live="polite">
      <div className="tab-halo" />
      <div className="tab-halo" style={{ animationDelay: '0.65s' }} />
      <div className="relative flex flex-col items-center gap-6">
        <div
          className="tab-cube"
          style={{ '--c1': def.overlay[0], '--c2': def.overlay[1] } as CSSProperties}
        >
          <Icon size={44} strokeWidth={1.7} />
        </div>
        <div className="text-center">
          <p className="display text-[26px] text-ink">{t(tab)}</p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.24em] text-leaf-deep/80">{l(def.caption)}</p>
        </div>
        <div className="tab-progress">
          <span />
        </div>
      </div>
    </div>
  )
}
