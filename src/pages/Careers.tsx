import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const roles = [
  { title: 'Operations dispatcher', body: 'Addis Ababa · Safety desk, live SOS, city coverage.' },
  { title: 'Driver success', body: 'KYC reviews, insurance follow-up, city launches.' },
  { title: 'Product designer', body: 'Passenger + driver apps. Purple/pink system, Plus Jakarta Sans.' },
  { title: 'Backend engineer', body: 'Matching, ETB payments, trip state. Ethiopia-first.' },
]

export default function Careers() {
  return (
    <PageShell>
      <PageHero
        kicker="Company"
        title="Build ride-hailing for Ethiopia"
        lead="We are hiring a small team around the passenger app, driver app, and admin desk."
        cta={{ to: '/business/contact', label: 'Get in touch' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={roles} />
        </div>
      </section>
    </PageShell>
  )
}
