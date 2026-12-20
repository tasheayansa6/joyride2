import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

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
      <ContentBand
        kicker="Apply flow"
        title="From download to first trip"
        lead="Most drivers finish KYC within a day once documents are clear."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'Install Driver app', body: 'Separate from the passenger app — look for Joy Ride Driver.' },
            { title: 'Submit documents', body: 'License, ID, libre, insurance, and vehicle photos.' },
            { title: 'Pass KYC', body: 'Admin reviews. You get an in-app notice when you can go online.' },
            { title: 'Take your first job', body: 'Go online in your city, accept a trip, and earn in ETB.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="Checklist" lead="Bring these before you start the apply form." tint="white">
        <CardGrid items={items} tint="soft" />
      </ContentBand>
      <MidCta
        title="Ready to apply?"
        lead="Meet the checklist, then open the Driver app apply flow."
        cta={{ to: '/driver', label: 'Become a driver' }}
      />
    </PageShell>
  )
}
