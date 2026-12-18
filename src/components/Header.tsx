import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import { BusinessSubNav } from './BusinessSubNav'
import { LanguagePicker } from './LanguagePicker'
import { JoyRideBusinessLogo, JoyRideLogo } from './JoyRideLogo'

/** Top bar height — scrolls away; BusinessSubNav stays pinned (matches lyft.com). */
const BUSINESS_TOP_H = 64

function MenuIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M29 7.75H3v1.989h26zm0 7.26H3V17h26zm0 7.238H3v1.989h26z" />
    </svg>
  )
}

type Variant = 'home' | 'rider' | 'driver' | 'business' | 'ride'

const linkClass = 'text-[15px] font-semibold hover:underline'

export function Header({ variant = 'home' }: { variant?: Variant }) {
  const [open, setOpen] = useState(false)
  const { t } = useLang()

  if (variant === 'home') {
    const cell =
      'inline-flex h-full items-center justify-center px-5 text-[15px] font-semibold text-ink hover:bg-[#fafafa]'

    return (
      <header className="sticky top-0 z-50 w-full bg-white" style={{ borderBottom: '1px solid rgba(54,34,1,0.16)' }}>
        <div className="flex h-14 w-full min-w-0 items-stretch sm:h-[72px]">
          <div className="flex shrink-0 items-center px-4 sm:px-5 lg:px-8">
            <JoyRideLogo size={36} />
          </div>

          <div className="ml-auto hidden h-full items-stretch md:flex">
            <div className="flex items-center px-4">
              <Link to="/ride" className="btn h-11 px-5 text-[15px] !font-semibold">
                {t('getARide')}
              </Link>
            </div>

            <nav className="flex h-full items-stretch" style={{ borderLeft: '1px solid rgba(54,34,1,0.16)' }}>
              <NavLink
                to="/rider"
                className={cell}
                style={{ borderRight: '1px solid rgba(54,34,1,0.16)' }}
              >
                {t('rider')}
              </NavLink>
              <NavLink
                to="/driver"
                className={cell}
                style={{ borderRight: '1px solid rgba(54,34,1,0.16)' }}
              >
                {t('driver')}
              </NavLink>
              <NavLink
                to="/business"
                className={cell}
                style={{ borderRight: '1px solid rgba(54,34,1,0.16)' }}
              >
                {t('business')}
              </NavLink>
              <Link to="/login" className={cell} style={{ borderRight: '1px solid rgba(54,34,1,0.16)' }}>
                {t('logIn')}
              </Link>
              <Link to="/ride" className={cell} style={{ borderRight: '1px solid rgba(54,34,1,0.16)' }}>
                {t('signUp')}
              </Link>
              <div className={`${cell} !px-3`}>
                <LanguagePicker />
              </div>
            </nav>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2 px-4 md:hidden sm:gap-3 sm:px-5">
            <LanguagePicker />
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center"
              onClick={() => setOpen((v) => !v)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {open ? (
          <MobileMenu
            items={[
              { to: '/ride', label: t('getARide') },
              { to: '/rider', label: t('rider') },
              { to: '/driver', label: t('driver') },
              { to: '/business', label: t('business') },
              { to: '/login', label: t('logIn') },
              { to: '/ride', label: t('signUp') },
            ]}
            onClose={() => setOpen(false)}
          />
        ) : null}
      </header>
    )
  }

  if (variant === 'business') {
    return <BusinessHeader open={open} setOpen={setOpen} t={t} />
  }

  if (variant === 'ride') {
    return (
      <header className="sticky top-0 z-50 bg-white" style={{ borderBottom: '1px solid rgba(54,34,1,0.16)' }}>
        <div className="flex h-[72px] items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex min-w-0 items-center gap-5">
            <JoyRideLogo size={36} />
            <nav className="hidden items-center gap-5 lg:flex">
              <NavLink to="/rider" className={linkClass}>
                {t('rider')}
              </NavLink>
              <a href="/rider#cities" className="text-[15px] font-semibold hover:underline">
                {t('cities')}
              </a>
              <NavLink to="/business" className={linkClass}>
                {t('businessRides')}
              </NavLink>
              <a href="/rider#help" className="text-[15px] font-semibold hover:underline">
                {t('help')}
              </a>
            </nav>
            <Link to="/ride" className="btn hidden h-11 px-5 sm:inline-flex">
              {t('getARide')}
            </Link>
          </div>

          <nav className="hidden items-center gap-5 md:flex">
            <NavLink to="/driver" className={linkClass}>
              {t('driver')}
            </NavLink>
            <NavLink to="/business" className={linkClass}>
              {t('business')}
            </NavLink>
            <Link to="/login" className="text-[15px] font-semibold hover:underline">
              {t('logIn')}
            </Link>
            <Link to="/ride" className="btn-outline">
              {t('signUp')}
            </Link>
            <LanguagePicker />
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <LanguagePicker />
            <button type="button" aria-label="Open menu" onClick={() => setOpen((v) => !v)}>
              <MenuIcon />
            </button>
          </div>
        </div>

        {open ? (
          <MobileMenu
            items={[
              { to: '/rider', label: t('rider') },
              { to: '/ride', label: t('getARide') },
              { to: '/driver', label: t('driver') },
              { to: '/business', label: t('business') },
              { to: '/login', label: t('logIn') },
              { to: '/ride', label: t('signUp') },
            ]}
            onClose={() => setOpen(false)}
          />
        ) : null}
      </header>
    )
  }

  if (variant === 'rider') {
    return (
      <header className="sticky top-0 z-50 bg-white" style={{ borderBottom: '1px solid rgba(54,34,1,0.16)' }}>
        <div className="flex h-[72px] items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex min-w-0 items-center gap-5">
            <JoyRideLogo size={36} />
            <nav className="hidden items-center gap-5 lg:flex">
              <NavLink to="/rider" className={linkClass} end>
                {t('rider')}
              </NavLink>
              <a href="#cities" className="text-[15px] font-semibold hover:underline">
                {t('cities')}
              </a>
              <NavLink to="/business" className={linkClass}>
                {t('businessRides')}
              </NavLink>
              <a href="#help" className="text-[15px] font-semibold hover:underline">
                {t('help')}
              </a>
            </nav>
            <Link to="/ride" className="btn hidden h-11 px-5 sm:inline-flex">
              {t('getARide')}
            </Link>
          </div>

          <nav className="hidden items-center gap-5 md:flex">
            <NavLink to="/driver" className={linkClass}>
              {t('driver')}
            </NavLink>
            <NavLink to="/business" className={linkClass}>
              {t('business')}
            </NavLink>
            <Link to="/login" className="text-[15px] font-semibold hover:underline">
              {t('logIn')}
            </Link>
            <Link to="/ride" className="btn-outline">
              {t('signUp')}
            </Link>
            <LanguagePicker />
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <LanguagePicker />
            <button type="button" aria-label="Open menu" onClick={() => setOpen((v) => !v)}>
              <MenuIcon />
            </button>
          </div>
        </div>

        {open ? (
          <MobileMenu
            items={[
              { to: '/rider', label: t('rider') },
              { to: '/ride', label: t('getARide') },
              { to: '/driver', label: t('driver') },
              { to: '/business', label: t('business') },
              { to: '/login', label: t('logIn') },
              { to: '/ride', label: t('signUp') },
            ]}
            onClose={() => setOpen(false)}
          />
        ) : null}
      </header>
    )
  }

  // Driver
  return (
    <header className="sticky top-0 z-50 bg-white" style={{ borderBottom: '1px solid rgba(54,34,1,0.16)' }}>
      <div className="flex h-[72px] items-center justify-between gap-4 px-5 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <JoyRideLogo size={36} />
          <nav className="hidden items-center gap-5 xl:flex">
            <NavLink to="/rider" className={linkClass}>
              {t('rider')}
            </NavLink>
            <NavLink to="/driver" className={linkClass}>
              {t('driver')}
            </NavLink>
            <a href="#earnings" className="text-[15px] font-semibold hover:underline">
              {t('earnings')}
            </a>
            <a href="#cities" className="text-[15px] font-semibold hover:underline">
              {t('cities')}
            </a>
            <a href="#help" className="text-[15px] font-semibold hover:underline">
              {t('help')}
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-4 lg:gap-5">
          <nav className="hidden items-center gap-5 lg:flex">
            <NavLink to="/business" className={linkClass}>
              {t('business')}
            </NavLink>
            <Link to="/login" className="text-[15px] font-semibold hover:underline">
              {t('logIn')}
            </Link>
            <Link to="/ride" className="btn-outline">
              {t('signUp')}
            </Link>
            <LanguagePicker />
          </nav>
          <div className="flex items-center gap-3 lg:hidden">
            <LanguagePicker />
            <button type="button" aria-label="Open menu" onClick={() => setOpen((v) => !v)}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <MobileMenu
          items={[
            { to: '/rider', label: t('rider') },
            { to: '/driver', label: t('driver') },
            { to: '/business', label: t('business') },
            { to: '/login', label: t('logIn') },
            { to: '/ride', label: t('signUp') },
          ]}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </header>
  )
}

function BusinessHeader({
  open,
  setOpen,
  t,
}: {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  t: (key: 'rider' | 'driver' | 'business' | 'logIn' | 'signUp') => string
}) {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 overflow-visible bg-white"
        style={{
          transform: compact ? `translateY(-${BUSINESS_TOP_H}px)` : 'translateY(0)',
          transition: 'transform 200ms ease',
        }}
      >
        <div
          className="flex h-14 items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-10"
          style={{ borderBottom: '1px solid rgba(54,34,1,0.16)' }}
        >
          <div className="min-w-0 shrink">
            <JoyRideBusinessLogo />
          </div>
          <nav className="hidden items-center gap-6 lg:flex">
            <NavLink to="/rider" className={linkClass}>
              {t('rider')}
            </NavLink>
            <NavLink to="/driver" className={linkClass}>
              {t('driver')}
            </NavLink>
            <NavLink to="/business" className={linkClass}>
              {t('business')}
            </NavLink>
            <Link to="/business/login" className="text-[15px] font-semibold hover:underline">
              {t('logIn')}
            </Link>
            <Link to="/business/signup" className="btn-outline !font-semibold">
              {t('signUp')}
            </Link>
            <LanguagePicker className="font-semibold" />
          </nav>
          <div className="flex items-center gap-3 lg:hidden">
            <LanguagePicker className="font-semibold" />
            <button type="button" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
              <MenuIcon />
            </button>
          </div>
        </div>
        <BusinessSubNav />
        {open ? (
          <MobileMenu
            items={[
              { to: '/rider', label: t('rider') },
              { to: '/driver', label: t('driver') },
              { to: '/business', label: t('business') },
              { to: '/business/login', label: t('logIn') },
              { to: '/business/signup', label: t('signUp') },
            ]}
            onClose={() => setOpen(false)}
          />
        ) : null}
      </header>
      {/* Reserve space for fixed header (top bar + sub-nav) */}
      <div className="h-[120px]" aria-hidden="true" />
    </>
  )
}

function MobileMenu({
  items,
  onClose,
}: {
  items: { to: string; label: string }[]
  onClose: () => void
}) {
  return (
    <div className="border-t border-line bg-white px-6 lg:hidden">
      <nav className="flex flex-col">
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="py-5 text-[15px] font-semibold"
            onClick={onClose}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
