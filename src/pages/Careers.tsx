import { CardGrid, ContentBand, MidCta, PageHero, PageShell, StepGrid } from '../components/PageShell'

const roles = [
  { title: 'Operations dispatcher', body: 'Addis Ababa · Safety desk, live SOS, city coverage.' },
  { title: 'Driver success', body: 'KYC reviews, insurance follow-up, city launches.' },
  { title: 'Product designer', body: 'Passenger + driver apps. Purple/pink system, Plus Jakarta Sans.' },
  { title: 'Backend engineer', body: 'Matching, ETB payments, trip state. Ethiopia-first.' },
  { title: 'City partnerships', body: 'Airports, hospitals, campuses — grow coverage city by city.' },
  { title: 'Support lead', body: '24/7 rider and driver help in Amharic, English, and more.' },
]

export default function Careers() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Company"
        title="Build ride-hailing for Ethiopia"
        lead="We are hiring a small team around the passenger app, driver app, and admin desk."
        cta={{ to: '/business/contact', label: 'Apply / get in touch' }}
      />
      <ContentBand
        kicker="How we hire"
        title="A short, respectful process"
        lead="No endless rounds. Clear role, clear timeline, clear next step."
        tint="soft"
        center
      >
        <StepGrid
          steps={[
            { title: 'Apply', body: 'Send your CV and a short note on why Ethiopia mobility matters to you.' },
            { title: 'Talk', body: 'One conversation with the hiring lead — product, ops, or engineering.' },
            { title: 'Work sample', body: 'A small, paid task that mirrors real work — not a trick quiz.' },
            { title: 'Offer', body: 'Written offer with role, city, and start date. Usually within two weeks.' },
          ]}
        />
      </ContentBand>
      <ContentBand title="Open roles" lead="Based in Addis Ababa unless noted. Remote-friendly for engineering." tint="white">
        <CardGrid items={roles} tint="soft" />
      </ContentBand>
      <MidCta
        title="Don’t see your role?"
        lead="Tell us what you do best. We keep a talent list for city launches."
        cta={{ to: '/business/contact', label: 'Email careers' }}
      />
    </PageShell>
  )
}
