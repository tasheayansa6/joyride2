import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ContentBand, StepGrid } from '../components/PageShell'
import { useLang } from '../i18n/LanguageContext'

const rideHero = '/images/ride-luggage.jpg'

export default function Ride() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const { t } = useLang()
  const navigate = useNavigate()

  function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const clean = phone.replace(/\s/g, '')
    if (!/^[79]\d{8}$/.test(clean)) {
      setError('Enter a valid Ethiopian mobile (9 digits after +251).')
      return
    }
    navigate('/signup', { state: { phone: clean } })
  }

  return (
    <div className="min-w-0 overflow-x-clip">
      <Header variant="ride" />
      <main className="min-w-0">
        <section className="bg-white">
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-2 md:gap-16 lg:px-12 lg:py-20">
            <div className="min-w-0">
              <h1 className="h-hero">{t('rideTapAway')}</h1>
              <p className="p-lead max-w-[440px]">{t('rideTapBody1')}</p>
              <p className="p-body max-w-[440px]">{t('rideTapBody2')}</p>

              <form className="mt-6 w-full max-w-[440px] sm:mt-8" onSubmit={submit}>
                <div className="field-phone">
                  <span className="inline-flex shrink-0 items-center gap-2 border-r border-line pr-3 text-[15px]">
                    <span aria-hidden="true">🇪🇹</span> +251
                  </span>
                  <input
                    type="tel"
                    placeholder={t('enterPhone')}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^\d\s]/g, ''))}
                    className="min-w-0 flex-1 border-0 bg-transparent outline-none"
                    required
                  />
                </div>
                <p className="mt-4 text-[12px] leading-5 text-muted">{t('legalRide')}</p>
                {error ? <p className="mt-3 text-[13px] font-medium text-[#E31B23]">{error}</p> : null}
                <button type="submit" className="btn mt-6 w-full sm:w-auto">
                  {t('submit')}
                </button>
              </form>
              <p className="mt-5 text-[14px] text-muted">
                New here?{' '}
                <Link to="/signup" className="font-semibold text-purple underline-offset-2 hover:underline">
                  Create an account
                </Link>
              </p>
            </div>

            <img
              src={rideHero}
              alt="Driver helping passengers with luggage"
              className="order-first block h-auto w-full rounded-2xl object-cover md:order-none"
              style={{ aspectRatio: '4 / 3' }}
            />
          </div>
        </section>

        <ContentBand
          kicker="Before you ride"
          title="What happens after you enter your number"
          lead="We text a code, finish signup, then you can request a trip in ETB."
          tint="soft"
          center
        >
          <StepGrid
            steps={[
              {
                title: 'Confirm your number',
                body: 'We send a short code to +251. Demo builds accept any 4 digits.',
              },
              {
                title: 'Finish your profile',
                body: 'Name and city so drivers and Safety know who is riding.',
              },
              {
                title: 'Set pickup',
                body: 'Pin your location, choose Standard / Priority / XL, see the fare.',
              },
              {
                title: 'Meet your driver',
                body: 'Track live, share the trip, pay cash or wallet — then rate.',
              },
            ]}
          />
        </ContentBand>
      </main>
      <Footer />
    </div>
  )
}
