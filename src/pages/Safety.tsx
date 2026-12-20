import { Link } from 'react-router-dom'
import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

const tools = [
  {
    title: 'Share your trip',
    body: 'Send live location, driver details, and ETA to someone you trust on every ride.',
  },
  {
    title: 'In-app SOS',
    body: 'One tap to alert Joy Ride Safety and start an emergency call to 112 in Ethiopia.',
  },
  {
    title: 'Verified drivers',
    body: 'License, insurance, and vehicle photos are checked before a driver goes online.',
  },
  {
    title: 'Anonymous number',
    body: 'Call or text your driver without sharing your personal phone number.',
  },
  {
    title: 'Ride check-ins',
    body: 'If a trip looks unusual, we check in. You can always request help from the app.',
  },
  {
    title: '24/7 Safety desk',
    body: 'Dispatchers in Addis Ababa monitor SOS cases and keep the trip open until you are safe.',
  },
]

export default function Safety() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Safety"
        title="Built so every ride in Ethiopia feels accountable"
        lead="Passenger app, driver app, and admin desk share the same safety playbook: verify people, share trips, and reach 112 fast."
        cta={{ to: '/ride', label: 'Get a ride' }}
      />
      <ContentBand
        kicker="Playbook"
        title="What happens when you tap SOS"
        lead="Same flow for riders and drivers — Safety desk first, 112 when needed."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'Tap SOS', body: 'In the active trip screen. Location and trip ID go to Safety immediately.' },
            { title: 'Desk responds', body: 'Dispatchers in Addis open the trip, call you, and stay on the line.' },
            { title: 'Escalate if needed', body: 'We help you reach 112 and keep the ride record for follow-up.' },
            { title: 'Aftercare', body: 'Trip is reviewed. Accounts can be held while Safety finishes the case.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="Tools in both apps" lead="Same purple brand, same emergency number, two roles." tint="white">
        <CardGrid items={tools} tint="soft" />
        <p className="mt-10 m-0 text-[15px] text-ink">
          Emergency now:{' '}
          <a href="tel:112" className="font-semibold text-purple underline">
            Call 112
          </a>
          {' · '}
          <Link to="/help" className="font-semibold underline">
            Help Center
          </Link>
          {' · '}
          <Link to="/community" className="font-semibold underline">
            Community guidelines
          </Link>
        </p>
      </ContentBand>
      <MidCta
        title="Ride with tools that stay on"
        lead="Create an account, share every trip, and know 112 is one tap away."
        cta={{ to: '/signup', label: 'Sign up to ride' }}
      />
    </PageShell>
  )
}
