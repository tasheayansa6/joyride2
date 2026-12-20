import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

const items = [
  {
    title: 'Points per trip',
    body: 'Completed rides earn Joy Rewards points. Higher ratings unlock faster tiers.',
  },
  {
    title: 'Fuel & service partners',
    body: 'Redeem points at selected fuel and service partners in Addis Ababa.',
  },
  {
    title: 'Priority support',
    body: 'Gold drivers get faster KYC and payout help from the admin desk.',
  },
  {
    title: 'Bonuses stack',
    body: 'Rewards points stack with peak bonuses — shown before you accept a job.',
  },
]

export default function Rewards() {
  return (
    <PageShell variant="driver">
      <PageHero
        kicker="Joy Rewards"
        title="Give rides. Earn points. Score rewards."
        lead="Stay online, keep ratings high, and unlock partner perks in ETB value."
        cta={{ to: '/driver', label: 'Start driving' }}
      />
      <ContentBand
        kicker="Tiers"
        title="How points turn into perks"
        lead="Transparent progress in the Driver app Earn tab."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'Complete trips', body: 'Every finished ride adds points. Cancellations do not.' },
            { title: 'Keep ratings up', body: 'Higher average ratings unlock Silver and Gold faster.' },
            { title: 'Redeem', body: 'Spend points at fuel and service partners, or hold for bigger rewards.' },
            { title: 'Stack bonuses', body: 'Peak city bonuses still pay — rewards sit on top, never instead.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="What you can unlock" tint="white">
        <CardGrid items={items} tint="soft" />
      </ContentBand>
      <MidCta
        title="Drive more. Earn more."
        lead="Apply, go online, and watch Joy Rewards grow with every trip."
        cta={{ to: '/earnings', label: 'See earnings' }}
      />
    </PageShell>
  )
}
