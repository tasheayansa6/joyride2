import { Link } from 'react-router-dom'
import { PageHero, PageShell } from '../components/PageShell'

const topics = [
  {
    title: 'Passenger app',
    body: 'Fares, cancellations, lost items, and receipts in ETB.',
    to: '/rider',
  },
  {
    title: 'Driver app',
    body: 'Going online, documents, payouts, and insurance.',
    to: '/driver',
  },
  {
    title: 'Safety & SOS',
    body: 'Trip sharing, 112, and what happens after you tap SOS.',
    to: '/safety',
  },
  {
    title: 'Joy Ride Business',
    body: 'Company accounts, ride rules, and invoices.',
    to: '/business/contact',
  },
  {
    title: 'Cities',
    body: 'Where we operate and airport pickup rules.',
    to: '/cities',
  },
  {
    title: 'Payments',
    body: 'TeleBirr, CBE Birr, cards, and cash.',
    to: '/payments',
  },
]

export default function Help() {
  return (
    <PageShell>
      <PageHero
        kicker="Help"
        title="How can we help?"
        lead="Pick a product. Most answers live in the app; this page routes you to the right team."
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="rounded-2xl border border-line bg-white p-6 transition hover:border-ink"
              >
                <h3 className="m-0 text-[18px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 m-0 text-[15px] leading-6 text-muted">{item.body}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-[#1D0C17] p-8 text-white">
            <p className="eyebrow !text-[#FF00BF]">Emergency</p>
            <h2 className="mt-2 text-[28px] font-semibold">If you are in danger, call 112</h2>
            <p className="mt-2 max-w-[480px] text-[15px] text-[#d8c8d2]">
              Then open SOS in the passenger or driver app so our desk can keep the trip open.
            </p>
            <a href="tel:112" className="btn mt-6 !bg-pink">
              Call 112
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
