import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { img } from '../data/images'
import { useLang } from '../i18n/LanguageContext'

const rideCards = [
  {
    title: 'Wait & Save',
    tags: [
      { icon: '⏱', label: 'Budget-friendly' },
      { icon: '👤', label: 'Private' },
    ],
    icon: img.wait,
  },
  {
    title: 'Standard',
    tags: [
      { icon: '⚡', label: 'Efficient' },
      { icon: '👤', label: 'Private' },
    ],
    icon: img.standard,
  },
  {
    title: 'Priority Pickup',
    tags: [
      { icon: '⚡', label: 'Efficient' },
      { icon: '👤', label: 'Private' },
    ],
    icon: img.priority,
  },
  {
    title: 'XL',
    tags: [
      { icon: '🚗', label: 'Spacious SUVs' },
      { icon: '👥', label: 'Room for up to 6' },
    ],
    icon: img.xl,
  },
] as const

const airportSlides = [
  {
    title: 'Ride sooner with Priority Pickup*',
    body: 'Choose our fastest pickup option when you need to travel as quickly as possible.',
    cta: 'Start your journey',
    option: 'Select Priority Pickup',
    price: 'ETB 280',
    eta: '2 min away',
    bg: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Get extra space with an XL',
    body: 'Give your family and friends space to stretch out with an XL ride. Fit up to six passengers and their bags, too — great for Bole Airport trips.',
    cta: 'Start your journey',
    option: 'Select XL',
    price: 'ETB 420',
    eta: '6 min away',
    bg: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Ride in style with Joy Ride Black',
    body: 'Treat yourself to a high-end airport ride across Addis Ababa. Enjoy plenty of legroom, luxurious interiors, and top-rated drivers who go above and beyond.',
    cta: 'Start your journey',
    option: 'Select Joy Ride Black',
    price: 'ETB 650',
    eta: '4 min away',
    bg: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80',
  },
] as const

export default function Rider() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [airportIndex, setAirportIndex] = useState(0)
  const slide = airportSlides[airportIndex]
  const { t } = useLang()

  const scrollCards = (dir: number) => {
    carouselRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' })
  }

  return (
    <div>
      <Header variant="rider" />
      <main>
        {/* Hero */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-14 md:grid-cols-2 md:gap-14 lg:px-12 lg:py-20">
            <img
              src={img.riderHero}
              alt="Two friends smiling in a Joy Ride"
              className="block w-full rounded-2xl object-cover"
              style={{ aspectRatio: '5 / 4' }}
            />
            <div>
              <h1
                className="m-0 text-ink"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(40px, 5.5vw, 56px)',
                  fontWeight: 600,
                  lineHeight: 1.08,
                }}
              >
                {t('oneApp')}
              </h1>
              <Link to="/ride" className="btn mt-8">
                {t('signUp')}
              </Link>
            </div>
          </div>
        </section>

        {/* Places */}
        <section id="cities" className="bg-soft">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-14 md:grid-cols-2 md:gap-14 lg:px-12 lg:py-20">
            <div>
              <h2 className="h-section">{t('placesToBe')}</h2>
              <p className="p-lead max-w-[480px]">
                When you want to go out into the world, we can get you there. We&apos;ll match you with
                a driver in seconds, or help you find the nearest bike or scooter — whether you&apos;re
                heading into work, exploring a new city, or meeting friends.
              </p>
              <Link to="/ride" className="btn mt-8">
                {t('signUpToRide')}
              </Link>
            </div>
            <img
              src={img.places}
              alt="Riders on city street"
              className="block w-full rounded-2xl object-cover"
              style={{ aspectRatio: '5 / 4' }}
            />
          </div>
        </section>

        {/* Choose how to ride */}
        <section className="module bg-white">
          <div className="module-inner">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="h-section">{t('chooseHow')}</h2>
                <p className="p-lead">{t('findRideMood')}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted"
                  onClick={() => scrollCards(-1)}
                  aria-label="Previous"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-purple text-white"
                  onClick={() => scrollCards(1)}
                  aria-label="Next"
                >
                  →
                </button>
              </div>
            </div>

            <div ref={carouselRef} className="mt-10 flex gap-4 overflow-x-auto pb-2">
              {rideCards.map((ride) => (
                <article
                  key={ride.title}
                  className="min-w-[220px] flex-1 rounded-2xl border border-line bg-white p-6 shadow-sm"
                >
                  <h3 className="m-0 text-center text-[17px] font-semibold">{ride.title}</h3>
                  <img src={ride.icon} alt="" className="mx-auto mt-4 h-24 w-full object-contain" />
                  <ul className="mt-4 list-none space-y-2 p-0 text-center text-[13px] text-muted">
                    {ride.tags.map((t) => (
                      <li key={t.label}>
                        <span className="mr-1" aria-hidden="true">
                          {t.icon}
                        </span>
                        {t.label}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-4 text-[12px] text-muted">
              *Availability of bikes, scooters, and ride types varies by region.
            </p>
          </div>
        </section>

        {/* Score rewards — matches lyft.com/rider */}
        <section className="module bg-soft">
          <div className="module-inner">
            <h2 className="h-section max-w-[720px]">{t('scoreRewards')}</h2>
            <div className="mt-12 grid gap-0 md:grid-cols-2 md:divide-x md:divide-line">
              <div className="md:pr-10">
                <div className="flex aspect-[16/10] items-center justify-center gap-6 rounded-xl bg-[#1a0a14] px-8">
                  <span
                    className="text-[42px] font-bold leading-none tracking-tight"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    <span className="text-[#FF00BF]">joy ride</span>
                    <span className="text-white">go</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#FF00BF]" />
                    ))}
                  </div>
                </div>
                <h3 className="mt-6 text-[24px] font-semibold">{t('memberBenefits')}</h3>
                <p className="mt-3 text-[15px] leading-6 text-ink">
                  Unlock more on every ride with Joy Go. Earn 5% back on rides in Joy Credits (up to
                  ETB 2,000/month), get partner perks with local delivery and travel brands, and
                  more.* Try one month for free, then ETB 299/month after that. Cancel anytime.
                </p>
                <Link to="/ride" className="btn mt-6">
                  {t('try1Month')}
                </Link>
                <p className="mt-4 text-[12px] leading-5 text-muted">
                  *Joy Credits earning excludes shared rides and Joy Ride Business rides. Bike and
                  scooter rides outside Addis Ababa may also be excluded.
                </p>
              </div>

              <div className="mt-12 md:mt-0 md:pl-10">
                <img
                  src={img.rewardsArt}
                  alt="Rewards illustration"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <h3 className="mt-6 text-[24px] font-semibold">{t('rewardsPrograms')}</h3>
                <p className="mt-3 text-[15px] leading-6 text-ink">
                  Every time you ride, you can earn loyalty rewards or savings through our
                  partnerships with Ethiopian Airlines, Dashen Bank, Awash Bank, local delivery
                  partners, and Mastercard®.
                </p>
                <Link to="/ride" className="btn mt-6">
                  {t('getStarted')}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Older adults */}
        <section className="module bg-white">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Rides for older adults</h2>
              <p className="p-lead max-w-[480px]">
                Joy Ride Silver makes it easier for older adults to get around independently — with more
                cars that are easy to get in and out of, a simple app, and live support.
              </p>
              <Link to="/ride" className="btn mt-8">
                Learn more
              </Link>
            </div>
            <img src={img.olderAdults} alt="Older adult rider at the curb" className="media" />
          </div>
        </section>

        {/* Safety */}
        <section id="help" className="module bg-white">
          <div className="module-inner split">
            <img src={img.safetyFriends} alt="Riders enjoying a safe trip" className="media" />
            <div>
              <h2 className="h-section">Got plans? We got you.</h2>
              <p className="p-lead max-w-[480px]">
                We&apos;ll always treat you with respect and look out for your safety. We do this by
                maintaining high standards, which start before your very first ride. Our proactive
                safety features are always on.
              </p>
              <a href="#airport" className="link-row">
                See our safety features <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* Airport — immersive carousel */}
        <section id="airport" className="overflow-hidden bg-white">
          <div className="relative min-h-[520px] md:min-h-[600px]">
            <img
              src={slide.bg}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent md:bg-gradient-to-r md:from-white/95 md:via-white/50 md:to-transparent" />

            <div className="relative mx-auto grid max-w-[1200px] items-end gap-8 px-6 py-14 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6 lg:px-12 lg:py-20">
              <div className="order-2 md:order-1">
                <h2
                  className="m-0 text-ink"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 'clamp(32px, 4vw, 48px)',
                    fontWeight: 600,
                    lineHeight: 1.1,
                  }}
                >
                  Your airport
                  <br />
                  ride.
                  <br />
                  Your way.
                </h2>
                <p className="mt-4 text-[12px] text-muted">*All offerings subject to availability.</p>
              </div>

              {/* Phone card */}
              <div className="order-1 mx-auto w-full max-w-[300px] rounded-[28px] border border-line bg-white p-4 shadow-[0_20px_60px_rgba(29,12,23,0.25)] md:order-2">
                <p className="m-0 text-center text-[12px] text-muted">Marina Green → SFO</p>
                <div className="mt-3 space-y-2">
                  {[
                    { name: 'Priority Pickup', price: slide.price, eta: slide.eta, active: true },
                    { name: 'Standard', price: 'ETB 250', eta: '5 min away' },
                    { name: 'Wait & Save', price: 'ETB 210', eta: 'within 10 min' },
                    { name: 'Extra Comfort', price: 'ETB 320', eta: '5 min away' },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 ${row.active ? 'bg-[#F3E8F5] ring-1 ring-purple/30' : 'bg-soft'}`}
                    >
                      <div>
                        <p className="m-0 text-[13px] font-semibold">{row.name}</p>
                        <p className="m-0 text-[11px] text-muted">{row.eta}</p>
                      </div>
                      <p className="m-0 text-[13px] font-semibold">{row.price}</p>
                    </div>
                  ))}
                </div>
                <button type="button" className="btn mt-4 w-full text-[14px]">
                  {slide.option}
                </button>
              </div>

              <div className="order-3">
                <h3 className="m-0 text-[22px] font-semibold md:text-[24px]">{slide.title}</h3>
                <p className="mt-3 max-w-[340px] text-[15px] leading-6 text-ink">{slide.body}</p>
                <Link
                  to="/ride"
                  className="mt-4 inline-block font-medium text-purple underline underline-offset-2"
                >
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pb-10">
            {airportSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setAirportIndex(i)}
                className={`h-2.5 w-2.5 rounded-full ${i === airportIndex ? 'bg-ink' : 'border border-ink bg-transparent'}`}
              />
            ))}
            <button
              type="button"
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-line"
              onClick={() => setAirportIndex((i) => (i + 1) % airportSlides.length)}
              aria-label="Next slide"
            >
              →
            </button>
          </div>
        </section>

        {/* Accessibility */}
        <section className="module bg-white">
          <div className="module-inner split">
            <img src={img.access} alt="Accessible rides for everyone" className="media" />
            <div>
              <h2 className="h-section">More mobility, more accessibility</h2>
              <p className="p-lead max-w-[480px]">
                We believe transportation is a basic necessity. Getting to polling places, healthcare
                facilities, grocery stores, or to grandma&apos;s house for a visit — it all requires
                accessible, dependable transportation. Joy Up helps make that possible.
              </p>
              <a href="#" className="link-row">
                Learn more about Joy Up <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* Gift cards */}
        <section className="module bg-soft">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">The gift that always gets there on time</h2>
              <p className="p-lead max-w-[480px]">
                When you give Joy Ride gift cards to your family and friends, it&apos;s like the world is
                theirs to explore. They&apos;ll get convenient, reliable rides — whether they&apos;re
                headed all around town, or just around the block.
              </p>
              <Link to="/ride" className="btn mt-8">
                Send a gift card
              </Link>
            </div>
            <img
              src={img.giftCards}
              alt="Joy Ride gift cards"
              className="block w-full rounded-2xl object-cover"
              style={{ aspectRatio: '5 / 4' }}
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
