import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'

const options = [
  {
    title: 'Business Sales',
    body: 'I am interested in using Joy Ride Business services at my company',
    to: '#sales',
  },
  {
    title: 'Business Support',
    body: 'I need help with my business account or business profile',
    href: 'https://help.joyride.et',
  },
  {
    title: 'Driver Support',
    body: 'I am interested in or need help driving with Joy Ride',
    to: '/driver',
  },
  {
    title: 'Rider Support',
    body: 'I need help or have questions about riding with Joy Ride',
    to: '/rider',
  },
  {
    title: 'Other Help',
    body: 'I have a different question',
    href: 'https://help.joyride.et',
  },
] as const

export default function BusinessContact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <div>
      <Header variant="business" />
      <main>
        <section className="bg-white">
          <div className="module-inner px-6 py-14 lg:px-10 lg:py-16">
            <h1
              className="m-0 text-ink"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(32px, 4.5vw, 48px)',
                fontWeight: 600,
                lineHeight: 1.12,
              }}
            >
              Get in touch
            </h1>
            <h2 className="mt-8 text-[22px] font-semibold">Who would you like to get in touch with?</h2>
            <p className="mt-2 max-w-[560px] text-[16px] leading-[24px] text-muted">
              Choose the option that best fits your need below
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {options.map((opt) =>
                'href' in opt ? (
                  <a
                    key={opt.title}
                    href={opt.href}
                    className="rounded-2xl border border-line bg-soft p-6 transition hover:border-ink"
                  >
                    <h3 className="m-0 text-[18px] font-semibold">{opt.title}</h3>
                    <p className="mt-2 m-0 text-[14px] leading-5 text-muted">{opt.body}</p>
                  </a>
                ) : (
                  <Link
                    key={opt.title}
                    to={opt.to}
                    className="rounded-2xl border border-line bg-soft p-6 transition hover:border-ink"
                  >
                    <h3 className="m-0 text-[18px] font-semibold">{opt.title}</h3>
                    <p className="mt-2 m-0 text-[14px] leading-5 text-muted">{opt.body}</p>
                  </Link>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="sales" className="module bg-soft">
          <div className="module-inner grid max-w-[1100px] items-start gap-12 md:grid-cols-2">
            <div>
              <img
                src={`${CDN}/3Mzx1HvmiIv0iYxIirHEAa/37c5dbd30e2fdf62449c088033d3d1e6/contact-us-business-sales-thumbnail.png?w=900&q=70&fm=webp`}
                alt=""
                className="w-full rounded-2xl object-cover"
              />
              <h2 className="mt-8 h-section">Talk to Sales</h2>
              <p className="p-lead">
                Our team is happy to answer your questions about Joy Ride Business. Fill out the form
                below and a Joy Ride Business sales representative will reach out soon. If you are looking
                for support, please submit a request using one of the resources listed above.
              </p>
            </div>

            <form
              className="rounded-2xl border border-line bg-white p-6 lg:p-8"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              {sent ? (
                <p className="m-0 text-[16px] font-medium text-ink">
                  Thanks — a sales representative will reach out soon.
                </p>
              ) : (
                <>
                  <label className="block text-[13px] font-medium text-muted">
                    Full name*
                    <input
                      className="field mt-1"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </label>
                  <label className="mt-4 block text-[13px] font-medium text-muted">
                    Work email*
                    <input
                      type="email"
                      className="field mt-1"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </label>
                  <label className="mt-4 block text-[13px] font-medium text-muted">
                    Company*
                    <input
                      className="field mt-1"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      required
                    />
                  </label>
                  <label className="mt-4 block text-[13px] font-medium text-muted">
                    How can we help?*
                    <textarea
                      className="field mt-1 min-h-[120px] resize-y"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </label>
                  <button type="submit" className="btn mt-6">
                    Submit
                  </button>
                  <p className="mt-4 text-[13px] text-muted">
                    Prefer to create an account yourself?{' '}
                    <Link to="/business/signup" className="underline">
                      Get started
                    </Link>
                  </p>
                </>
              )}
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
