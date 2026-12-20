import { Link } from 'react-router-dom'
import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const tools = [
  {
    title: 'Share your trip',
    body: 'Send live location, driver details, and ETA to someone you trust on every ride.',
  },
  {
    title: 'In-app SOS',
    body: 'One tap to alert Joy Ride Safety and start an emergency call to 112 in Ethiopia.',
  },
  {
    title: 'Verified drivers',
    body: 'License, insurance, and vehicle photos are checked before a driver goes online.',
  },
  {
    title: 'Anonymous number',
    body: 'Call or text your driver without sharing your personal phone number.',
  },
  {
    title: 'Ride check-ins',
    body: 'If a trip looks unusual, we check in. You can always request help from the app.',
  },
  {
    title: '24/7 Safety desk',
    body: 'Dispatchers in Addis Ababa monitor SOS cases and keep the trip open until you are safe.',
  },
]

export default function Safety() {
  return (
    <PageShell>
      <PageHero
        kicker="Safety"
        title="Built so every ride in Ethiopia feels accountable"
        lead="Passenger app, driver app, and admin desk share the same safety playbook: verify people, share trips, and reach 112 fast."
        cta={{ to: '/ride', label: 'Get a ride' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <h2 className="h-section">Tools in both apps</h2>
          <p className="p-lead mb-8 max-w-[520px] text-muted">
            Same purple brand, same emergency number, two roles.
          </p>
          <CardGrid items={tools} />
          <p className="mt-10 m-0 text-[15px] text-ink">
            Emergency now:{' '}
            <a href="tel:112" className="font-semibold text-purple underline">
              Call 112
            </a>
            {' · '}
            <Link to="/help" className="font-semibold underline">
              Help Center
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  )
}
