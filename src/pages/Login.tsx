import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LanguagePicker } from '../components/LanguagePicker'
import { JoyRideLogo } from '../components/JoyRideLogo'
import { useLang } from '../i18n/LanguageContext'

export default function Login() {
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState<'phone' | 'code' | 'done'>('phone')
  const [keepSignedIn, setKeepSignedIn] = useState(true)
  const [error, setError] = useState('')
  const { t } = useLang()

  function submitPhone(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const clean = phone.replace(/\s/g, '')
    if (!/^[79]\d{8}$/.test(clean)) {
      setError('Enter a valid Ethiopian mobile (9 digits after +251).')
      return
    }
    setStep('code')
  }

  function submitCode(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (code.trim().length < 4) {
      setError('Enter the 4-digit code (demo: any 4 digits).')
      return
    }
    setStep('done')
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-[#FFE6F4] px-4 py-10">
      <div className="mb-5">
        <LanguagePicker />
      </div>

      <div className="w-full max-w-[420px] rounded-2xl bg-white p-8 shadow-[0_8px_40px_rgba(29,12,23,0.12)]">
        <JoyRideLogo size={36} to="/" />
        {step === 'done' ? (
          <>
            <h1 className="mt-6 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">Welcome back</h1>
            <p className="mt-3 text-[16px] leading-6 tracking-[-0.01em] text-muted">You&apos;re signed in. Ready to ride.</p>
            <Link to="/ride" className="btn mt-8 w-full">
              Get a ride
            </Link>
          </>
        ) : step === 'code' ? (
          <>
            <h1 className="mt-6 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">Enter code</h1>
            <p className="mt-3 text-[16px] leading-6 tracking-[-0.01em] text-muted">
              Sent to +251 {phone.replace(/\s/g, '')}. Demo: any 4 digits.
            </p>
            <form className="mt-8" onSubmit={submitCode}>
              <input
                type="text"
                inputMode="numeric"
                placeholder="4-digit code"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="field"
                required
              />
              {error ? <p className="mt-3 text-[13px] font-medium text-[#E31B23]">{error}</p> : null}
              <button type="submit" className="btn mt-6 w-full">
                Verify
              </button>
            </form>
          </>
        ) : (
          <>
            <h1 className="mt-6 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
              {t('welcomeBack')}
            </h1>
            <p className="mt-3 text-[16px] leading-6 tracking-[-0.01em] text-muted">{t('textCode')}</p>

            <form className="mt-8" onSubmit={submitPhone}>
              <div className="field-phone">
                <span className="inline-flex items-center gap-2 border-r border-line pr-3 text-[15px]">
                  <span aria-hidden="true">🇪🇹</span> +251
                </span>
                <input
                  type="tel"
                  placeholder={t('phoneNumber')}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^\d\s]/g, ''))}
                  className="min-w-0 flex-1 border-0 bg-transparent outline-none"
                  required
                />
              </div>

              <p className="mt-4 text-[11px] leading-4 text-muted">
                By continuing, you agree to receive informational and account texts from Joy Ride.
                Message &amp; data rates may apply.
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

              {error ? <p className="mt-3 text-[13px] font-medium text-[#E31B23]">{error}</p> : null}

              <button type="submit" className="btn mt-6 w-full">
                {t('continuePhone')}
              </button>
            </form>

            <p className="mt-5 text-center text-[14px]">
              New here?{' '}
              <Link to="/signup" className="font-semibold text-purple underline-offset-2 hover:underline">
                Sign up
              </Link>
            </p>
          </>
        )}
      </div>

      <p className="mt-8 text-[12px] text-muted">
        <Link to="/" className="hover:underline">
          ← Back to Joy Ride
        </Link>
      </p>
    </div>
  )
}
