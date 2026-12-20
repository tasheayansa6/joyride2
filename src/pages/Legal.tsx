import { PageHero, PageShell } from '../components/PageShell'

function LegalBody({ paragraphs }: { paragraphs: string[] }) {
  return (
    <section className="bg-soft">
      <div className="module-inner max-w-[720px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="space-y-4 rounded-2xl border border-line bg-white p-6 sm:p-8">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="m-0 text-[15px] leading-7 text-muted">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Terms() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Legal"
        title="Terms of service"
        lead="These terms cover the passenger app, driver app, and Joy Ride Ethiopia PLC websites."
      />
      <LegalBody
        paragraphs={[
          'Joy Ride is a licensed ride-hailing platform. We match riders and independent drivers. We do not operate as a taxi company.',
          'Fares are quoted in Ethiopian Birr before you confirm. Tolls, wait time, and cancellations may change the total.',
          'You must follow in-app safety tools and Ethiopian law. SOS cases may be shared with emergency services (112).',
          'Driver payouts run through TeleBirr or CBE Birr after the platform take rate. Disputes go through Help.',
          'Accounts are personal. Sharing login credentials can lead to suspension of passenger or driver access.',
          'Joy Ride Business profiles are governed by the organization that created them and these Terms.',
          'Last updated 18 December 2026. Contact legal@joyride.et for questions.',
        ]}
      />
    </PageShell>
  )
}

export function Privacy() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Legal"
        title="Privacy"
        lead="We collect only what we need to run rides, pay drivers, and keep people safe."
      />
      <LegalBody
        paragraphs={[
          'Account data: name, phone, and city. Ride data: pickup, drop-off, fare, and device location during a trip.',
          'Payments: TeleBirr / bank references. We do not store full card PANs on this demo site.',
          'Safety: SOS, trip shares, and 112 calls are retained so operations can follow up.',
          'We use analytics that help improve matching and ETB fare accuracy. You can ask Help what is stored on your account.',
          'You can request deletion of a passenger or driver account from Help, except records we must keep for law or claims.',
          'Last updated 18 December 2026. Contact privacy@joyride.et.',
        ]}
      />
    </PageShell>
  )
}
