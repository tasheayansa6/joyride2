import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

const tips = [
  {
    title: 'Bole (ADD)',
    body: 'Meet at the signed pickup bays. Share your flight if you want the driver to wait.',
  },
  {
    title: 'Priority Pickup',
    body: 'Fastest match when you land. Fares shown in ETB before you confirm.',
  },
  {
    title: 'XL for luggage',
    body: 'Up to six seats and space for bags — the usual choice for family arrivals.',
  },
]

export default function Airports() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Airports"
        title="Land, then ride — without the taxi scramble"
        lead="Reserve a trip the night before or request on landing. Drivers know Terminal 2 pickup rules."
        cta={{ to: '/ride', label: 'Start your journey' }}
      />
      <ContentBand
        kicker="How it works"
        title="From gate to car in four clear steps"
        lead="Same flow every time — whether you land at dawn or after a late arrival."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            {
              title: 'Reserve or request',
              body: 'Book the night before, or open the app when you land and set Bole as pickup.',
            },
            {
              title: 'Pick your ride',
              body: 'Standard for most trips. Priority when you need a faster match. XL for bags and family.',
            },
            {
              title: 'Meet at the bay',
              body: 'Follow in-app pin guidance to the signed pickup area. See plate and driver name first.',
            },
            {
              title: 'Pay in ETB',
              body: 'Fare is shown before you go. Cash, Telebirr, CBE Birr, or card.',
            },
          ]}
        />
      </ContentBand>
      <ContentBand title="Built for Bole arrivals" lead="Tips riders use every week." tint="white">
        <CardGrid items={tips} tint="soft" />
      </ContentBand>
      <MidCta
        title="Flying in tonight?"
        lead="Reserve now so a verified driver is ready when you clear arrivals."
        cta={{ to: '/signup', label: 'Create account' }}
      />
    </PageShell>
  )
}
