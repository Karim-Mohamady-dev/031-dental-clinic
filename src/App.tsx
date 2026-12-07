import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { en, ar } from './i18n'
import {
  ArrowRight,
  ArrowUp,
  CalendarCheck,
  CaretDown,
  Check,
  CheckCircle,
  Clock,
  Globe,
  List,
  MapPin,
  Phone,
  Sparkle,
  Star,
  Tooth,
  X,
} from '@phosphor-icons/react'

type Dict = typeof en
type Lang = 'en' | 'ar'
type Legal = 'privacy' | 'terms' | 'cookies' | null

const SLUG = '031-dental-clinic'
const PHONE_RE = /^[0-9+\s()-]{7,}$/

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('is-visible')
            io.disconnect()
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal min-w-0 ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-[12px] bg-blue">
        <Tooth size={18} weight="fill" className="text-white" />
      </span>
      <span className="font-display text-[19px] font-bold tracking-[-0.03em] text-ink">BrightSmile</span>
    </span>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [legal, setLegal] = useState<Legal>(null)
  const [cookie, setCookie] = useState<'accepted' | 'declined' | null>(null)
  const [menu, setMenu] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [phone, setPhone] = useState('')
  const [formState, setFormState] = useState<'idle' | 'error' | 'sent'>('idle')
  const [formError, setFormError] = useState('')

  const t: Dict = lang === 'en' ? en : ar
  const rtl = lang === 'ar'

  useEffect(() => {
    const savedLang = localStorage.getItem(`lang-${SLUG}`)
    if (savedLang === 'ar' || savedLang === 'en') setLang(savedLang)
    const savedCookie = localStorage.getItem(`cookie-${SLUG}`)
    if (savedCookie === 'accepted' || savedCookie === 'declined') setCookie(savedCookie)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    document.title = t.meta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', t.meta.description)
    localStorage.setItem(`lang-${SLUG}`, lang)
  }, [lang, rtl, t])

  useEffect(() => {
    if (!legal) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [legal])

  const chooseCookie = (value: 'accepted' | 'declined') => {
    localStorage.setItem(`cookie-${SLUG}`, value)
    setCookie(value)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!phone.trim()) {
      setFormState('error')
      setFormError(t.cta.errRequired)
      return
    }
    if (!PHONE_RE.test(phone.trim())) {
      setFormState('error')
      setFormError(t.cta.errPhone)
      return
    }
    setFormState('sent')
    setFormError('')
  }

  const navLinks: [string, string][] = [
    ['#services', t.nav.services],
    ['#prices', t.nav.prices],
    ['#team', t.nav.team],
    ['#faq', t.nav.faq],
  ]

  return (
    <div className="min-h-screen bg-snow text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-full focus:bg-blue focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.nav.skip}
      </a>

      <div className="border-b border-line bg-ice/70">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-6 gap-y-1 px-5 py-2 text-[11.5px] text-mute sm:px-8">
          <span className="flex items-center gap-1.5">
            <Clock size={12} className="text-blue" />
            {t.topbar.hours}
          </span>
          <span className="flex items-center gap-1.5">
            <Phone size={12} className="text-blue" />
            <span className="tabular">{t.topbar.phone}</span>
          </span>
          <span className="ms-auto flex items-center gap-1.5 rounded-full bg-coral/15 px-2.5 py-0.5 font-semibold text-[#a3411f]">
            <Sparkle size={11} weight="fill" />
            {t.topbar.emergency}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-snow/95 backdrop-blur">
        <div className="mx-auto flex h-[66px] max-w-[1180px] items-center gap-6 px-5 sm:px-8">
          <a href="#top" className="focus-ring rounded-sm">
            <Logo />
          </a>
          <nav className="ms-auto hidden items-center gap-7 text-[13.5px] text-mute lg:flex">
            {navLinks.map(([href, label]) => (
              <a key={href} href={href} className="transition hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-2 lg:ms-0">
            <button
              type="button"
              onClick={() => setLang(rtl ? 'en' : 'ar')}
              className="focus-ring flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[12.5px] font-medium text-mute transition hover:border-blue/40 hover:text-ink"
              aria-label={t.nav.language}
            >
              <Globe size={14} />
              {rtl ? 'English' : 'عربي'}
            </button>
            <a
              href="#cta"
              className="focus-ring hidden h-9 items-center gap-1.5 rounded-full bg-blue px-4 text-[13px] font-semibold text-white transition hover:bg-blue2 sm:flex"
            >
              {t.nav.cta}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </a>
            <button
              type="button"
              onClick={() => setMenu((v) => !v)}
              aria-label={menu ? t.nav.close : t.nav.menu}
              className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden"
            >
              {menu ? <X size={16} /> : <List size={16} />}
            </button>
          </div>
        </div>
        {menu && (
          <div className="border-t border-line px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-[14px] text-mute">
              {navLinks.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMenu(false)} className="hover:text-ink">
                  {label}
                </a>
              ))}
              <a
                href="#cta"
                onClick={() => setMenu(false)}
                className="mt-1 inline-flex h-10 items-center justify-center rounded-full bg-blue text-[13.5px] font-semibold text-white"
              >
                {t.nav.cta}
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="border-b border-line">
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:pb-24">
            <div className="min-w-0">
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1 className="display mt-5 max-w-[15ch] text-ink">{t.hero.title}</h1>
              <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.68] text-mute">{t.hero.sub}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#cta"
                  className="focus-ring inline-flex h-12 items-center gap-2 rounded-full bg-blue px-6 text-[14.5px] font-semibold text-white transition hover:bg-blue2"
                >
                  {t.hero.cta}
                  <ArrowRight size={16} className="rtl:rotate-180" />
                </a>
                <a
                  href="#prices"
                  className="focus-ring inline-flex h-12 items-center gap-2 rounded-full border border-blue/25 px-5 text-[14px] font-medium text-blue transition hover:border-blue/60"
                >
                  {t.hero.secondary}
                </a>
              </div>
              <p className="mt-9 text-[12.5px] text-mute">{t.hero.proof}</p>
            </div>

            <Reveal>
              <div>
                <div className="relative">
                  <img
                    src="/photos/room.jpg"
                    alt=""
                    className="aspect-[5/4] w-full rounded-[24px] object-cover"
                    loading="lazy"
                  />
                  <div className="absolute -bottom-5 start-4 flex items-center gap-3 rounded-[14px] border border-line bg-snow px-4 py-3 shadow-[0_20px_50px_-30px_rgba(27,37,54,.6)]">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mint">
                    <CalendarCheck size={17} weight="fill" className="text-[#1f7a5f]" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-mute">{t.hero.slotLabel}</span>
                    <span className="block text-[13.5px] font-semibold leading-tight">{t.hero.slotValue}</span>
                    <span className="block text-[11px] text-mute">{t.hero.slotSub}</span>
                    </span>
                  </div>
                </div>
                <p className="mt-14 text-[11px] text-mute">{t.hero.photoCaption}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Facts */}
        <section className="border-b border-line bg-ice/50">
          <dl className="mx-auto grid max-w-[1180px] grid-cols-2 gap-y-6 px-5 py-8 sm:grid-cols-4 sm:px-8">
            {t.facts.map((f) => (
              <div key={f.l} className="border-s border-line ps-4 first:border-s-0 first:ps-0 sm:ps-6">
                <dt className="font-display text-[26px] font-bold leading-none tracking-[-0.03em] tabular">{f.v}</dt>
                <dd className="mt-1.5 text-[11.5px] leading-snug text-mute">{f.l}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Services */}
        <section id="services" className="border-b border-line">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="eyebrow">{t.services.eyebrow}</p>
                <h2 className="h-section mt-4">{t.services.title}</h2>
              </div>
              <p className="max-w-[52ch] text-[15px] leading-[1.7] text-mute lg:pb-2">{t.services.sub}</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.services.items.map((s, i) => (
                <Reveal key={s.t} delay={i * 50}>
                  <div className="flex h-full flex-col rounded-[18px] border border-line bg-snow p-5 transition hover:border-blue/35 hover:bg-ice/30">
                    <div className="flex items-center justify-between">
                      <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-ice text-blue">
                        <Tooth size={16} weight="fill" />
                      </span>
                      <span className="text-[11px] font-medium text-mute tabular">{s.meta}</span>
                    </div>
                    <h3 className="mt-3.5 font-display text-[16.5px] font-bold tracking-[-0.02em]">{s.t}</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-mute">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* First visit */}
        <section className="border-b border-line bg-ice/50">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="eyebrow">{t.firstvisit.eyebrow}</p>
                <h2 className="h-section mt-4">{t.firstvisit.title}</h2>
              </div>
              <p className="max-w-[52ch] text-[15px] leading-[1.7] text-mute lg:pb-2">{t.firstvisit.sub}</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {t.firstvisit.steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 60}>
                  <div className="h-full rounded-[18px] bg-snow p-5 shadow-[0_1px_0_rgba(27,37,54,.04)]">
                    <span className="font-display text-[12px] font-bold text-coral">{s.n}</span>
                    <h3 className="mt-2 font-display text-[16px] font-bold tracking-[-0.02em]">{s.t}</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-mute">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="border-b border-line">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{t.team.eyebrow}</p>
                <h2 className="h-section mt-4">{t.team.title}</h2>
              </div>
              <p className="max-w-[42ch] text-[15px] leading-[1.7] text-mute">{t.team.sub}</p>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {t.team.items.map((m, i) => (
                <Reveal key={m.name} delay={i * 70}>
                  <div className="flex h-full gap-4 rounded-[20px] border border-line bg-snow p-5">
                    <img
                      src={i === 0 ? '/photos/dentist-1.jpg' : '/photos/dentist-2.jpg'}
                      alt={m.name}
                      className="h-24 w-20 shrink-0 rounded-[14px] object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-display text-[15.5px] font-bold tracking-[-0.02em]">{m.name}</p>
                      <p className="mt-0.5 text-[11.5px] text-blue">{m.role}</p>
                      <p className="mt-2.5 text-[13px] leading-[1.7] text-mute">“{m.text}”</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-mute">{t.team.note}</p>
          </div>
        </section>

        {/* Prices */}
        <section id="prices" className="border-b border-line bg-ice/50">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="eyebrow">{t.prices.eyebrow}</p>
                <h2 className="h-section mt-4">{t.prices.title}</h2>
              </div>
              <p className="max-w-[52ch] text-[15px] leading-[1.7] text-mute lg:pb-2">{t.prices.sub}</p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="overflow-hidden rounded-[18px] border border-line bg-snow">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-line">
                      {t.prices.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 text-start text-[10.5px] font-bold uppercase tracking-[0.12em] text-mute">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.prices.rows.map((r) => (
                      <tr key={r.a} className="border-b border-line last:border-b-0">
                        <td className="px-4 py-3 text-[13.5px] font-medium">{r.a}</td>
                        <td className="px-4 py-3 text-[13.5px] tabular">{r.b}</td>
                        <td className="px-4 py-3 text-[12.5px] text-mute">{r.c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-[18px] bg-blue p-6 text-white">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">{t.prices.planTitle}</p>
                  <Star size={16} weight="fill" className="text-coral" />
                </div>
                <p className="mt-3 font-display text-[32px] font-bold leading-none tracking-[-0.03em] tabular">{t.prices.planPrice}</p>
                <p className="mt-1.5 text-[12px] text-white/70">{t.prices.planPer}</p>
                <p className="mt-3 text-[13px] text-white/85">{t.prices.planDesc}</p>
                <ul className="mt-4 space-y-2.5 border-t border-white/20 pt-4">
                  {t.prices.planIncludes.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[12.5px] leading-snug text-white/90">
                      <Check size={13} weight="bold" className="mt-0.5 shrink-0 text-coral" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta"
                  className="focus-ring mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-white text-[13px] font-semibold text-blue transition hover:bg-ice"
                >
                  {t.prices.planCta}
                </a>
                <p className="mt-3 text-[10.5px] leading-relaxed text-white/60">{t.prices.planNote}</p>
              </div>
            </div>
            <p className="mt-4 text-[11px] text-mute">{t.prices.note}</p>
          </div>
        </section>

        {/* Stories */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{t.stories.eyebrow}</p>
                <h2 className="h-section mt-4">{t.stories.title}</h2>
              </div>
              <p className="text-[11.5px] text-mute">{t.stories.note}</p>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {t.stories.items.map((s, i) => (
                <Reveal key={s.name} delay={i * 70}>
                  <figure className="h-full rounded-[18px] border border-line bg-snow p-5">
                    <div className="flex gap-0.5 text-coral">
                      {[0, 1, 2, 3, 4].map((n) => (
                        <Star key={n} size={13} weight="fill" />
                      ))}
                    </div>
                    <blockquote className="mt-3 text-[14.5px] leading-[1.7] text-ink/90">“{s.text}”</blockquote>
                    <figcaption className="mt-3 text-[12px] text-mute">
                      <span className="font-semibold text-ink">{s.name}</span> · {s.role}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b border-line bg-ice/50">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="eyebrow">{t.faq.eyebrow}</p>
              <h2 className="h-section mt-4">{t.faq.title}</h2>
              <p className="mt-4 max-w-[32ch] text-[14px] leading-[1.7] text-mute">{t.faq.sub}</p>
            </div>
            <div className="space-y-2.5">
              {t.faq.items.map((item, i) => {
                const open = openFaq === i
                return (
                  <div key={item.q} className="rounded-[14px] border border-line bg-snow">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      className="focus-ring flex w-full items-start justify-between gap-5 px-4 py-3.5 text-start"
                    >
                      <span className="text-[14px] font-semibold leading-snug">{item.q}</span>
                      <CaretDown size={15} className={`mt-0.5 shrink-0 text-blue transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <p className="px-4 pb-4 text-[13px] leading-[1.75] text-mute">{item.a}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="cta" className="bg-blue text-white">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-white/70">{t.brand}</p>
                <h2 className="display mt-4 text-white">{t.cta.title}</h2>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-white/85">{t.cta.sub}</p>
                <div className="mt-7 flex flex-wrap gap-x-7 gap-y-2 text-[12.5px] text-white/80">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} /> {t.contact.address}
                  </span>
                  <span className="flex items-center gap-1.5 tabular">
                    <Phone size={13} /> {t.contact.phone}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} /> {t.contact.hours}
                  </span>
                </div>
                <p className="mt-5 max-w-[52ch] rounded-[12px] bg-white/10 p-3.5 text-[11.5px] leading-relaxed text-white/85">
                  {t.contact.emergency}
                </p>
              </div>
              <div className="rounded-[20px] bg-snow p-6 sm:p-7">
                {formState === 'sent' ? (
                  <div className="flex items-start gap-3">
                    <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-blue" />
                    <p className="text-[14.5px] leading-relaxed text-ink">{t.cta.success}</p>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-blue" htmlFor="cta-phone">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      id="cta-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value)
                        if (formState === 'error') setFormState('idle')
                      }}
                      placeholder={t.cta.placeholder}
                      className="focus-ring mt-2 h-12 w-full rounded-[12px] border border-line bg-snow px-4 text-[14px] tabular placeholder:text-mute/60"
                      aria-invalid={formState === 'error'}
                    />
                    {formState === 'error' && <p className="mt-2 text-[12px] text-[#b03a1c]">{formError}</p>}
                    <button
                      type="submit"
                      className="focus-ring mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-blue text-[14px] font-semibold text-white transition hover:bg-blue2"
                    >
                      {t.cta.submit}
                      <ArrowRight size={15} className="rtl:rotate-180" />
                    </button>
                    <p className="mt-3 text-[11.5px] leading-relaxed text-mute">{t.cta.note}</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-snow">
          <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
              <div>
                <Logo />
                <p className="mt-4 max-w-[34ch] text-[12.5px] leading-[1.7] text-mute">{t.footer.about}</p>
                <p className="mt-3 text-[11.5px] text-mute">{t.contact.address}</p>
              </div>
              {[
                { head: t.footer.product, links: [t.footer.services, t.footer.prices, t.footer.team] },
                { head: t.footer.company, links: [t.footer.aboutLink, t.footer.careers, t.footer.contact] },
                { head: t.footer.legal, links: [t.footer.privacy, t.footer.terms, t.footer.cookies] },
              ].map((col) => (
                <div key={col.head}>
                  <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-blue">{col.head}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((link) => {
                      const legalKey: Legal =
                        link === t.footer.privacy ? 'privacy' : link === t.footer.terms ? 'terms' : link === t.footer.cookies ? 'cookies' : null
                      return (
                        <li key={link}>
                          {legalKey ? (
                            <button
                              type="button"
                              onClick={() => setLegal(legalKey)}
                              className="focus-ring text-[12.5px] text-mute transition hover:text-ink"
                            >
                              {link}
                            </button>
                          ) : (
                            <a href="#services" className="text-[12.5px] text-mute transition hover:text-ink">
                              {link}
                            </a>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <p className="text-[11.5px] text-mute">© 2026 {t.brand}. {t.footer.rights}</p>
              <a href="#top" className="focus-ring flex items-center gap-1.5 text-[11.5px] text-mute transition hover:text-ink">
                {t.footer.top}
                <ArrowUp size={12} />
              </a>
            </div>
          </div>
        </footer>
      </main>

      {cookie === null && (
        <div className="fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:end-6 sm:bottom-6 sm:max-w-sm">
          <div className="rounded-[16px] border border-line bg-snow p-4 shadow-[0_24px_60px_-40px_rgba(27,37,54,.7)]">
            <p className="text-[12.5px] leading-relaxed text-ink/80">{t.cookie.text}</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => chooseCookie('accepted')}
                className="focus-ring h-9 flex-1 rounded-full bg-blue text-[12.5px] font-semibold text-white"
              >
                {t.cookie.accept}
              </button>
              <button
                type="button"
                onClick={() => chooseCookie('declined')}
                className="focus-ring h-9 flex-1 rounded-full border border-line text-[12.5px] font-medium text-mute"
              >
                {t.cookie.decline}
              </button>
            </div>
          </div>
        </div>
      )}

      {legal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegal(null)}
        >
          <div
            className="max-h-[82vh] w-full max-w-lg overflow-y-auto rounded-t-[20px] bg-snow p-6 sm:rounded-[20px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-[20px] font-bold tracking-[-0.03em]">
                {legal === 'privacy' ? t.legal.privacyTitle : legal === 'terms' ? t.legal.termsTitle : t.legal.cookiesTitle}
              </h2>
              <button
                type="button"
                onClick={() => setLegal(null)}
                aria-label={t.legal.close}
                className="focus-ring grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-mute"
              >
                <X size={15} />
              </button>
            </div>
            <p className="mt-4 text-[13.5px] leading-[1.75] text-mute">
              {legal === 'privacy' ? t.legal.privacyBody : legal === 'terms' ? t.legal.termsBody : t.legal.cookiesBody}
            </p>
            <button
              type="button"
              onClick={() => setLegal(null)}
              className="focus-ring mt-6 h-10 w-full rounded-full bg-blue text-[13px] font-semibold text-white"
            >
              {t.legal.close}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
