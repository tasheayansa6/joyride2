import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { StepGrid } from '../components/PageShell'
import { img } from '../data/images'
import { useLang } from '../i18n/LanguageContext'

const rideTypes = [
  { title: 'Wait & Save', blurb: 'Budget-friendly · Private', icon: img.wait },
  { title: 'Standard', blurb: 'Efficient · Private', icon: img.standard },
  { title: 'Priority Pickup', blurb: 'Faster matches · Private', icon: img.priority },
  { title: 'XL', blurb: 'Spacious SUVs · Room for up to 6', icon: img.xl },
] as const

const membership = [
  'Earn up to ETB 2,000/month in Joy Credits*',
  'Redeem Joy Credits for rides or local delivery partner orders',
  'Enjoy free delivery fees and reduced service fees on eligible local delivery partner orders',
  'Double your impact when you contribute to Round Up & Donate',
] as const

const testimonials = [
  {
    quote:
      'I request a ride from Piassa to Bole in the app and see the ETB fare before I confirm — commuting finally feels predictable.',
    name: 'Selam A.',
    role: 'Daily Commuter · Addis Ababa',
  },
  {
    quote:
      'Reserving an early airport trip the night before means I’m never scrambling for a taxi at 4 a.m.',
    name: 'Kidus M.',
    role: 'Frequent Traveler · Bole',
  },
  {
    quote:
      'Verified drivers and in-app trip sharing give our team peace of mind when staff travel between offices.',
    name: 'Meron G.',
    role: 'Operations Lead · CMC',
  },
] as const

export default function Home() {
  const [openRide, setOpenRide] = useState<string | null>('Standard')
  const { t } = useLang()

  return (
    <div className="min-w-0 overflow-x-clip">
      <a href="#main" className="sr-only skip-link">
        Skip to main content
      </a>
      <Header variant="home" />
      <main id="main" className="min-w-0" tabIndex={-1}>
        {/* HERO — matches lyft.com: image left, copy right */}
        <section id="ride" className="bg-white">
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-2 md:gap-14 lg:px-12 lg:py-20">
            <img
              src={img.hero}
              alt="Rider getting into a car with Joy Ride in Ethiopia"
              width={1200}
              height={960}
              fetchPriority="high"
              decoding="async"
              className="block h-auto w-full rounded-2xl object-cover"
              style={{ aspectRatio: '5 / 4' }}
            />
            <div className="min-w-0 md:pr-4">
              <h1 className="h-hero">{t('worldAwaits')}</h1>
              <p className="p-lead max-w-[460px]">{t('worldAwaitsBody')}</p>
              <Link to="/signup" className="btn mt-7 w-full sm:mt-8 sm:w-auto">
                {t('signUpToRide')}
              </Link>
            </div>
          </div>
        </section>

        {/* Process template — same structure as local ride apps (steps, not colors) */}
        <section className="module bg-white" aria-labelledby="how-heading">
          <div className="module-inner">
            <div className="section-head is-center">
              <p className="eyebrow">How it works</p>
              <h2 id="how-heading" className="h-section">
                Four steps to your next trip
              </h2>
              <p className="p-lead max-w-[520px]">
                Clear flow from request to rating — set pickup, meet your driver, pay your way, then
                help the next rider with a quick rate.
              </p>
            </div>
            <StepGrid
              steps={[
                {
                  title: 'Choose your ride',
                  body: 'Set pickup in one tap and pick Standard, Priority, Wait & Save, or XL.',
                },
                {
                  title: 'Meet your driver',
                  body: 'Track the car live. See driver name, plate, and ETB fare before you go.',
                },
                {
                  title: 'Pay how you want',
                  body: 'Cash, Telebirr, CBE Birr, or card. Tips stay with your driver.',
                },
                {
                  title: 'Rate the trip',
                  body: 'Share how it went. Ratings keep Joy Ride safer for everyone in Ethiopia.',
                },
              ]}
            />
          </div>
        </section>

        <section id="drive" className="bg-soft">
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-2 md:gap-14 lg:px-12 lg:py-20">
            <div className="min-w-0">
              <h2 className="h-section">{t('shiftEarnings')}</h2>
              <p className="p-lead max-w-[460px]">{t('shiftEarningsBody')}</p>
              <div className="mt-6 flex w-full flex-col items-stretch gap-4 sm:mt-8 sm:items-start">
                <Link to="/driver" className="btn w-full sm:w-auto">
                  {t('applyToDrive')}
                </Link>
                <Link to="/driver" className="link-row !mt-0">
                  {t('learnMoreEarnings')} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <img
              src={img.drive}
              alt="Driver smiling while driving"
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-2xl object-cover"
              style={{ aspectRatio: '5 / 4' }}
            />
          </div>
        </section>

        <section className="module bg-white">
          <div className="module-inner split">
            <div className="order-2 flex justify-center md:order-1">
              <img
                src={img.phone}
                alt="Joy Ride app screen"
                className="w-[200px] drop-shadow-2xl sm:w-[240px]"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="h-section">A few quick taps, one great trip</h2>
              <p className="p-lead max-w-[460px]">
                No matter your destination, we&apos;ll get you where you need to go
              </p>
              <Link to="/signup" className="btn mt-8">
                Sign up to ride
              </Link>
              <Link to="/rider" className="link-row block">
                Learn more about riding with Joy Ride <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="module bg-soft">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Unlock more on every ride</h2>
              <p className="p-lead max-w-[480px]">
                Earn credits when you ride, save on local delivery partners orders, and feel good about rides that
                give back. All with one membership. Free for your first month, then ETB 299/mo after
                that. Cancel anytime.
              </p>
              <ul className="mt-7 list-none space-y-3.5 p-0">
                {membership.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-7 tracking-[-0.01em] text-ink">
                    <span className="mt-2.5 inline-block h-2 w-2 shrink-0 rounded-full bg-purple" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/rider" className="btn mt-8">
                Try 1 month free
              </Link>
              <p className="p-meta mt-4 max-w-[480px]">
                *Joy Credits earning excludes shared rides and Joy Ride Business rides. Subject to Terms.
              </p>
            </div>
            <div className="flex justify-center">
              <img src={img.membership} alt="" className="w-full max-w-[400px]" />
            </div>
          </div>
        </section>

        <section className="module bg-white">
          <div className="module-inner">
            <div className="section-head">
              <h2 className="h-section">How you get there is up to you</h2>
              <p className="p-lead">
                We&apos;ve got options to get you where you&apos;re going. Choose a ride that suits
                your mood and budget.*
              </p>
            </div>
            <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-white">
              {rideTypes.map((ride, i) => {
                const open = openRide === ride.title
                return (
                  <button
                    key={ride.title}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 bg-white px-5 py-6 text-left sm:px-6"
                    style={{ borderTop: i === 0 ? 'none' : '1px solid rgba(54,34,1,0.16)' }}
                    aria-expanded={open}
                    onClick={() => setOpenRide(open ? null : ride.title)}
                  >
                    <div className="flex items-center gap-4">
                      <img src={ride.icon} alt="" className="h-12 w-[72px] object-contain" />
                      <div>
                        <p className="h-step">{ride.title}</p>
                        {open ? <p className="p-body !mt-1.5">{ride.blurb}</p> : null}
                      </div>
                    </div>
                    <span className="text-muted" aria-hidden="true">
                      {open ? '▴' : '▾'}
                    </span>
                  </button>
                )
              })}
            </div>
            <p className="p-meta mt-4">
              *Availability of bikes, scooters, and ride types varies by region.
            </p>
          </div>
        </section>

        <section className="module bg-soft">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Helping your business go places, literally</h2>
              <p className="p-lead max-w-[460px]">
                Provide reliable rides for the people who matter to your business. Whether it&apos;s
                team members heading into work or traveling to client meetings, conferences or
                training sessions.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/business" className="btn">
                  Get started today
                </Link>
                <Link to="/business" className="link-row !mt-0">
                  Explore solutions <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <img src={img.business} alt="Business rider" className="media" />
          </div>
        </section>

        <section className="module bg-white">
          <div className="module-inner split">
            <img src={img.safety} alt="Safety first" className="media order-2 md:order-1" />
            <div className="order-1 md:order-2">
              <h2 className="h-section">Safety never takes a backseat</h2>
              <p className="p-lead max-w-[460px]">
                We want to level up every single ride—and it starts with safety. With always-on
                protection from before you ride and customizable tools for added peace of mind,
                we&apos;re a community built on putting safety first.
              </p>
              <div className="mt-8 flex flex-col items-start gap-4">
                <Link to="/safety" className="btn">
                  Learn more
                </Link>
                <Link to="/community" className="link-row">
                  Community guidelines <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="module bg-soft">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Making rides more accessible</h2>
              <p className="p-lead max-w-[460px]">
                A ride is more than just transportation: It&apos;s access to job opportunities,
                community events, and essentials like groceries and healthcare. Joy Up makes rides
                more accessible, bringing communities closer.
              </p>
              <Link to="/joy-up" className="link-row">
                Learn more about our Joy Up programs <span aria-hidden="true">→</span>
              </Link>
            </div>
            <img src={img.access} alt="Accessible rides" className="media" />
          </div>
        </section>

        <section id="trust" className="module bg-white" aria-labelledby="trust-heading">
          <div className="module-inner">
            <div className="section-head">
              <h2 id="trust-heading" className="h-section">
                Trusted for everyday journeys
              </h2>
              <p className="p-lead">
                Riders and teams across Addis Ababa choose Joy Ride for clear fares, verified
                drivers, and reliable pickups.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {testimonials.map((item) => (
                <article
                  key={item.name}
                  className="panel flex h-full flex-col justify-between gap-5 bg-soft"
                >
                  <p className="m-0 text-[16px] leading-7 tracking-[-0.01em] text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div>
                    <p className="h-step !text-[16px]">{item.name}</p>
                    <p className="p-meta">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
            <ul className="mt-10 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {[
                'Verified drivers',
                'Live trip tracking',
                'Transparent ETB fares',
                'Licensed in Ethiopia',
              ].map((label) => (
                <li
                  key={label}
                  className="rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-ink"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="download" className="module bg-soft">
          <div className="module-inner">
            <div className="section-head is-center">
              <h2 className="h-section">Two mobile apps + admin web</h2>
              <p className="p-lead">
                Passenger and Driver are separate mobile apps. Operations runs on Admin web —
                rides, KYC, payments, and Safety / 112.
              </p>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className="panel px-6 py-8 text-center">
                <p className="eyebrow !mb-0">1 · Passenger app</p>
                <img
                  src={img.qrRider}
                  alt="QR code to download the Joy Ride rider app"
                  loading="lazy"
                  decoding="async"
                  className="mx-auto mt-4 h-36 w-auto object-contain"
                />
                <p className="h-card mt-4">Joy Ride</p>
                <p className="p-body">Request rides, pay in ETB, stay safe.</p>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
                  <Link to="/ride" className="btn">
                    Get the rider app
                  </Link>
                </div>
              </div>
              <div className="panel px-6 py-8 text-center">
                <p className="eyebrow !mb-0">2 · Driver app</p>
                <img
                  src={img.qrDriver}
                  alt="QR code to download the Joy Ride driver app"
                  loading="lazy"
                  decoding="async"
                  className="mx-auto mt-4 h-36 w-auto object-contain"
                />
                <p className="h-card mt-4">Joy Ride Driver</p>
                <p className="p-body">Go online, accept jobs, cash out.</p>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
                  <Link to="/driver" className="btn">
                    Get the driver app
                  </Link>
                </div>
              </div>
              <div className="panel px-6 py-8 text-center">
                <p className="eyebrow !mb-0 !text-pink">3 · Admin web</p>
                <div className="mx-auto mt-4 flex h-36 w-full max-w-[220px] items-center justify-center rounded-xl bg-[#1D0C17] text-left px-4">
                  <div>
                    <p className="m-0 text-[14px] font-bold text-white">
                      joy ride <span className="text-[10px] text-pink">ADMIN</span>
                    </p>
                    <p className="mt-2 m-0 text-[11px] text-[#d8c8d2]">Dashboard · Drivers · Safety</p>
                    <p className="mt-1 m-0 text-[11px] text-[#d8c8d2]">Payments · Cities · Reports</p>
                  </div>
                </div>
                <p className="h-card mt-4">Operations desk</p>
                <p className="p-body">Desktop dashboard for dispatch &amp; KYC.</p>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
                  <Link to="/admin" className="btn">
                    Open admin
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
