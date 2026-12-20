import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const items = [
  {
    title: 'Third-party cover',
    body: 'Active vehicle insurance is required before you go online in any city.',
  },
  {
    title: 'In-trip protection',
    body: 'Rides accepted in the driver app are logged for claims with our safety desk.',
  },
  {
    title: 'What to do after a crash',
    body: 'Move to safety, call 112 if needed, then report in the app so admin can freeze the trip.',
  },
]

export default function Insurance() {
  return (
    <PageShell variant="driver">
      <PageHero
        kicker="Insurance"
        title="Drive with cover that operations can verify"
        lead="Upload your policy in the driver app. Admin reviews it before you take jobs."
        cta={{ to: '/driver', label: 'Become a driver' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={items} />
        </div>
      </section>
    </PageShell>
  )
}
