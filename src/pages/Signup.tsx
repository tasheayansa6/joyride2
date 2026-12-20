import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LanguagePicker } from '../components/LanguagePicker'
import { JoyRideLogo } from '../components/JoyRideLogo'

type Step = 'details' | 'code' | 'done'

export default function Signup() {
  const [step, setStep] = useState<Step>('details')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  function submitDetails(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const clean = phone.replace(/\s/g, '')
    if (!name.trim() || name.trim().length < 2) {
      setError('Enter your full name.')
      return
    }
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
      setError('Enter the 4-digit code we texted you (demo: any 4 digits).')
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
            <h1 className="mt-6 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">You&apos;re in</h1>
            <p className="mt-3 text-[16px] leading-6 tracking-[-0.01em] text-muted">
              Welcome, {name.trim()}. Your passenger account is ready for Addis Ababa rides in ETB.
            </p>
            <Link to="/ride" className="btn mt-8 w-full">
              Get a ride
            </Link>
            <Link to="/login" className="mt-4 block text-center text-[14px] font-semibold text-purple underline-offset-2 hover:underline">
              Or go to log in
            </Link>
          </>
        ) : step === 'code' ? (
          <>
            <h1 className="mt-6 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">Confirm your number</h1>
            <p className="mt-3 text-[16px] leading-6 tracking-[-0.01em] text-muted">
              We sent a code to +251 {phone.replace(/\s/g, '')}. Demo: enter any 4 digits.
            </p>
            <form className="mt-8" onSubmit={submitCode}>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="4-digit code"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="field"
                required
              />
              {error ? <p className="mt-3 text-[13px] font-medium text-[#E31B23]">{error}</p> : null}
              <button type="submit" className="btn mt-6 w-full">
                Verify &amp; create account
              </button>
            </form>
            <button
              type="button"
              className="mt-4 w-full text-center text-[14px] font-semibold text-muted hover:text-ink"
              onClick={() => {
                setStep('details')
                setError('')
              }}
            >
              ← Edit phone number
            </button>
          </>
        ) : (
          <>
            <h1 className="mt-6 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-ink">Create your account</h1>
            <p className="mt-3 text-[16px] leading-6 tracking-[-0.01em] text-muted">
              Passenger signup for Joy Ride Ethiopia. Driver? Use the Driver app apply flow.
            </p>
            <form className="mt-8 space-y-4" onSubmit={submitDetails}>
              <input
                type="text"
                autoComplete="name"
                placeholder="Full name*"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="field"
                required
              />
              <div className="field-phone">
                <span className="inline-flex shrink-0 items-center gap-2 border-r border-line pr-3 text-[15px]">
                  <span aria-hidden="true">🇪🇹</span> +251
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="9XX XXX XXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^\d\s]/g, ''))}
                  className="min-w-0 flex-1 border-0 bg-transparent outline-none"
                  required
                />
              </div>
              <p className="text-[12px] leading-5 text-muted">
                By continuing you agree to our{' '}
                <Link to="/terms" className="underline">
                  Terms
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="underline">
                  Privacy
                </Link>
                .
              </p>
              {error ? <p className="text-[13px] font-medium text-[#E31B23]">{error}</p> : null}
              <button type="submit" className="btn w-full">
                Continue
              </button>
            </form>
            <p className="mt-5 text-center text-[14px]">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-purple underline-offset-2 hover:underline">
                Log in
              </Link>
            </p>
          </>
        )}
      </div>

      <p className="mt-8 text-[12px] text-muted">
        <Link to="/" className="hover:underline">
          ← Back to Joy Ride
        </Link>
        {' · '}
        <Link to="/business/signup" className="hover:underline">
          Business signup
        </Link>
      </p>
    </div>
  )
}
