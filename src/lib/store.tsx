import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import {
  categoryOf,
  demoPartners,
  districts,
  makeId,
  packageById,
  serviceById,
  tradeItems,
} from './data'
import type { CategoryId, TradeItem } from './data'
import { isOwnerIdentifier, useI18n } from './i18n'

export type Role = 'customer' | 'operator' | 'owner'

export type User = {
  id: string
  name: string
  phone: string
  email: string
  passwordHash: string
  role: Role
  village: string
  district: string
  avatar?: string
  joinedAt: string
}

export type OperatorProfile = {
  userId: string
  name: string
  phone: string
  village: string
  district: string
  lat: number
  lng: number
  categories: CategoryId[]
  machine: string
  online: boolean
  radiusKm: number
  joinedAt: string
}

export type OrderStatus = 'searching' | 'requested' | 'accepted' | 'arrived' | 'working' | 'completed' | 'cancelled'

export type Order = {
  id: string
  customerId: string
  customerName: string
  customerPhone: string
  serviceId: string
  packageId?: string
  mode: 'instant' | 'scheduled'
  date: string
  slot: string
  qty: number
  address: string
  district: string
  lat: number
  lng: number
  amount: number
  status: OrderStatus
  startOtp: string
  endOtp: string
  operatorId?: string
  operatorName?: string
  operatorPhone?: string
  simulated?: boolean
  createdAt: number
  acceptedAt?: number
  arrivedAt?: number
  workingAt?: number
  completedAt?: number
  declinedBy: string[]
}

export type TradeOrder = {
  id: string
  customerId: string
  customerName: string
  phone: string
  itemId: string
  qty: number
  amount: number
  address: string
  status: 'placed' | 'confirmed' | 'delivered'
  createdAt: number
}

export type SyncEntry = { id: string; label: string; at: number }

type State = {
  users: User[]
  sessionId: string | null
  orders: Order[]
  tradeOrders: TradeOrder[]
  profiles: OperatorProfile[]
  itemStock: Record<string, number>
  prices: Record<string, number>
  queue: SyncEntry[]
  lastSync: number | null
}

const STORAGE_KEY = 'raitha-setu-v1'

const emptyState: State = {
  users: [],
  sessionId: null,
  orders: [],
  tradeOrders: [],
  profiles: [],
  itemStock: {},
  prices: {},
  queue: [],
  lastSync: null,
}

function loadState(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyState
    const parsed = JSON.parse(raw) as Partial<State>
    return { ...emptyState, ...parsed }
  } catch {
    return emptyState
  }
}

/* Local demo only: a tiny non-cryptographic hash. Real deployments need server auth. */
function hashPassword(value: string) {
  let h = 2166136261
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return 'rs1$' + (h >>> 0).toString(36)
}

function normalizePhone(phone: string) {
  return phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
}

function otp() {
  return String(Math.floor(1000 + Math.random() * 9000))
}

function markCreated(state: State, label: string): State {
  const at = Date.now()
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { ...state, queue: [...state.queue, { id: makeId('SYN'), label, at }] }
  }
  return { ...state, lastSync: at }
}

export type AuthError = 'name' | 'phone' | 'password' | 'role' | 'creds' | 'exists' | 'owner-first'

export type SignupInput = {
  name: string
  phone: string
  email: string
  password: string
  role: 'customer' | 'operator'
  village: string
  district: string
}

export type NewOrderInput = {
  serviceId: string
  mode: 'instant' | 'scheduled'
  date: string
  slot: string
  qty: number
  address: string
  district: string
  lat: number
  lng: number
  packageId?: string
}

type StoreValue = {
  state: State
  user: User | null
  profile: OperatorProfile | null
  today: string
  online: boolean
  toast: { id: number; text: string } | null
  notify: (text: string) => void
  signup: (input: SignupInput) => AuthError | null
  login: (identifier: string, password: string) => AuthError | null
  roleOf: (identifier: string) => Role | null
  logout: () => void
  updateUser: (patch: Partial<Pick<User, 'name' | 'phone' | 'email' | 'village' | 'district' | 'avatar'>>) => void
  priceOf: (serviceId: string) => number
  stockOf: (itemId: string) => number
  createOrder: (input: NewOrderInput) => string | null
  cancelOrder: (orderId: string) => void
  orderById: (orderId: string) => Order | undefined
  activeOrder: Order | undefined
  acceptOrder: (orderId: string) => boolean
  declineOrder: (orderId: string) => void
  markArrived: (orderId: string) => void
  verifyStart: (orderId: string, code: string) => boolean
  verifyEnd: (orderId: string, code: string) => boolean
  setOnlineStatus: (online: boolean) => void
  updateOperator: (patch: Partial<Pick<OperatorProfile, 'categories' | 'machine' | 'village' | 'district' | 'lat' | 'lng' | 'radiusKm'>>) => void
  placeTradeOrder: (itemId: string, qty: number, address: string) => 'ok' | 'stock'
  setTradeStatus: (orderId: string, status: TradeOrder['status']) => void
  setStock: (itemId: string, value: number) => void
  setPrice: (serviceId: string, value: number) => void
  flushQueue: () => void
  operatorStats: (userId: string) => { completed: number; earned: number; active: number }
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n()
  const [state, setState] = useState<State>(loadState)
  const [today] = useState(() => {
    const d = new Date()
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  })
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine))
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)
  const toastTimer = useRef<number | null>(null)
  const [flushDone, setFlushDone] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* quota or private mode */
    }
  }, [state])

  useEffect(() => {
    const up = () => setOnline(true)
    const down = () => setOnline(false)
    window.addEventListener('online', up)
    window.addEventListener('offline', down)
    return () => {
      window.removeEventListener('online', up)
      window.removeEventListener('offline', down)
    }
  }, [])

  const notify = useCallback((text: string) => {
    setToast({ id: Date.now(), text })
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3000)
  }, [])

  // Offline queue: everything is written locally first; when the phone is back
  // online the queued actions are flushed in one go.
  useEffect(() => {
    if (!online || state.queue.length === 0) return
    const timer = window.setTimeout(() => {
      setState((s) => ({ ...s, queue: [], lastSync: Date.now() }))
      setFlushDone(true)
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [online, state.queue.length])

  useEffect(() => {
    if (!flushDone) return
    setFlushDone(false)
    notify(t('syncedToast'))
  }, [flushDone, notify, t])

  const user = useMemo(() => state.users.find((u) => u.id === state.sessionId) ?? null, [state.users, state.sessionId])
  const profile = useMemo(
    () => state.profiles.find((p) => p.userId === state.sessionId) ?? null,
    [state.profiles, state.sessionId],
  )

  const notifyRef = useRef(notify)
  notifyRef.current = notify

  // Demo dispatch: if no registered operator is online, the nearest seeded
  // partner accepts after a few seconds and the demo job walks the OTP stages.
  useEffect(() => {
    const timer = window.setInterval(() => {
      const now = Date.now()
      setState((prev) => {
        let dirty = false
        const orders = prev.orders.map((order) => {
          if (order.status === 'searching' && now - order.createdAt > 6000) {
            const realOnline = prev.profiles.some((p) => p.online && p.categories.includes(categoryOf(order.serviceId) as CategoryId))
            if (realOnline) return order
            const candidates = demoPartners
              .filter((p) => p.online && p.categories.includes(categoryOf(order.serviceId) as CategoryId))
              .map((p) => ({ partner: p, km: Math.sqrt((p.lat - order.lat) ** 2 + (p.lng - order.lng) ** 2) * 111 }))
              .filter((c) => c.km <= 30)
              .sort((a, b) => a.km - b.km)
            if (!candidates.length) return order
            const chosen = candidates[0].partner
            dirty = true
            return {
              ...order,
              status: 'accepted' as const,
              operatorId: chosen.id,
              operatorName: chosen.name,
              operatorPhone: chosen.phone,
              acceptedAt: now,
              simulated: true,
            }
          }
          if (order.simulated && order.status === 'accepted' && order.acceptedAt && now - order.acceptedAt > 9000) {
            dirty = true
            return { ...order, status: 'arrived' as const, arrivedAt: now }
          }
          if (order.simulated && order.status === 'arrived' && order.arrivedAt && now - order.arrivedAt > 8000) {
            dirty = true
            return { ...order, status: 'working' as const, workingAt: now }
          }
          if (order.simulated && order.status === 'working' && order.workingAt && now - order.workingAt > 22000) {
            dirty = true
            return { ...order, status: 'completed' as const, completedAt: now }
          }
          return order
        })
        return dirty ? { ...prev, orders } : prev
      })
    }, 1500)
    return () => window.clearInterval(timer)
  }, [])

  const signup: StoreValue['signup'] = useCallback(
    (input) => {
      const name = input.name.trim()
      const phone = normalizePhone(input.phone)
      const email = input.email.trim().toLowerCase()
      if (name.length < 2) return 'name'
      if (!/^[6-9]\d{9}$/.test(phone)) return 'phone'
      if (input.password.length < 6) return 'password'
      const owner = isOwnerIdentifier(phone) || isOwnerIdentifier(email)
      if (!owner && !input.role) return 'role'
      if (!owner && !input.district) return 'role'

      const exists = state.users.some((u) => normalizePhone(u.phone) === phone || (u.email && u.email === email))
      if (exists) return 'exists'

      const district = districts.find((d) => d.id === input.district) ?? districts[0]
      const id = makeId('U')
      const role: Role = owner ? 'owner' : input.role
      const newUser: User = {
        id,
        name,
        phone,
        email,
        passwordHash: hashPassword(input.password),
        role,
        village: input.village.trim() || district.villages[0],
        district: district.id,
        joinedAt: new Date().toISOString(),
      }
      const newProfile: OperatorProfile | null =
        role === 'operator'
          ? {
              userId: id,
              name,
              phone,
              village: newUser.village,
              district: district.id,
              lat: district.center[0],
              lng: district.center[1],
              categories:
                input.role === 'operator' ? ['tractor', 'labour'] : ['tractor'],
              machine: '',
              online: false,
              radiusKm: 25,
              joinedAt: newUser.joinedAt,
            }
          : null

      setState((prev) => {
        const next: State = {
          ...prev,
          users: [...prev.users, newUser],
          sessionId: id,
          profiles: newProfile ? [...prev.profiles, newProfile] : prev.profiles,
        }
        return markCreated(next, 'New account')
      })
      return null
    },
    [state.users],
  )

  const login: StoreValue['login'] = useCallback(
    (identifier, password) => {
      const id = identifier.trim().toLowerCase()
      const phone = normalizePhone(identifier)
      const account = state.users.find((u) => u.email === id || normalizePhone(u.phone) === phone)
      if (!account) {
        if (isOwnerIdentifier(identifier)) return 'owner-first'
        return 'creds'
      }
      if (account.passwordHash !== hashPassword(password)) return 'creds'
      setState((prev) => ({ ...prev, sessionId: account.id }))
      return null
    },
    [state.users],
  )

  const roleOf = useCallback(
    (identifier: string) => {
      const id = identifier.trim().toLowerCase()
      const phone = normalizePhone(identifier)
      return state.users.find((u) => u.email === id || normalizePhone(u.phone) === phone)?.role ?? null
    },
    [state.users],
  )

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, sessionId: null }))
  }, [])

  const updateUser: StoreValue['updateUser'] = useCallback(
    (patch) => {
      setState((prev) => {
        if (!prev.sessionId) return prev
        const users = prev.users.map((u) => (u.id === prev.sessionId ? { ...u, ...patch } : u))
        const profiles = prev.profiles.map((p) =>
          p.userId === prev.sessionId
            ? {
                ...p,
                name: patch.name ?? p.name,
                phone: patch.phone ? normalizePhone(patch.phone) : p.phone,
                village: patch.village ?? p.village,
                district: patch.district ?? p.district,
              }
            : p,
        )
        return markCreated({ ...prev, users, profiles }, 'Profile updated')
      })
      notify(t('saved'))
    },
    [notify, t],
  )

  const priceOf = useCallback(
    (serviceId: string) => state.prices[serviceId] ?? serviceById(serviceId)?.price ?? 0,
    [state.prices],
  )

  const stockOf = useCallback(
    (itemId: string) => {
      if (state.itemStock[itemId] !== undefined) return state.itemStock[itemId]
      return tradeItems.find((i) => i.id === itemId)?.stock ?? 0
    },
    [state.itemStock],
  )

  const createOrder: StoreValue['createOrder'] = useCallback(
    (input) => {
      if (!user) return null
      const service = serviceById(input.serviceId)
      const pkg = input.packageId ? packageById(input.packageId) : undefined
      const amount = pkg ? pkg.price : priceOf(input.serviceId) * Math.max(1, input.qty)
      if (!pkg && !service) return null
      const id = makeId('RS')
      const order: Order = {
        id,
        customerId: user.id,
        customerName: user.name,
        customerPhone: user.phone,
        serviceId: input.serviceId,
        packageId: input.packageId,
        mode: input.mode,
        date: input.date,
        slot: input.slot,
        qty: input.qty,
        address: input.address.trim(),
        district: input.district,
        lat: input.lat,
        lng: input.lng,
        amount,
        status: input.mode === 'instant' ? 'searching' : 'requested',
        startOtp: otp(),
        endOtp: otp(),
        createdAt: Date.now(),
        declinedBy: [],
      }
      setState((prev) => markCreated({ ...prev, orders: [order, ...prev.orders] }, 'New booking'))
      return id
    },
    [priceOf, user],
  )

  const cancelOrder = useCallback((orderId: string) => {
    setState((prev) =>
      markCreated(
        {
          ...prev,
          orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o)),
        },
        'Booking cancelled',
      ),
    )
  }, [])

  const orderById = useCallback((orderId: string) => state.orders.find((o) => o.id === orderId), [state.orders])

  const activeOrder = useMemo(() => {
    if (!user) return undefined
    return state.orders.find(
      (o) => o.customerId === user.id && ['searching', 'requested', 'accepted', 'arrived', 'working'].includes(o.status),
    )
  }, [state.orders, user])

  const acceptOrder = useCallback(
    (orderId: string) => {
      if (!profile) return false
      const target = state.orders.find((o) => o.id === orderId)
      if (!target || !['searching', 'requested'].includes(target.status)) return false
      setState((prev) =>
        markCreated(
          {
            ...prev,
            orders: prev.orders.map((o) =>
              o.id === orderId
                ? {
                    ...o,
                    status: 'accepted',
                    operatorId: profile.userId,
                    operatorName: profile.name,
                    operatorPhone: profile.phone,
                    acceptedAt: Date.now(),
                    simulated: false,
                  }
                : o,
            ),
          },
          'Job accepted',
        ),
      )
      return true
    },
    [profile, state.orders],
  )

  const declineOrder = useCallback(
    (orderId: string) => {
      if (!profile) return
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId ? { ...o, declinedBy: [...o.declinedBy, profile.userId] } : o,
        ),
      }))
    },
    [profile],
  )

  const markArrived = useCallback((orderId: string) => {
    setState((prev) =>
      markCreated(
        {
          ...prev,
          orders: prev.orders.map((o) =>
            o.id === orderId && o.status === 'accepted' ? { ...o, status: 'arrived', arrivedAt: Date.now() } : o,
          ),
        },
        'Operator arrived',
      ),
    )
  }, [])

  const verifyStart = useCallback(
    (orderId: string, code: string) => {
      const target = state.orders.find((o) => o.id === orderId)
      if (!target || target.startOtp !== code.trim()) return false
      setState((prev) =>
        markCreated(
          {
            ...prev,
            orders: prev.orders.map((o) =>
              o.id === orderId ? { ...o, status: 'working', workingAt: Date.now() } : o,
            ),
          },
          'Job started',
        ),
      )
      return true
    },
    [state.orders],
  )

  const verifyEnd = useCallback(
    (orderId: string, code: string) => {
      const target = state.orders.find((o) => o.id === orderId)
      if (!target || target.endOtp !== code.trim()) return false
      setState((prev) =>
        markCreated(
          {
            ...prev,
            orders: prev.orders.map((o) =>
              o.id === orderId ? { ...o, status: 'completed', completedAt: Date.now() } : o,
            ),
          },
          'Job completed',
        ),
      )
      return true
    },
    [state.orders],
  )

  const setOnlineStatus = useCallback((onlineNow: boolean) => {
    setState((prev) =>
      ({
        ...prev,
        profiles: prev.profiles.map((p) => (p.userId === prev.sessionId ? { ...p, online: onlineNow } : p)),
      }) as State,
    )
  }, [])

  const updateOperator: StoreValue['updateOperator'] = useCallback(
    (patch) => {
      setState((prev) =>
        markCreated(
          {
            ...prev,
            profiles: prev.profiles.map((p) => (p.userId === prev.sessionId ? { ...p, ...patch } : p)),
          },
          'Operator profile updated',
        ),
      )
      notify(t('saved'))
    },
    [notify, t],
  )

  const placeTradeOrder: StoreValue['placeTradeOrder'] = useCallback(
    (itemId, qty, address) => {
      if (!user) return 'stock'
      const item = tradeItems.find((i) => i.id === itemId)
      if (!item) return 'stock'
      const current = state.itemStock[itemId] ?? item.stock
      if (qty < 1 || qty > current) return 'stock'
      const order: TradeOrder = {
        id: makeId('TR'),
        customerId: user.id,
        customerName: user.name,
        phone: user.phone,
        itemId,
        qty,
        amount: item.price * qty,
        address: address.trim() || `${user.village}, ${user.district}`,
        status: 'placed',
        createdAt: Date.now(),
      }
      setState((prev) =>
        markCreated(
          {
            ...prev,
            tradeOrders: [order, ...prev.tradeOrders],
            itemStock: { ...prev.itemStock, [itemId]: current - qty },
          },
          'Trade order',
        ),
      )
      return 'ok'
    },
    [state.itemStock, user],
  )

  const setTradeStatus = useCallback((orderId: string, status: TradeOrder['status']) => {
    setState((prev) =>
      markCreated(
        {
          ...prev,
          tradeOrders: prev.tradeOrders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        },
        'Trade order updated',
      ),
    )
  }, [])

  const setStock = useCallback((itemId: string, value: number) => {
    setState((prev) =>
      markCreated(
        { ...prev, itemStock: { ...prev.itemStock, [itemId]: Math.max(0, Math.round(value)) } },
        'Stock updated',
      ),
    )
  }, [])

  const setPrice = useCallback((serviceId: string, value: number) => {
    setState((prev) =>
      markCreated(
        { ...prev, prices: { ...prev.prices, [serviceId]: Math.max(1, Math.round(value)) } },
        'Price updated',
      ),
    )
  }, [])

  const flushQueue = useCallback(() => {
    if (state.queue.length === 0) return
    setState((prev) => ({ ...prev, queue: [], lastSync: Date.now() }))
    notify(t('syncedToast'))
  }, [notify, state.queue.length, t])

  const operatorStats = useCallback(
    (userId: string) => {
      const jobs = state.orders.filter((o) => o.operatorId === userId && o.status === 'completed')
      return {
        completed: jobs.length,
        earned: jobs.reduce((sum, o) => sum + Math.round(o.amount * 0.92), 0),
        active: state.orders.filter(
          (o) => o.operatorId === userId && ['accepted', 'arrived', 'working'].includes(o.status),
        ).length,
      }
    },
    [state.orders],
  )

  const value: StoreValue = {
    state,
    user,
    profile,
    today,
    online,
    toast,
    notify,
    signup,
    login,
    roleOf,
    logout,
    updateUser,
    priceOf,
    stockOf,
    createOrder,
    cancelOrder,
    orderById,
    activeOrder,
    acceptOrder,
    declineOrder,
    markArrived,
    verifyStart,
    verifyEnd,
    setOnlineStatus,
    updateOperator,
    placeTradeOrder,
    setTradeStatus,
    setStock,
    setPrice,
    flushQueue,
    operatorStats,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}

export function stockTone(item: TradeItem, stock: number) {
  if (stock === 0) return 'out'
  if (stock <= Math.max(3, Math.round(item.stock * 0.15))) return 'low'
  return 'ok'
}
