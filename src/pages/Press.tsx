import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const notes = [
  { title: 'Brand', body: 'Joy Ride. Green #0A8F3C, yellow #F5C518, ink #1A2B2E. Wordmark is two words, lowercase.' },
  { title: 'Products', body: 'Passenger app, Driver app (separate), Admin web, Joy Ride Business.' },
  { title: 'Coverage', body: 'Addis Ababa, Adama, Hawassa, Bahir Dar, Mekelle, Dire Dawa.' },
]

export default function Press() {
  return (
    <PageShell>
      <PageHero
        kicker="Press"
        title="Media kit"
        lead="For interviews and city launch coverage. Use these names and colors so the story matches the product."
        cta={{ to: '/business/contact', label: 'Contact' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={notes} />
        </div>
      </section>
    </PageShell>
  )
}
