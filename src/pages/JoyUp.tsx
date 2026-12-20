import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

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
    <PageShell variant="home">
      <PageHero
        kicker="Joy Up"
        title="Making rides more accessible"
        lead="Transportation is access to work, care, and family. Joy Up programs lower barriers for communities across Ethiopia."
        cta={{ to: '/ride', label: 'Get a ride' }}
      />
      <ContentBand
        kicker="Impact"
        title="How Joy Up shows up in the app"
        lead="Programs appear as ride options or Wallet settings — never as a separate brand."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'Partner enrolls', body: 'Hospital, campus, or NGO sets eligibility with Joy Ride Business.' },
            { title: 'Rider qualifies', body: 'Eligible accounts see Joy Up options when requesting a trip.' },
            { title: 'Trip completes', body: 'Fare rules apply automatically. Receipts stay clear in ETB.' },
            { title: 'Community benefit', body: 'Round Up & Donate and access programs fund local partners.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="Programs" tint="white">
        <CardGrid items={programs} tint="soft" />
      </ContentBand>
      <MidCta
        title="Organization looking to partner?"
        lead="Healthcare, campus, and community programs start with Joy Ride Business."
        cta={{ to: '/business/contact', label: 'Talk to partnerships' }}
      />
    </PageShell>
  )
}
