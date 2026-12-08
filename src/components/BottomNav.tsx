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
    colors: ['#5da049', '#396b2b'],
    overlay: ['#6aa855', '#396b2b'],
    caption: { en: 'Machines & labour', kn: 'ಯಂತ್ರ ಮತ್ತು ಕಾರ್ಮಿಕ' },
  },
  trade: {
    id: 'trade',
    Icon: Store,
    colors: ['#e5b25a', '#c98f22'],
    overlay: ['#eec27a', '#b8811c'],
    caption: { en: 'Livestock & seeds', kn: 'ಜಾನುವಾರು ಮತ್ತು ಬೀಜ' },
  },
  operator: {
    id: 'operator',
    Icon: Users,
    colors: ['#6aa8bd', '#3a6f83'],
    overlay: ['#8cc3d4', '#336a7d'],
    caption: { en: 'Work & earnings', kn: 'ಕೆಲಸ ಮತ್ತು ಗಳಿಕೆ' },
  },
  owner: {
    id: 'owner',
    Icon: ShieldCheck,
    colors: ['#b07a4e', '#7d4f2c'],
    overlay: ['#c69a71', '#6b4225'],
    caption: { en: 'Orders & pricing', kn: 'ಆರ್ಡರ್ ಮತ್ತು ಬೆಲೆ' },
  },
  profile: {
    id: 'profile',
    Icon: CircleUserRound,
    colors: ['#7fa877', '#4a7050'],
    overlay: ['#9dc296', '#3f6346'],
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
