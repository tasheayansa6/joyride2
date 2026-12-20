import { CardGrid, PageHero, PageShell } from '../components/PageShell'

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
    <PageShell>
      <PageHero
        kicker="Payments"
        title="Pay and get paid in Ethiopian Birr"
        lead="Passenger Wallet and Driver Earn use the same rails — TeleBirr, bank, cash."
        cta={{ to: '/help', label: 'Get help' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <CardGrid items={items} />
        </div>
      </section>
    </PageShell>
  )
}
