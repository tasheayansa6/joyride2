import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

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
      <ContentBand
        kicker="KYC"
        title="How insurance gets approved"
        lead="Same checklist the admin desk uses — no surprises at go-online."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'Upload policy', body: 'Photo of a valid third-party (or comprehensive) policy for your vehicle.' },
            { title: 'Admin review', body: 'Driver success checks dates, plate, and coverage within about 24 hours.' },
            { title: 'Go online', body: 'Once approved, insurance status shows green in the Driver app.' },
            { title: 'Renew on time', body: 'We remind you before expiry so you are not forced offline mid-week.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="What cover means on the road" tint="white">
        <CardGrid items={items} tint="soft" />
      </ContentBand>
      <MidCta
        title="Have your documents ready?"
        lead="Apply, upload license + insurance, and start the KYC queue."
        cta={{ to: '/requirements', label: 'See full requirements' }}
      />
    </PageShell>
  )
}
