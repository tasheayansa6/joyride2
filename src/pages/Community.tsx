import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const rules = [
  {
    title: 'Respect every ride',
    body: 'No harassment, discrimination, or unsafe requests. Riders and drivers share the same standard.',
  },
  {
    title: 'Keep the trip as booked',
    body: 'Pickup and drop-off stay in the app. Extra stops need a new request so fares stay fair.',
  },
  {
    title: 'Safety first',
    body: 'Seatbelts on. Share the trip. Use SOS or call 112 if you feel unsafe — no judgment.',
  },
  {
    title: 'Honest ratings',
    body: 'Rate the experience, not the person. Serious issues go to Help so Safety can review.',
  },
  {
    title: 'Clean vehicles',
    body: 'Drivers keep cars road-ready. Riders leave the cabin as they found it.',
  },
  {
    title: 'Account integrity',
    body: 'One person per account. Sharing logins can freeze both passenger and driver access.',
  },
]

export default function Community() {
  return (
    <PageShell>
      <PageHero
        kicker="Community"
        title="Guidelines for riders and drivers"
        lead="Clear rules so every trip across Ethiopia feels accountable — same brand, two apps, one standard."
        cta={{ to: '/safety', label: 'See safety tools' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={rules} />
        </div>
      </section>
    </PageShell>
  )
}
