import {
  BadgeCheck,
  CircleUserRound,
  CloudOff,
  Images,
  Languages,
  LogOut,
  MessageCircle,
  Navigation,
  RefreshCw,
  ShieldCheck,
  Tractor,
  Upload,
  Wifi,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'

import { LangSwitch, Logo, SectionHead } from '../components/ui'
import { districts } from '../lib/data'
import { formatDate, isOwnerIdentifier, useI18n } from '../lib/i18n'
import type { Navigate } from '../lib/pages'
import { useStore } from '../lib/store'

export function ProfilePage({ navigate }: { navigate: Navigate }) {
  const { t, l, lang, setLang } = useI18n()
  const { user, profile, state, online, updateUser, logout, flushQueue, notify } = useStore()
  const [name, setName] = useState(user?.name ?? '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [village, setVillage] = useState(user?.village ?? '')
  const [district, setDistrict] = useState(user?.district ?? 'mandya')
  const [avatar, setAvatar] = useState(user?.avatar ?? '')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return
    setName(user.name)
    setPhone(user.phone)
    setEmail(user.email)
    setVillage(user.village)
    setDistrict(user.district)
    setAvatar(user.avatar ?? '')
  }, [user])

  if (!user) return null

  const ownerOK = user.role === 'owner' && (isOwnerIdentifier(user.email) || isOwnerIdentifier(user.phone))

  async function pickPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const data = await resizeImage(file)
      setAvatar(data)
    } catch {
      setError(t('photo'))
    }
  }

  function save() {
    setError('')
    if (name.trim().length < 2) {
      setError(t('errName'))
      return
    }
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''))) {
      setError(t('errPhone'))
      return
    }
    updateUser({ name: name.trim(), phone, email, village, district, avatar })
  }

  return (
    <div className="page">
      <header className="flex items-start justify-between px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2.5">
          <Logo size={40} />
          <div>
            <p className="eyebrow">{t('profile')}</p>
            <p className="text-[15px] font-extrabold leading-tight text-ink">{t('profileTitle')}</p>
          </div>
        </div>
        <LangSwitch />
      </header>

      <section className="px-5 pt-4">
        <div className="card overflow-hidden">
          <div
            className="relative px-4 pb-4 pt-4"
            style={{ background: 'linear-gradient(135deg,#123c25 0%,#0b2416 70%)' }}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                {avatar ? (
                  <img src={avatar} alt="" className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/30" />
                ) : (
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-lime/20 text-[24px] font-extrabold text-lime ring-2 ring-white/20">
                    {user.name.slice(0, 1).toUpperCase()}
                  </div>
                )}
                <label className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-[#0d2a1a] bg-lime text-forest">
                  <Upload size={11} />
                  <input type="file" accept="image/*" className="hidden" onChange={pickPhoto} />
                </label>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-extrabold text-white">{user.name}</p>
                <p className="text-[11px] text-white/60">+91 {user.phone}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="rounded-full bg-lime/15 px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.1em] text-lime">
                    {user.role === 'owner' ? t('roleOwner') : user.role === 'operator' ? t('roleOperator') : t('roleCustomer')}
                  </span>
                  <span className="flex items-center gap-1 text-[8.5px] text-white/50">
                    <BadgeCheck size={9} /> {formatDate(user.joinedAt, lang)}
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[9px] text-white/45">
              <Navigation size={9} /> {l(districts.find((d) => d.id === district)?.name ?? districts[0].name)}
            </p>
          </div>

          <div className="space-y-2.5 p-4">
            {avatar ? (
              <button onClick={() => setAvatar('')} className="flex items-center gap-1.5 text-[10px] font-bold text-muted">
                <Images size={11} /> {t('removePhoto')}
              </button>
            ) : (
              <p className="text-[9.5px] text-muted">{t('uploadPhoto')} · JPG / PNG</p>
            )}
            <div>
              <label className="field-label">{t('name')}</label>
              <input className="field" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="field-label">{t('phone')}</label>
                <input className="field" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" />
              </div>
              <div>
                <label className="field-label">{t('village')}</label>
                <input className="field" value={village} onChange={(e) => setVillage(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="field-label">{t('email')}</label>
              <input className="field" value={email} onChange={(e) => setEmail(e.target.value)} inputMode="email" />
            </div>
            <div>
              <label className="field-label">{t('district')}</label>
              <select className="field" value={district} onChange={(e) => setDistrict(e.target.value)}>
                {districts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {l(d.name)}
                  </option>
                ))}
              </select>
            </div>
            {error ? (
              <p className="rounded-xl border border-[#f1c9c2] bg-[#fbeae6] px-3 py-2 text-[11px] font-semibold text-[#a42c1e]">
                {error}
              </p>
            ) : null}
            <button onClick={save} className="btn btn-primary w-full">
              {t('saveChanges')}
            </button>
          </div>
        </div>
      </section>

      <section className="px-5 pt-4">
        <div className="card p-4">
          <div className="flex items-center gap-2">
            <Languages size={15} className="text-leaf" />
            <p className="text-[12px] font-extrabold text-ink">{t('language')}</p>
            <span className="ml-auto text-[9px] text-muted">English · ಕನ್ನಡ</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(['en', 'kn'] as const).map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`rounded-xl border px-3 py-2 text-[11px] font-extrabold ${
                  lang === code ? 'border-leaf bg-[#f2f9ec] text-leaf-deep' : 'border-line text-muted'
                }`}
              >
                {code === 'en' ? 'English' : 'ಕನ್ನಡ'}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pt-4">
        <div className="card p-4">
          <div className="flex items-center gap-2">
            {online ? <Wifi size={15} className="text-leaf" /> : <CloudOff size={15} className="text-[#a42c1e]" />}
            <p className="text-[12px] font-extrabold text-ink">{t('offlineSync')}</p>
            <span className={`ml-auto pill ${online ? 'pill-ok' : 'pill-bad'}`}>{online ? t('online') : t('offline')}</span>
          </div>
          <p className="mt-1.5 text-[10px] leading-relaxed text-muted">{t('offlineSyncSub')}</p>
          <div className="mt-2 flex items-center justify-between rounded-xl bg-paper px-3 py-2">
            <div>
              <p className="text-[8.5px] font-extrabold uppercase tracking-wide text-muted">{t('pendingChanges')}</p>
              <p className="text-[12px] font-extrabold text-ink">
                {state.queue.length > 0 ? `${state.queue.length} ${t('pendingChanges')}` : t('allSynced')}
              </p>
            </div>
            <button
              onClick={flushQueue}
              disabled={state.queue.length === 0}
              className="btn btn-sm btn-ghost !text-[10px]"
            >
              <RefreshCw size={11} /> {t('syncNow')}
            </button>
          </div>
          <p className="mt-1.5 text-[9px] text-muted">
            {t('lastSynced')}:{' '}
            {state.lastSync ? new Date(state.lastSync).toLocaleTimeString(lang === 'kn' ? 'kn-IN' : 'en-IN') : '—'}
          </p>
        </div>
      </section>

      {profile ? (
        <section className="px-5 pt-4">
          <button onClick={() => navigate('operator')} className="card flex w-full items-center gap-2.5 p-3.5 text-left">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e6f0f8] text-[#2f7fb2]">
              <Tractor size={16} />
            </span>
            <div className="flex-1">
              <p className="text-[12px] font-extrabold text-ink">{t('operatorTools')}</p>
              <p className="text-[9.5px] text-muted">{profile.machine || t('roleProviderSub')}</p>
            </div>
            <span className="text-[10px] font-extrabold text-leaf-deep">{t('viewAll')}</span>
          </button>
        </section>
      ) : null}

      {ownerOK ? (
        <section className="px-5 pt-2">
          <button onClick={() => navigate('owner')} className="card flex w-full items-center gap-2.5 p-3.5 text-left">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#efe9fb] text-[#6b46b8]">
              <ShieldCheck size={16} />
            </span>
            <div className="flex-1">
              <p className="text-[12px] font-extrabold text-ink">{t('ownerTools')}</p>
              <p className="text-[9.5px] text-muted">{t('ownerSub')}</p>
            </div>
            <span className="text-[10px] font-extrabold text-leaf-deep">{t('viewAll')}</span>
          </button>
        </section>
      ) : null}

      <section className="px-5 pt-4">
        <div className="card p-4">
          <SectionHead title={t('community')} sub={t('communitySub')} />
          <a
            href="https://chat.whatsapp.com/B7HULDupfib4HJDaCtQDYC"
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark w-full"
          >
            <MessageCircle size={15} /> {t('community')}
          </a>
        </div>
      </section>

      <section className="px-5 pt-4">
        <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2.5">
          <CircleUserRound size={14} className="text-muted" />
          <p className="text-[9.5px] leading-snug text-muted">{t('aboutText')}</p>
        </div>
        <p className="mt-2 text-center text-[9px] text-muted">
          {t('version')} 1.0 · {t('savedOnDevice')}
        </p>
        <button
          onClick={() => {
            logout()
            notify(t('logout'))
          }}
          className="btn btn-danger mt-3 w-full"
        >
          <LogOut size={14} /> {t('logout')}
        </button>
      </section>
    </div>
  )
}

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const image = new Image()
      image.onload = () => {
        const size = 180
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(String(reader.result))
          return
        }
        const min = Math.min(image.width, image.height)
        ctx.drawImage(image, (image.width - min) / 2, (image.height - min) / 2, min, min, 0, 0, size, size)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      image.onerror = reject
      image.src = String(reader.result)
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
