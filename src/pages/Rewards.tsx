import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const items = [
  {
    title: 'Points per trip',
    body: 'Completed rides earn Joy Rewards points. Higher ratings unlock faster tiers.',
  },
  {
    title: 'Fuel & service partners',
    body: 'Redeem points at selected fuel and service partners in Addis Ababa.',
  },
  {
    title: 'Priority support',
    body: 'Gold drivers get faster KYC and payout help from the admin desk.',
  },
  {
    title: 'Bonuses stack',
    body: 'Rewards points stack with peak bonuses — shown before you accept a job.',
  },
]

export default function Rewards() {
  return (
    <PageShell variant="driver">
      <PageHero
        kicker="Joy Rewards"
        title="Give rides. Earn points. Score rewards."
        lead="The same brand language as the Driver app — lime accents on purple, clear ETB value."
        cta={{ to: '/driver', label: 'Start driving' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={items} />
        </div>
      </section>
    </PageShell>
  )
}
