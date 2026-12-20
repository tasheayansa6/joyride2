import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const items = [
  {
    title: 'Express Pay',
    body: 'Cash out to TeleBirr or CBE Birr in about one to two hours after a trip clears.',
  },
  {
    title: 'Weekly summary',
    body: 'See trips, tips, bonuses, and take rate in the Driver app Earn tab.',
  },
  {
    title: 'Bonuses',
    body: 'Peak hours in Bole, airport queues, and city challenges show before you go online.',
  },
  {
    title: '100% of tips',
    body: 'Passenger tips are yours. Platform take rate only applies to the base fare.',
  },
]

export default function Earnings() {
  return (
    <PageShell variant="driver">
      <PageHero
        kicker="Earnings"
        title="How earning with Joy Ride works"
        lead="Clear ETB totals in the Driver app. Same purple system as the passenger product."
        cta={{ to: '/driver', label: 'Apply to drive' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={items} />
        </div>
      </section>
    </PageShell>
  )
}
