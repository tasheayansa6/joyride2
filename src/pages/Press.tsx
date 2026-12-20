import { CardGrid, ContentBand, MidCta, PageHero, PageShell } from '../components/PageShell'

const notes = [
  {
    title: 'Brand',
    body: 'Joy Ride. Purple #820076, pink #FF00BF, ink #1D0C17. Wordmark is two words, lowercase.',
  },
  {
    title: 'Products',
    body: 'Passenger app, Driver app (separate), Admin web, Joy Ride Business.',
  },
  {
    title: 'Coverage',
    body: 'Addis Ababa, Adama, Hawassa, Bahir Dar, Mekelle, Dire Dawa.',
  },
  {
    title: 'Safety',
    body: 'Verified drivers, live trip sharing, in-app SOS, Call 112 for emergencies.',
  },
  {
    title: 'Payments',
    body: 'Transparent ETB fares. Cash, Telebirr, CBE Birr, and card where available.',
  },
  {
    title: 'Founding focus',
    body: 'Ethiopia-first ride-hailing with two mobile apps and one operations desk.',
  },
]

export default function Press() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Press"
        title="Media kit"
        lead="For interviews and city launch coverage. Use these names and colors so the story matches the product."
        cta={{ to: '/business/contact', label: 'Press contact' }}
      />
      <ContentBand title="Quick facts" lead="Copy-ready lines for articles and briefings." tint="soft">
        <CardGrid items={notes} />
      </ContentBand>
      <ContentBand title="How to credit us" tint="white">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="panel">
            <h3 className="h-card">Name</h3>
            <p className="p-body">
              Use <strong>Joy Ride</strong> (two words). Passenger product is Joy Ride; driver product is
              Joy Ride Driver; ops is Admin web.
            </p>
          </article>
          <article className="panel">
            <h3 className="h-card">Visuals</h3>
            <p className="p-body">
              Request screenshots and wordmark files from press. Do not recolor the logo or swap purple for
              other brand primaries.
            </p>
          </article>
        </div>
      </ContentBand>
      <MidCta
        title="Interview or city launch story?"
        lead="We can arrange product demos, founder quotes, and verified stats for your piece."
        cta={{ to: '/business/contact', label: 'Contact press' }}
      />
    </PageShell>
  )
}
