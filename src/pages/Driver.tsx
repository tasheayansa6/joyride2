import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { img } from '../data/images'

const stories = [
  {
    quote:
      'As a student at Addis Ababa University, it’s hard to balance class work with a fixed job. Driving with Joy Ride lets me earn in ETB on my own schedule — I can focus on school and still support my family.',
    name: 'Abebe',
    since: 'Driving with Joy Ride in Addis Ababa since 2022',
    photo: img.driverHarold,
  },
  {
    quote:
      'Joy Ride helps me be there for my family’s needs across Bahir Dar. I love getting passengers from point A to B safely. Independence matters to me, and I enjoy meeting people from every region of Ethiopia.',
    name: 'Tigist',
    since: 'Driving with Joy Ride since 2021',
    photo: img.driverTimothy,
  },
  {
    quote:
      'A few hours a week connecting my community in Hawassa gives me extra income and purpose. Joy Ride fits around my life — not the other way around.',
    name: 'Dawit',
    since: 'Driving with Joy Ride since 2020',
    photo: img.driverChristine,
  },
] as const

export default function Driver() {
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [story, setStory] = useState(0)

  return (
    <div>
      <Header variant="driver" />

      <div className="bg-[#F8E8F5] px-6 py-3 text-center text-[14px] text-ink">
        Built for your goals: Smarter tools, clearer earnings, and recognition.{' '}
        <a href="#earnings" className="underline">
          See what&apos;s new for drivers
        </a>
        .
      </div>

      <main>
        {/* Apply hero — form left, smiling driver image right */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-12 md:grid-cols-2 md:gap-14 lg:px-12 lg:py-16">
            <div>
              <h1
                className="m-0 text-ink"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(36px, 5vw, 52px)',
                  fontWeight: 600,
                  lineHeight: 1.1,
                }}
              >
                Make every day payday
              </h1>
              <form
                className="mt-8 max-w-[420px]"
                onSubmit={(e) => {
                  e.preventDefault()
                }}
              >
                <label className="mb-2 block text-[14px] font-medium text-ink" htmlFor="driver-phone">
                  Mobile phone number
                </label>
                <input
                  id="driver-phone"
                  type="tel"
                  placeholder="Enter mobile phone number*"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="field"
                  required
                />
                <p className="mt-3 text-[12px] leading-5 text-muted">
                  By providing your phone number and clicking “Apply to drive”, you consent to receive
                  text messages from Joy Ride. Text messages may be autodialed, and data rates may apply.
                  The frequency of text messages varies. Text HELP for help or STOP to cancel any time.
                </p>
                <button type="submit" className="btn mt-5" disabled={!agreed}>
                  Apply to drive
                </button>
                <label className="mt-5 flex items-start gap-3 text-[14px] leading-5">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-purple"
                    required
                  />
                  <span>
                    I agree to Joy Ride&apos;s{' '}
                    <Link to="/terms" className="text-[#FF00BF] underline underline-offset-2">
                      Terms of Service
                    </Link>
                  </span>
                </label>
              </form>
            </div>
            <img
              src={img.driverHero}
              alt="Driver smiling in car"
              className="block w-full object-cover"
              style={{ aspectRatio: '4 / 3' }}
            />
          </div>
        </section>

        {/* Earnings */}
        <section id="earnings" className="module bg-soft">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">No waiting, just earning</h2>
              <p className="p-lead max-w-[480px]">
                Want your cash fast? Get paid in about an hour or two with Express Pay. Or sign up for
                a Joy Ride Direct debit card for instant access to earnings after every ride.
              </p>
              <Link to="/earnings" className="link-row font-semibold">
                Learn how earning with Joy Ride works →
              </Link>
            </div>
            <img src={img.driverEarn} alt="Driver with car" className="media" />
          </div>
        </section>

        {/* Bonuses */}
        <section className="module bg-white">
          <div className="module-inner split">
            <img src={img.driverBonus} alt="" className="media" />
            <div>
              <h2 className="h-section">Boost your pay with bonuses</h2>
              <p className="p-lead max-w-[480px]">
                Get to know your city’s hotspots and busy hours and get paid for it. Take advantage of
                ride challenges and real-time and scheduled bonuses to keep earnings rolling in.
              </p>
              <Link to="/earnings" className="link-row font-semibold">
                Learn about bonuses →
              </Link>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="module bg-soft">
          <div className="module-inner max-w-[720px] text-center">
            <h2 className="h-section">Start your engines and your earnings</h2>
            <p className="p-lead mx-auto max-w-[560px]">
              It’s easy to start earning with Joy Ride. Learn everything you need to know with our simple{' '}
              <Link to="/requirements" className="underline">
                application requirements
              </Link>{' '}
              and our{' '}
              <Link to="/insurance" className="underline">
                insurance guide
              </Link>
              .
            </p>
            <a href="#top" className="btn mt-8" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
              Apply here
            </a>
          </div>
        </section>

        {/* Rewards */}
        <section className="module bg-white">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Give rides. Earn points. Score rewards.</h2>
              <p className="p-lead max-w-[480px]">
                The Joy Rewards program makes every ride more rewarding. Unlock exclusive perks and
                score rewards for great service on the road.
              </p>
              <Link to="/rewards" className="link-row font-semibold">
                Learn more →
              </Link>
            </div>
            <img src={img.driverRewards} alt="Joy Rewards" className="media" />
          </div>
        </section>

        {/* Stories */}
        <section className="module bg-soft">
          <div className="module-inner max-w-[800px]">
            <article className="rounded-2xl bg-white p-8 lg:p-10">
              <img
                src={stories[story].photo}
                alt={stories[story].name}
                className="h-16 w-16 rounded-full object-cover"
              />
              <p className="mt-6 text-[18px] leading-7 text-ink">“{stories[story].quote}”</p>
              <p className="mt-6 m-0 font-semibold">— {stories[story].name}</p>
              <p className="mt-1 m-0 text-[14px] text-muted">{stories[story].since}</p>
            </article>
            <div className="mt-6 flex items-center justify-center gap-3">
              {stories.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setStory(i)}
                  className={`h-2.5 w-2.5 rounded-full ${i === story ? 'bg-purple' : 'bg-line'}`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
