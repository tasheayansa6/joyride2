import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LanguagePicker } from '../components/LanguagePicker'
import { useLang } from '../i18n/LanguageContext'

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.3 26.8 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l.1.1 6.2 5.2C39.2 37.2 44 32 44 24c0-1.3-.1-2.3-.4-3.5z" />
    </svg>
  )
}

export default function BusinessLogin() {
  const [email, setEmail] = useState('')
  const [keepSignedIn, setKeepSignedIn] = useState(true)
  const { t } = useLang()

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-[#F3F3F1] px-4 py-10">
      <div className="mb-5">
        <LanguagePicker />
      </div>
      <div className="w-full max-w-[420px] rounded-2xl bg-white px-8 py-9 shadow-[0_8px_40px_rgba(29,12,23,0.1)]">
        <Link to="/business" className="inline-flex items-baseline gap-1.5" aria-label="Joy Ride Business">
          <span
            className="text-[28px] font-bold leading-none text-[#FF00BF]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            joy ride
          </span>
          <span className="text-[18px] text-ink">business</span>
        </Link>

        <h1
          className="mt-7 text-[26px] font-semibold leading-tight text-ink"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {t('adminLogin')}
        </h1>
        <p className="mt-3 text-[15px] leading-6 text-muted">{t('adminLoginBody')}</p>

        <form className="mt-7" onSubmit={(e) => e.preventDefault()}>
          <label className="sr-only" htmlFor="biz-email">
            Work email
          </label>
          <input
            id="biz-email"
            type="email"
            placeholder={t('workEmailShort')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field"
            required
          />

          <label className="mt-5 flex items-center gap-3 text-[14px]">
            <input
              type="checkbox"
              checked={keepSignedIn}
              onChange={(e) => setKeepSignedIn(e.target.checked)}
              className="h-4 w-4 accent-purple"
            />
            {t('keep30')}
          </label>

          <button type="submit" className="btn mt-6 w-full">
            {t('next')}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-[13px] text-muted">
          <span className="h-px flex-1 bg-line" />
          {t('or')}
          <span className="h-px flex-1 bg-line" />
        </div>

        <button
          type="button"
          className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-line bg-[#F7F7F7] text-[15px] font-medium text-ink hover:bg-[#efefef]"
        >
          <GoogleIcon />
          {t('signInGoogle')}
        </button>

        <div className="mt-8 border-t border-line pt-6">
          <p className="m-0 text-[15px] font-semibold text-ink">Not an admin?</p>
          <p className="mt-2 text-[14px] leading-5 text-ink">
            To take work rides, set up a{' '}
            <Link to="/ride" className="font-medium text-purple underline underline-offset-2">
              rider business profile
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center">
          <Link to="/business/contact" className="text-[14px] font-medium text-purple underline underline-offset-2">
            Get login support
          </Link>
        </p>
      </div>

      <p className="mt-6 text-[13px] text-muted">
        Need an account?{' '}
        <Link to="/business/signup" className="underline hover:text-ink">
          {t('createAccount')}
        </Link>
      </p>
    </div>
  )
}
