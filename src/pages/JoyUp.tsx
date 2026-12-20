import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const programs = [
  {
    title: 'Healthcare rides',
    body: 'Priority matching for clinic and hospital appointments in Addis Ababa and partner cities.',
  },
  {
    title: 'Campus access',
    body: 'Discounted Wait & Save corridors near universities during exam weeks.',
  },
  {
    title: 'Older adults',
    body: 'Saved places, larger type in the passenger app, and drivers trained for curb-side help.',
  },
  {
    title: 'Round Up & Donate',
    body: 'Round your fare up in ETB and send the difference to partner community funds.',
  },
]

export default function JoyUp() {
  return (
    <PageShell>
      <PageHero
        kicker="Joy Up"
        title="Making rides more accessible"
        lead="Transportation is access to work, care, and family. Joy Up programs lower barriers without changing the purple brand."
        cta={{ to: '/ride', label: 'Get a ride' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={programs} />
        </div>
      </section>
    </PageShell>
  )
}
