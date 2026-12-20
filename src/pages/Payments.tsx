import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

const items = [
  {
    title: 'TeleBirr',
    body: 'Add funds or pay rides with TeleBirr. Driver payouts can land on TeleBirr too.',
  },
  {
    title: 'CBE Birr & cards',
    body: 'Link Commercial Bank of Ethiopia or a card in the passenger Wallet.',
  },
  {
    title: 'Cash',
    body: 'Still available in every live city. Confirm the ETB fare in-app before you ride.',
  },
  {
    title: 'Business invoices',
    body: 'Joy Ride Business consolidates trips into monthly invoices for finance teams.',
  },
]

export default function Payments() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Payments"
        title="Pay and get paid in Ethiopian Birr"
        lead="Passenger Wallet and Driver Earn use the same rails — TeleBirr, bank, cash."
        cta={{ to: '/help', label: 'Get help' }}
      />
      <ContentBand
        kicker="Riders"
        title="How paying for a trip works"
        lead="Always see the ETB total before you confirm."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'See the fare', body: 'Quote includes base fare. Tolls or wait time may adjust the total.' },
            { title: 'Choose how to pay', body: 'Cash, Telebirr, CBE Birr, or card — pick in the passenger app.' },
            { title: 'Ride', body: 'Driver sees payment method. Receipt lands in your trip history.' },
            { title: 'Tip if you want', body: 'Tips go 100% to the driver and show separately from the fare.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="Ways to pay and cash out" tint="white">
        <CardGrid items={items} tint="soft" />
      </ContentBand>
      <MidCta
        title="Need help with a payment?"
        lead="Wallet issues, failed TeleBirr, or Business invoices — Help can route you."
        cta={{ to: '/help', label: 'Open Help' }}
      />
    </PageShell>
  )
}
