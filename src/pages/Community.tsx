import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

const rules = [
  {
    title: 'Respect every ride',
    body: 'No harassment, discrimination, or unsafe requests. Riders and drivers share the same standard.',
  },
  {
    title: 'Keep the trip as booked',
    body: 'Pickup and drop-off stay in the app. Extra stops need a new request so fares stay fair.',
  },
  {
    title: 'Safety first',
    body: 'Seatbelts on. Share the trip. Use SOS or call 112 if you feel unsafe — no judgment.',
  },
  {
    title: 'Honest ratings',
    body: 'Rate the experience, not the person. Serious issues go to Help so Safety can review.',
  },
  {
    title: 'Clean vehicles',
    body: 'Drivers keep cars road-ready. Riders leave the cabin as they found it.',
  },
  {
    title: 'Account integrity',
    body: 'One person per account. Sharing logins can freeze both passenger and driver access.',
  },
]

export default function Community() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Community"
        title="Guidelines for riders and drivers"
        lead="Clear rules so every trip across Ethiopia feels accountable — same brand, two apps, one standard."
        cta={{ to: '/safety', label: 'See safety tools' }}
      />
      <ContentBand
        kicker="Accountability"
        title="What happens when guidelines are broken"
        lead="We protect the trip first, then review fairly."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'Report in Help', body: 'Riders and drivers can flag a trip with notes and media if needed.' },
            { title: 'Safety reviews', body: 'Admin Safety desk checks GPS, ratings, and prior history.' },
            { title: 'Action', body: 'Warning, temporary hold, or permanent ban — based on severity.' },
            { title: 'Follow-up', body: 'Serious cases may include 112 or insurance. You get a status update.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="The standard we share" tint="white">
        <CardGrid items={rules} tint="soft" />
      </ContentBand>
      <MidCta
        title="Need to report something now?"
        lead="For emergencies call 112. For trip issues, open Help in the app or on the web."
        cta={{ to: '/help', label: 'Go to Help' }}
      />
    </PageShell>
  )
}
