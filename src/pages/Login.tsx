import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LanguagePicker } from '../components/LanguagePicker'
import { JoyRideLogo } from '../components/JoyRideLogo'
import { useLang } from '../i18n/LanguageContext'

export default function Login() {
  const [phone, setPhone] = useState('')
  const [keepSignedIn, setKeepSignedIn] = useState(true)
  const { t } = useLang()

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-[#FFE6F4] px-4 py-10">
      <div className="mb-5">
        <LanguagePicker />
      </div>

      <div className="w-full max-w-[420px] rounded-2xl bg-white p-8 shadow-[0_8px_40px_rgba(29,12,23,0.12)]">
        <JoyRideLogo size={36} to="/" />
        <h1
          className="mt-6 text-[28px] font-semibold leading-tight text-ink"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {t('welcomeBack')}
        </h1>
        <p className="mt-2 text-[15px] text-muted">{t('textCode')}</p>

        <form className="mt-8" onSubmit={(e) => e.preventDefault()}>
          <div className="field-phone">
            <span className="inline-flex items-center gap-2 border-r border-line pr-3 text-[15px]">
              <span aria-hidden="true">🇪🇹</span> +251
            </span>
            <input
              type="tel"
              placeholder={t('phoneNumber')}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="min-w-0 flex-1 border-0 bg-transparent outline-none"
              required
            />
          </div>

          <p className="mt-4 text-[11px] leading-4 text-muted">
            By continuing, you agree to receive informational and account texts from Joy Ride. Message
            &amp; data rates may apply. Frequency varies. Reply STOP to opt out, HELP for help.
          </p>

          <label className="mt-5 flex items-center gap-3 text-[14px]">
            <input
              type="checkbox"
              checked={keepSignedIn}
              onChange={(e) => setKeepSignedIn(e.target.checked)}
              className="h-4 w-4 accent-purple"
            />
            {t('keepSignedIn')}
          </label>

          <button type="submit" className="btn mt-6 w-full">
            {t('continuePhone')}
          </button>
        </form>

        <p className="mt-5 text-center text-[14px]">
          <Link to="/ride" className="font-medium text-purple underline-offset-2 hover:underline">
            New phone number? Find your account
          </Link>
        </p>
      </div>

      <p className="mt-8 text-[12px] text-muted">
        <Link to="/" className="hover:underline">
          ← Back to Joy Ride
        </Link>
      </p>
    </div>
  )
}
