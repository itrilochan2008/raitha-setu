import { useCallback, useEffect, useState } from 'react'

import { BottomNav, TabTransition } from './components/BottomNav'
import type { TabId } from './components/BottomNav'
import { Intro } from './components/Intro'
import { Login } from './components/Login'
import { WhatsAppFab } from './components/ui'
import { isOwnerIdentifier, useI18n } from './lib/i18n'
import type { Page, PageParams } from './lib/pages'
import { useStore } from './lib/store'
import { useDepthScroll } from './lib/useDepthScroll'
import { CategoryPage } from './pages/Category'
import { OperatorPage } from './pages/Operator'
import { OwnerPage } from './pages/Owner'
import { ProfilePage } from './pages/Profile'
import { ServicePage } from './pages/Service'
import { ServicesPage } from './pages/Services'
import { TrackingPage } from './pages/Tracking'
import { TradePage } from './pages/Trade'
import { TradeOrdersPage } from './pages/TradeOrders'

export function App() {
  const { t } = useI18n()
  const { user, toast, online } = useStore()
  const [intro, setIntro] = useState(true)
  const [page, setPage] = useState<Page>('services')
  const [params, setParams] = useState<PageParams>({})
  const [district, setDistrict] = useState('mandya')
  const [pendingTab, setPendingTab] = useState<TabId | null>(null)

  const ownerOK = Boolean(
    user && user.role === 'owner' && (isOwnerIdentifier(user.email) || isOwnerIdentifier(user.phone)),
  )
  const operatorOK = user?.role === 'operator'

  useEffect(() => {
    if (user) setDistrict(user.district)
    else {
      setPage('services')
      setParams({})
    }
  }, [user])

  useDepthScroll(`${page}-${params.orderId ?? params.serviceId ?? params.packageId ?? params.categoryId ?? ''}`)

  const navigate = useCallback(
    (next: Page, nextParams: PageParams = {}) => {
      if (next === 'owner' && !ownerOK) return
      if (next === 'operator' && !operatorOK) return
      setParams(nextParams)
      setPage(next)
      window.scrollTo(0, 0)
    },
    [ownerOK, operatorOK],
  )

  useEffect(() => {
    if (!pendingTab) return
    const timer = window.setTimeout(() => {
      setPage(pendingTab)
      setParams({})
      setPendingTab(null)
      window.scrollTo(0, 0)
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [pendingTab])

  const finishIntro = useCallback(() => setIntro(false), [])

  const activeTab: TabId =
    page === 'trade' || page === 'trade-orders'
      ? 'trade'
      : page === 'category' || page === 'service' || page === 'tracking'
        ? 'services'
        : page === 'operator'
          ? 'operator'
          : page === 'owner'
            ? 'owner'
            : 'profile'

  const tabs: TabId[] =
    user?.role === 'owner'
      ? ['services', 'trade', 'owner', 'profile']
      : user?.role === 'operator'
        ? ['services', 'trade', 'operator', 'profile']
        : ['services', 'trade', 'profile']

  const showNav = page !== 'service' && page !== 'tracking'

  function selectTab(tab: TabId) {
    if (pendingTab) return
    if (tab === activeTab) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setPendingTab(tab)
  }

  if (intro) return <Intro onDone={finishIntro} />

  if (!user) {
    return (
      <>
        <div className="shell-bg" />
        <div className="grain" aria-hidden />
        <div className="app-shell">
          <Login />
        </div>
        <WhatsAppFab />
      </>
    )
  }

  return (
    <>
      <div className="shell-bg" />
      <div className="grain" aria-hidden />
      <div className="scroll-rail" aria-hidden>
        <span />
      </div>
      {!online ? (
        <div className="fixed left-1/2 top-0 z-[60] w-full max-w-[460px] -translate-x-1/2 bg-[#8c2a1d] px-4 pb-1.5 pt-[max(6px,env(safe-area-inset-top))] text-center text-[9.5px] font-semibold text-white">
          {t('offlineBanner')}
        </div>
      ) : null}

      <div className="app-shell">
        <div key={`${page}-${params.orderId ?? params.serviceId ?? params.packageId ?? ''}`} className="rise">
          {page === 'services' ? (
            <ServicesPage district={district} onDistrict={setDistrict} navigate={navigate} />
          ) : null}
          {page === 'category' ? <CategoryPage categoryId={params.categoryId} navigate={navigate} /> : null}
          {page === 'service' ? (
            <ServicePage
              serviceId={params.serviceId}
              packageId={params.packageId}
              district={district}
              navigate={navigate}
            />
          ) : null}
          {page === 'tracking' ? <TrackingPage orderId={params.orderId} navigate={navigate} /> : null}
          {page === 'trade' ? <TradePage navigate={navigate} /> : null}
          {page === 'trade-orders' ? <TradeOrdersPage navigate={navigate} /> : null}
          {page === 'operator' ? <OperatorPage navigate={navigate} /> : null}
          {page === 'owner' ? <OwnerPage navigate={navigate} /> : null}
          {page === 'profile' ? <ProfilePage navigate={navigate} /> : null}
        </div>
      </div>

      {showNav ? <BottomNav tabs={tabs} active={activeTab} onSelect={selectTab} /> : null}
      <WhatsAppFab />

      {toast ? (
        <div
          className={`fixed left-1/2 z-[75] -translate-x-1/2 whitespace-nowrap rounded-full bg-forest px-4 py-2 text-[11px] font-bold text-white shadow-[0_18px_34px_-14px_rgba(20,120,60,.6)] ${
            showNav ? 'bottom-[108px]' : 'bottom-[24px]'
          }`}
          role="status"
        >
          {toast.text}
        </div>
      ) : null}

      {pendingTab ? <TabTransition tab={pendingTab} /> : null}
    </>
  )
}
