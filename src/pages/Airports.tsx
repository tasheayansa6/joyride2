import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const tips = [
  {
    title: 'Bole (ADD)',
    body: 'Meet at the signed pickup bays. Share your flight if you want the driver to wait.',
  },
  {
    title: 'Priority Pickup',
    body: 'Fastest match when you land. Fares shown in ETB before you confirm.',
  },
  {
    title: 'XL for luggage',
    body: 'Up to six seats and space for bags — the usual choice for family arrivals.',
  },
]

export default function Airports() {
  return (
    <PageShell>
      <PageHero
        kicker="Airports"
        title="Land, then ride — without the taxi scramble"
        lead="Reserve a trip the night before or request on landing. Drivers know Terminal 2 pickup rules."
        cta={{ to: '/ride', label: 'Start your journey' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={tips} />
        </div>
      </section>
    </PageShell>
  )
}
