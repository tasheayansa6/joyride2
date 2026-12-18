import { useState } from 'react'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useLang } from '../i18n/LanguageContext'

const rideHero = '/images/ride-luggage.jpg'

export default function Ride() {
  const [phone, setPhone] = useState('')
  const { t } = useLang()

  return (
    <div className="min-w-0 overflow-x-clip">
      <Header variant="ride" />
      <main className="min-w-0">
        <section className="bg-white">
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-2 md:gap-16 lg:px-12 lg:py-20">
            <div className="min-w-0">
              <h1
                className="m-0 text-ink"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(32px, 8vw, 52px)',
                  fontWeight: 600,
                  lineHeight: 1.1,
                }}
              >
                {t('rideTapAway')}
              </h1>
              <p className="mt-4 max-w-[440px] text-[16px] leading-[26px] text-ink sm:mt-5 sm:text-[17px]">
                {t('rideTapBody1')}
              </p>
              <p className="mt-3 max-w-[440px] text-[16px] leading-[26px] text-ink sm:text-[17px]">
                {t('rideTapBody2')}
              </p>

              <form className="mt-6 w-full max-w-[440px] sm:mt-8" onSubmit={(e) => e.preventDefault()}>
                <div className="field-phone">
                  <span className="inline-flex shrink-0 items-center gap-2 border-r border-line pr-3 text-[15px]">
                    <span aria-hidden="true">🇪🇹</span> +251
                  </span>
                  <input
                    type="tel"
                    placeholder={t('enterPhone')}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="min-w-0 flex-1 border-0 bg-transparent outline-none"
                    required
                  />
                </div>
                <p className="mt-4 text-[12px] leading-5 text-muted">{t('legalRide')}</p>
                <button type="submit" className="btn mt-6 w-full sm:w-auto">
                  {t('submit')}
                </button>
              </form>
            </div>

            <img
              src={rideHero}
              alt="Driver helping passengers with luggage"
              className="order-first block h-auto w-full object-cover md:order-none"
              style={{ aspectRatio: '4 / 3', borderRadius: 0 }}
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
