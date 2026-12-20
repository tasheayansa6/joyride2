import { useState, type ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import { LanguagePicker } from '../components/LanguagePicker'
import { useLang } from '../i18n/LanguageContext'

const LOGO = 'https://cdn.jsdelivr.net/gh/Chapa-Et/ethiopianlogos@main/logos'

const partners = [
  { name: 'Ethio Telecom', src: `${LOGO}/ethio_telecom/ethio_telecom.png` },
  { name: 'Dashen Bank', src: `${LOGO}/dashen_bank/dashen_bank.png` },
  { name: 'Ethiopian Airlines', src: `${LOGO}/ethiopian_airlines/ethiopian_airlines.png` },
  { name: 'Addis Ababa University', src: `${LOGO}/addis_ababa_university/addis_ababa_university.png` },
  { name: 'Commercial Bank of Ethiopia', src: `${LOGO}/commercial_bank_of_ethiopia/commercial_bank_of_ethiopia.png` },
  { name: 'Awash Bank', src: `${LOGO}/awash_international_bank/awash_international_bank.png` },
] as const

const industries = [
  'Healthcare',
  'Technology',
  'Automotive',
  'Education',
  'Hospitality',
  'Government',
  'Other',
] as const

export default function BusinessSignup() {
  const { t } = useLang()
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    org: '',
    industry: '',
  })

  const set = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  return (
    <div className="flex min-h-svh flex-col lg:flex-row">
      {/* Left marketing panel */}
      <aside className="bg-[#1a0a14] px-8 py-10 text-white lg:w-[42%] lg:px-12 lg:py-14">
        <div className="flex items-center justify-between gap-4">
          <Link to="/business" className="inline-flex items-baseline gap-1.5" aria-label="Joy Ride Business">
            <span
              className="text-[28px] font-bold leading-none text-[#FF00BF]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              joy ride
            </span>
            <span className="text-[18px] text-white">business</span>
          </Link>
          <div className="rounded-full bg-white/10 px-2 py-1 text-white [&_button]:text-white">
            <LanguagePicker />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8">
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex h-[72px] items-center justify-center rounded-xl bg-white/95 px-3 py-2"
            >
              <img
                src={p.src}
                alt={p.name}
                className="max-h-12 max-w-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <p className="mt-14 max-w-[360px] text-[16px] leading-7 text-white/85">
          Join Ethiopian companies — from startups in Addis Ababa to enterprises with thousands of
          employees. Whether you have 3 people or 3,000, Joy Ride Business is here for your
          transportation needs across Ethiopia.
        </p>
      </aside>

      {/* Right form */}
      <main className="flex flex-1 items-start justify-center bg-white px-6 py-10 lg:px-14 lg:py-14">
        <div className="w-full max-w-[480px]">
          <h1
            className="m-0 text-[28px] font-semibold leading-tight text-ink"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {t('createBizAccount')}
          </h1>
          <p className="mt-3 text-[15px] leading-6 text-muted">{t('noSubscription')}</p>

          <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Work email address*"
              value={form.email}
              onChange={set('email')}
              className="field"
              required
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="First name*"
                value={form.firstName}
                onChange={set('firstName')}
                className="field"
                required
              />
              <input
                type="text"
                placeholder="Last name*"
                value={form.lastName}
                onChange={set('lastName')}
                className="field"
                required
              />
            </div>

            <input
              type="tel"
              placeholder="Phone number*"
              value={form.phone}
              onChange={set('phone')}
              className="field"
              required
            />

            <input
              type="text"
              placeholder="Organization name*"
              value={form.org}
              onChange={set('org')}
              className="field"
              required
            />

            <select
              value={form.industry}
              onChange={set('industry')}
              className="field appearance-none bg-white"
              required
            >
              <option value="" disabled>
                Industry*
              </option>
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            <p className="pt-1 text-[12px] leading-5 text-muted">
              By creating this account, I agree to the{' '}
              <Link to="/terms" className="underline">
                Joy Ride Business Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="underline">
                Joy Ride Privacy Policy
              </Link>
              .
            </p>

            <button type="submit" className="btn mt-2 w-full sm:w-auto">
              {t('createAccount')}
            </button>
          </form>

          <p className="mt-6 text-[14px] text-ink">
            Already have an organization account?{' '}
            <Link to="/business/login" className="font-medium text-purple underline underline-offset-2">
              {t('logIn')}
            </Link>
          </p>
          <p className="mt-3 text-[14px] text-ink">
            Not here to sign up your company?{' '}
            <Link to="/ride" className="font-medium text-purple underline underline-offset-2">
              Sign up as business traveler
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
