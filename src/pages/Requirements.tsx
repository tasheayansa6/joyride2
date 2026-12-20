import { CardGrid, PageHero, PageShell } from '../components/PageShell'

const items = [
  { title: 'Age & license', body: '21+ with a valid Ethiopian driving license for the vehicle class.' },
  { title: 'Vehicle', body: '2012 or newer, four doors, working A/C, and a clean interior.' },
  { title: 'Documents', body: 'National ID, libre, insurance, and a recent vehicle photo.' },
  { title: 'Background', body: 'KYC check through the admin desk before your first online hour.' },
  { title: 'Phone', body: 'Android or iPhone that can run the Joy Ride Driver app.' },
  { title: 'City', body: 'Apply in a live city: Addis Ababa, Adama, Hawassa, Bahir Dar, Mekelle, Dire Dawa.' },
]

export default function Requirements() {
  return (
    <PageShell variant="driver">
      <PageHero
        kicker="Requirements"
        title="What you need to drive with Joy Ride"
        lead="Clear list. Same checklist the admin KYC queue uses."
        cta={{ to: '/driver', label: 'Apply with your phone' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={items} />
        </div>
      </section>
    </PageShell>
  )
}
