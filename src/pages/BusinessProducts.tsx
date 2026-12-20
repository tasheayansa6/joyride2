import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useLang } from '../i18n/LanguageContext'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'

const img = {
  hero: `${CDN}/3fUSPyANDMOhxNwCBWVReZ/61a6b1c17d2da5378250b6c911fe3579/lyft-business-products-hero.png?w=1400&q=70&fm=webp`,
  concierge: `${CDN}/1rlXcEtCnF5CzyrGRoPXVH/07cb320922424be0593159b0bb8521cf/generalNotLPL_dotComInsets_sendRide.png?w=900&q=70&fm=webp`,
  profiles: `${CDN}/2H2DZLMpbBgaA2WMMp4T2T/64ad5aba737a559a39fb73a22943af0b/Image_1.png?w=900&q=70&fm=webp`,
  pass: `${CDN}/6j0ouldkWtaNT53EYLOxlf/6a3ae5626e0a7b38be70e879d25afd1c/rider_lyftPass_riderCredit.png?w=900&q=70&fm=webp`,
  portal: `${CDN}/4zuyiA5McSdKwJyvKB9nuO/d9ef0dd8360ccd43d1af269ba30ef6df/generalNotLPL_dotComInsets_computerGold.png?w=900&q=70&fm=webp`,
  signup: `${CDN}/1s2HNHCw2TOdZUpi6N8KHy/2acc9dcbf4d557cf0b0d4f7ca678847b/Module_image-1.png?w=1200&q=70&fm=webp`,
  iconBell: `${CDN}/3J7FTaVJhsM1LDPlPucfXz/ee54d96824a492c5f0c527c86757f1c8/Web_Icons.svg`,
  iconProfile: `${CDN}/1kT4GuFTUgj3kWHP5Hr1zG/3e4816a9dd054e2ce57929c4f90b555c/Profile_XS.svg`,
  iconPass: `${CDN}/17KLq0W8UswUckyzkGi3TH/991988abf978e1a74d1463aa77ceacb1/Web_Icons-1.svg`,
} as const

export default function BusinessProducts() {
  const { t } = useLang()
  const [email, setEmail] = useState('')
  const [emailBottom, setEmailBottom] = useState('')

  return (
    <div>
      <Header variant="business" />
      <main>
        {/* Hero */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-14 md:grid-cols-2 md:gap-14 lg:px-12 lg:py-16">
            <div>
              <h1
                className="m-0 text-ink"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(32px, 4.5vw, 48px)',
                  fontWeight: 600,
                  lineHeight: 1.12,
                }}
              >
                Built for the many ways organizations move people
              </h1>
              <p className="mt-5 max-w-[480px] text-[17px] leading-[26px] text-ink">
                Cover the cost of trips, send rides on behalf of others, and more. Create a free Joy Ride
                Business account for your organization to get started.
              </p>
              <form className="mt-8 max-w-[420px]" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder={t('workEmail')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field"
                  required
                />
                <Link to="/business/signup" className="btn mt-4">
                  {t('createAccount')}
                </Link>
                <p className="mt-4 text-[14px] text-muted">
                  {t('alreadyBusiness')}{' '}
                  <Link to="/business/login" className="underline">
                    {t('logIn')}
                  </Link>
                </p>
              </form>
            </div>
            <img
              src={img.hero}
              alt="Rider looking out the car window"
              className="block w-full object-cover"
              style={{ aspectRatio: '4 / 3' }}
            />
          </div>
        </section>

        {/* Product overview */}
        <section className="module bg-soft">
          <div className="module-inner text-center">
            <p className="m-0 text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">
              Smarter travel management
            </p>
            <h2 className="mx-auto mt-3 max-w-[720px] text-[28px] font-semibold leading-snug md:text-[34px]">
              Choose from transportation products designed to meet your needs, and easily manage them
              all in the Joy Ride Business Portal.
            </h2>
            <div className="mt-12 grid gap-10 text-left md:grid-cols-3">
              {[
                {
                  icon: img.iconBell,
                  title: 'Concierge',
                  body: 'Request courtesy rides for customers, patients, guests, or staff — no Joy Ride app or smartphone required.',
                },
                {
                  icon: img.iconProfile,
                  title: 'Business Profiles',
                  body: 'Help employees earn rewards and automate (or eliminate) expenses on work rides.',
                },
                {
                  icon: img.iconPass,
                  title: 'Joy Pass',
                  body: 'Partially or fully cover rides for your people, while staying in control of budget and usage.',
                },
              ].map((p) => (
                <div key={p.title} className="text-center">
                  <img src={p.icon} alt="" className="mx-auto h-12 w-12 object-contain" />
                  <h3 className="mt-4 text-[20px] font-semibold">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Concierge detail */}
        <section id="concierge" className="module bg-white">
          <div className="module-inner split">
            <img src={img.concierge} alt="Concierge rides" className="media" />
            <div>
              <h2 className="h-section">Concierge</h2>
              <p className="p-lead max-w-[480px]">
                Pay for and request rides for the people who matter most to your organization, even if
                they don&apos;t have the Joy Ride app. We&apos;ll send them their ride details via text
                message or voice call.
              </p>
              <ul className="mt-8 list-none space-y-6 p-0">
                {[
                  {
                    title: 'Get them there on time',
                    body: 'Request courtesy rides for customers, patients, guests, or staff — no Joy Ride app or smartphone required.',
                  },
                  {
                    title: 'Top-notch services',
                    body: 'Delight riders and stand out from the competition with reliable, courtesy rides that fit their needs.',
                  },
                  {
                    title: 'Save time and manage costs',
                    body: "Manage rides, billing, and reporting all in one place. And reduce costs with Joy Ride's affordable, across Ethiopia network.",
                  },
                ].map((item) => (
                  <li key={item.title}>
                    <p className="m-0 font-semibold">{item.title}</p>
                    <p className="mt-1 m-0 text-[14px] leading-5 text-muted">{item.body}</p>
                  </li>
                ))}
              </ul>
              <a href="#portal" className="link-row font-semibold">
                Learn More →
              </a>
            </div>
          </div>
        </section>

        {/* Business Profiles */}
        <section id="profiles" className="module bg-soft">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Business Profiles</h2>
              <p className="p-lead max-w-[480px]">
                Take the busy work out of business travel. Use Business Profiles to save your team
                time, offer extra rewards, and automate expenses. All while you get clear spend
                visibility.
              </p>
              <ul className="mt-8 list-none space-y-6 p-0">
                {[
                  {
                    title: 'Improve employee satisfaction',
                    body: 'Eligible riders earn 6–8% Joy Credits back plus exclusive airline or hotel rewards. At no cost to you, or them.',
                  },
                  {
                    title: 'Save time on expensing',
                    body: 'Automatically expense receipts or skip expensing entirely with direct billing to your company account.',
                  },
                  {
                    title: 'Manage and track spending',
                    body: 'Set ride rules and policy restrictions around location, time, and cost. Download reports for easy reconciliation and auditing.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF00BF]/15 text-[#FF00BF]">
                      ◆
                    </span>
                    <div>
                      <p className="m-0 font-semibold">{item.title}</p>
                      <p className="mt-1 m-0 text-[14px] leading-5 text-muted">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="#portal" className="link-row font-semibold">
                Learn More →
              </a>
            </div>
            <img src={img.profiles} alt="Business Profiles" className="media" />
          </div>
        </section>

        {/* Joy Pass */}
        <section id="pass" className="module bg-white">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Joy Pass</h2>
              <p className="p-lead max-w-[480px]">
                When people move smoothly, so does your organization. With Joy Pass, you can
                partially or fully cover the cost of rides, while staying in control of budget and
                usage.
              </p>
              <ul className="mt-8 list-none space-y-6 p-0">
                {[
                  {
                    title: 'Pay for rides',
                    body: 'Cover all or a portion of rides for commuting, event travel, reliable rides home, and more. So your people can get where they need to go.',
                  },
                  {
                    title: 'Your policy, your rules',
                    body: 'Set ride rules by location, time, ride type, budget, and more — so your program stays in policy automatically.',
                  },
                  {
                    title: 'Control costs',
                    body: 'Easily track usage and spending from the Joy Ride Business Portal so you stay on budget.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple text-white">
                      $
                    </span>
                    <div>
                      <p className="m-0 font-semibold">{item.title}</p>
                      <p className="mt-1 m-0 text-[14px] leading-5 text-muted">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="#portal" className="link-row font-semibold">
                Learn More →
              </a>
            </div>
            <div className="flex justify-center">
              <img src={img.pass} alt="Joy Pass" className="w-full max-w-[360px] object-contain" />
            </div>
          </div>
        </section>

        {/* Portal */}
        <section id="portal" className="module bg-soft">
          <div className="module-inner split">
            <img src={img.portal} alt="Joy Ride Business Portal" className="w-full max-w-[420px] object-contain" />
            <div>
              <h2 className="h-section">Joy Ride Business Portal</h2>
              <p className="p-lead max-w-[480px]">
                Manage your organization&apos;s Concierge, Business Profiles, and Joy Pass programs.
                Update access and review program spend — all in one place.
              </p>
              <Link to="/business/login" className="btn mt-8">
                {t('logIn')}
              </Link>
            </div>
          </div>
        </section>

        {/* Signup CTA */}
        <section className="module bg-white">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Make it easier for your people to get around</h2>
              <p className="p-lead">Set up your Joy Ride Business account and get started today.</p>
              <form className="mt-8 max-w-[420px]" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder={t('workEmail')}
                  value={emailBottom}
                  onChange={(e) => setEmailBottom(e.target.value)}
                  className="field"
                  required
                />
                <Link to="/business/signup" className="btn mt-4">
                  {t('createAccount')}
                </Link>
                <p className="mt-4 text-[14px]">
                  I still have questions.{' '}
                  <a href="/business#contact" className="font-medium text-purple underline">
                    Connect me with support »
                  </a>
                </p>
              </form>
            </div>
            <img src={img.signup} alt="Business rider" className="media" />
          </div>
        </section>

        {/* Events banner */}
        <section className="bg-soft py-16 text-center">
          <div className="module-inner">
            <h2 className="h-section">Need a one-time solution for your next event?</h2>
            <Link to="/business/signup" className="btn mt-8">
              Try Joy Ride Events
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
