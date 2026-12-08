import { ArrowRight, MapPin, ShieldCheck, Sprout, Tractor } from 'lucide-react'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

import { districts } from '../lib/data'
import { useI18n, isOwnerIdentifier } from '../lib/i18n'
import { useStore } from '../lib/store'
import type { AuthError } from '../lib/store'
import { Labeled, LangSwitch, Logo } from './ui'

type Mode = 'login' | 'signup'
type Role = 'customer' | 'operator'
type ErrorCode = AuthError | 'mismatch'

export function Login() {
  const { t, l } = useI18n()
  const { login, signup, roleOf } = useStore()
  const [mode, setMode] = useState<Mode>('login')
  const [role, setRole] = useState<Role>('customer')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<ErrorCode | null>(null)
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({
    identifier: '',
    name: '',
    phone: '',
    email: '',
    password: '',
    village: '',
    district: 'mandya',
  })

  const ownerDetected = isOwnerIdentifier(form.identifier) || isOwnerIdentifier(form.phone) || isOwnerIdentifier(form.email)

  const messages: Record<ErrorCode, string> = {
    name: t('errName'),
    phone: t('errPhone'),
    password: t('errPassword'),
    role: t('errRole'),
    creds: t('errCreds'),
    exists: t('errExists'),
    'owner-first': t('errOwnerFirst'),
    mismatch: t('errMismatch'),
  }

  const update = (key: keyof typeof form) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }))
    setError(null)
  }

  function switchMode(next: Mode) {
    setMode(next)
    setError(null)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    window.setTimeout(() => {
      if (mode === 'login') {
        const registered = roleOf(form.identifier)
        const typedOwner = isOwnerIdentifier(form.identifier)
        if (registered && registered !== 'owner' && !typedOwner && registered !== role) {
          setBusy(false)
          setError('mismatch')
          return
        }
        const failure = login(form.identifier, form.password)
        setBusy(false)
        if (failure) setError(failure)
        return
      }
      const failure = signup({
        name: form.name,
        phone: form.phone,
        email: form.email,
        password: form.password,
        role,
        village: form.village,
        district: form.district,
      })
      setBusy(false)
      if (failure) setError(failure)
    }, 320)
  }

  return (
    <div className="page" style={{ paddingBottom: 30 }}>
      <div className="relative h-[236px] overflow-hidden">
        <img
          src="/images/intro-tractor.jpg"
          alt="Tractor working in a paddy field"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: '64% 58%' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,21,12,.62) 0%, rgba(6,21,12,.2) 42%, rgba(241,250,236,.97) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between px-5 pt-[max(16px,env(safe-area-inset-top))]">
          <div className="flex items-center gap-2.5">
            <Logo size={38} />
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.26em] text-lime">Raitha Setu</p>
              <p className="text-[11.5px] font-semibold text-white/80">ರೈತ ಸೇತು · Karnataka</p>
            </div>
          </div>
          <LangSwitch />
        </div>
        <div className="absolute inset-x-0 bottom-6 px-5">
          <h1 className="display text-[30px] leading-[1.05] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,.45)]">
            {t('appName')}
          </h1>
          <p className="mt-1.5 max-w-[290px] text-[12px] font-medium leading-relaxed text-white/85">{t('appTag')}</p>
        </div>
      </div>

      <div className="relative -mt-5 rounded-t-[30px] bg-paper px-5 pt-5">
        <div className="seg mb-4">
          <button type="button" data-on={mode === 'login'} onClick={() => switchMode('login')}>
            {t('login')}
          </button>
          <button type="button" data-on={mode === 'signup'} onClick={() => switchMode('signup')}>
            {t('createAccount')}
          </button>
        </div>

        <div className="mb-4">
          <p className="field-label">{t('roleTitle')}</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`relative rounded-2xl border p-3 text-left transition ${
                role === 'customer'
                  ? 'border-leaf bg-white shadow-[0_10px_24px_-18px_rgba(15,60,30,.6)]'
                  : 'border-line bg-white/60'
              }`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-xl ${
                  role === 'customer' ? 'bg-leaf text-white' : 'bg-wash text-muted'
                }`}
              >
                <Sprout size={17} />
              </span>
              <span className="mt-2 block text-[12.5px] font-extrabold leading-tight text-ink">{t('roleSeeker')}</span>
              <span className="mt-0.5 block text-[10px] leading-snug text-muted">{t('roleSeekerSub')}</span>
              {role === 'customer' ? (
                <span className="absolute right-2.5 top-2.5 grid h-4 w-4 place-items-center rounded-full bg-leaf text-[8px] text-white">
                  ✓
                </span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={() => setRole('operator')}
              className={`relative rounded-2xl border p-3 text-left transition ${
                role === 'operator'
                  ? 'border-[#3f8fc4] bg-white shadow-[0_10px_24px_-18px_rgba(20,60,90,.6)]'
                  : 'border-line bg-white/60'
              }`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-xl ${
                  role === 'operator' ? 'bg-[#2f7fb2] text-white' : 'bg-wash text-muted'
                }`}
              >
                <Tractor size={17} />
              </span>
              <span className="mt-2 block text-[12.5px] font-extrabold leading-tight text-ink">{t('roleProvider')}</span>
              <span className="mt-0.5 block text-[10px] leading-snug text-muted">{t('roleProviderSub')}</span>
              {role === 'operator' ? (
                <span className="absolute right-2.5 top-2.5 grid h-4 w-4 place-items-center rounded-full bg-[#2f7fb2] text-[8px] text-white">
                  ✓
                </span>
              ) : null}
            </button>
          </div>
          {mode === 'login' ? (
            <p className="small-note mt-2">
              {t('signingInAs')}: <b className="text-ink">{role === 'customer' ? t('roleCustomer') : t('roleOperator')}</b>
            </p>
          ) : null}
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === 'login' ? (
            <Labeled label={t('ownerEmailPlaceholder')}>
              <input
                className="field"
                value={form.identifier}
                onChange={update('identifier')}
                placeholder={t('ownerEmailPlaceholder')}
                autoComplete="username"
                inputMode="email"
              />
            </Labeled>
          ) : (
            <>
              <Labeled label={t('name')}>
                <input className="field" value={form.name} onChange={update('name')} placeholder="Ravi Kumar" autoComplete="name" />
              </Labeled>
              <Labeled label={t('phone')}>
                <input
                  className="field"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="98450 00000"
                  inputMode="tel"
                  autoComplete="tel"
                />
              </Labeled>
              <Labeled label={t('email')}>
                <input className="field" value={form.email} onChange={update('email')} placeholder="you@example.com" inputMode="email" />
              </Labeled>
            </>
          )}

          <Labeled label={t('password')}>
            <div className="relative">
              <input
                className="field pr-16"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={update('password')}
                placeholder="••••••"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-[10.5px] font-extrabold text-leaf-deep"
              >
                {showPassword ? t('hide') : t('show')}
              </button>
            </div>
          </Labeled>

          {mode === 'signup' ? (
            <div className="grid grid-cols-2 gap-2">
              <Labeled label={t('village')}>
                <input className="field" value={form.village} onChange={update('village')} placeholder="Maddur" />
              </Labeled>
              <Labeled label={t('district')}>
                <select className="field" value={form.district} onChange={update('district')}>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {l(d.name)}
                    </option>
                  ))}
                </select>
              </Labeled>
            </div>
          ) : null}

          {ownerDetected ? (
            <div className="flex items-start gap-2.5 rounded-2xl border border-[#c9b6f2] bg-[#f4eeff] p-3">
              <ShieldCheck size={16} className="mt-0.5 flex-none text-[#5b3aa8]" />
              <div>
                <p className="text-[11.5px] font-extrabold text-[#402579]">{t('ownerDetected')}</p>
                <p className="mt-0.5 text-[10.5px] leading-snug text-[#5b4a80]">{t('ownerOnlyNote')}</p>
              </div>
            </div>
          ) : null}

          {error ? (
            <p className="rounded-xl border border-[#f1c9c2] bg-[#fbeae6] px-3 py-2.5 text-[11.5px] font-semibold text-[#a42c1e]">
              {messages[error]}
            </p>
          ) : null}

          <button type="submit" disabled={busy} className="btn btn-primary w-full">
            {busy ? t('loading') : mode === 'login' ? t('login') : t('createAccount')}
            {!busy ? <ArrowRight size={16} /> : null}
          </button>
        </form>

        <button
          type="button"
          onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
          className="mt-3 w-full text-center text-[11.5px] font-bold text-leaf-deep"
        >
          {mode === 'login' ? t('switchSignup') : t('switchLogin')}
        </button>

        <div className="mt-5 flex items-center justify-center gap-1.5 text-[10px] text-muted">
          <MapPin size={11} />
          <span>Mandya · Ramanagara · Bengaluru Rural</span>
        </div>

        <p className="mt-4 text-center text-[10px] leading-relaxed text-muted">{t('secureNote')}</p>

        <a
          href="https://chat.whatsapp.com/B7HULDupfib4HJDaCtQDYC"
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-[#bfe8c9] bg-[#eafbf0] px-3 py-2.5 text-[11.5px] font-extrabold text-[#136b39]"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#25a85a] text-white">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden>
              <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.2-3.8-4.3-4-.1-.2-1-1.3-1-2.5s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.1.2.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.3.1.2.1.7-.1 1.4z" />
            </svg>
          </span>
          {t('community')}
        </a>
      </div>
    </div>
  )
}
