import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

const items = [
  {
    title: 'Express Pay',
    body: 'Cash out to Telebirr or CBE Birr in about one to two hours after a trip clears.',
  },
  {
    title: 'Weekly summary',
    body: 'See trips, tips, bonuses, and take rate in the Driver app Earn tab.',
  },
  {
    title: 'Bonuses',
    body: 'Peak hours in Bole, airport queues, and city challenges show before you go online.',
  },
  {
    title: '100% of tips',
    body: 'Passenger tips are yours. Platform take rate only applies to the base fare.',
  },
]

export default function Earnings() {
  return (
    <PageShell variant="driver">
      <PageHero
        kicker="Earnings"
        title="How earning with Joy Ride works"
        lead="Clear ETB totals in the Driver app. Know what you keep before you go online."
        cta={{ to: '/driver', label: 'Apply to drive' }}
      />
      <ContentBand
        kicker="Cash out"
        title="From trip complete to money in your wallet"
        lead="No surprise hold times — see status in the Driver app."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'Finish the trip', body: 'Passenger rates; fare and tip post to your Earn tab.' },
            { title: 'Review totals', body: 'Base fare, tip, and any bonus show as separate lines in ETB.' },
            { title: 'Cash out', body: 'Send Express Pay to Telebirr or CBE Birr when you are ready.' },
            { title: 'Track payout', body: 'Status updates in-app until the transfer lands.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="What drivers ask about most" tint="white">
        <CardGrid items={items} tint="soft" />
      </ContentBand>
      <MidCta
        title="Ready to earn on your schedule?"
        lead="Apply once. After KYC, go online in Addis and keep 100% of tips."
        cta={{ to: '/driver', label: 'Start driver apply' }}
      />
    </PageShell>
  )
}