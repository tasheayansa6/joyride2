import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useLang } from '../i18n/LanguageContext'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'

const biz = {
  hero: `${CDN}/7B5oV0b4PI8LXUjYuGfQ5C/20104c43d8350a410aaaba684fc6a510/business-homepage-hero.png?w=1500&q=70&fm=webp`,
  solutions: `${CDN}/7ztSo0VVFfa3o2Z1mH7hwC/28171968eeb0e20bf241112f2ebdbb22/business-homepage-solutions.png?w=1500&q=70&fm=webp`,
  pass: `${CDN}/5m8ARoh4bACfj0Mj2M2MGz/702daacef68bdbd7c535bc5dc4f3531e/rider_lyftPass_riderCredit.png?w=900&q=70&fm=webp`,
  getStarted: `${CDN}/1rtJRvz3bsvHMQgdxFULhX/14f7fd48bcb8decd181b60eb7a8f279c/Brand_ID_7_25_Rideshare_Drop-off_XC_6909_Final-1200x800-5b2df79.jpg?w=1200&q=70&fm=webp`,
  healthcare: `${CDN}/roFqkUFPOJ75cv8KzbUKB/c2fa84034ed9104b97a3c23f00f0b8cc/healthcare.svg`,
  automotive: `${CDN}/5oR0eh0sbFlWss4igutQvR/89d30f40621237fd69c44a84cdacffe8/automotive.svg`,
  government: `${CDN}/76CzB1ghaWl39l4zfs6M35/f076747e507b361bba0dc4f779e651d4/government.svg`,
  higherEd: `${CDN}/1Bcaf3iylEZXhrpOSGFbyI/1809c5e38c8505e0bdaa3777666b1a6f/higher-education.svg`,
  transit: `${CDN}/3HZOA0fQGl9z18XgiXH5VG/0182809ec5efff729d9d0981cc220cd2/transit.svg`,
  hospitality: `${CDN}/3DqDtcqqazStoGrxIL1QcU/c4f621a4d88b0780f21b684bbcebf159/hospitality.svg`,
  case1: `${CDN}/7FKGgNkFT50juw9Ac037iM/c64bfae8821fd2f1ed206060f77f023d/Image.png?w=800&q=70&fm=webp`,
  case2: `${CDN}/4xH4oApbnNQ86gEIUqYoCr/1ea8a41846b444a4dd44ca2dd30dfca2/Image-1.png?w=800&q=70&fm=webp`,
  case3: `${CDN}/6tlI6sE7e6H8wk5HTDlkS3/a2bf8521b4f3ed6b0f3f97a3f70a4d51/Image-2.png?w=800&q=70&fm=webp`,
  case4: `${CDN}/1MqdTOCxtE1C7717filtDP/dd907cb085545a07e996d758ae1a3c4a/Image-3.png?w=800&q=70&fm=webp`,
  case5: `${CDN}/YTPOh01KNx9FgeCYu2h4I/ca5bf059a169f6b776fad2016ea6b080/Image-4.png?w=800&q=70&fm=webp`,
  case6: `${CDN}/6JabuHTI3ixjUsx1ynVsi8/404410ed5bfdf2d4f61dc75632d5a3f9/Image-5.png?w=800&q=70&fm=webp`,
  logoSf: `${CDN}/1YXpTe7NNgEAKrPpaVdJbH/e0c94f14e02cd3ec122a6c65221d5cdb/salesforce-logo.png?w=200&q=70&fm=webp`,
  logoSaferide: `${CDN}/1UPj6xstLLshkgaCNtoHKA/e2b3b309ba7681b26c32183a157918f4/saferide-logo.png?w=200&q=70&fm=webp`,
  logoMb: `${CDN}/3rUL4S1qM1S0hffhxZci3K/0c1fd776a77fa0c77162de777919b747/mercedes-logo.png?w=200&q=70&fm=webp`,
  logoAgero: `${CDN}/38TggfZZznrJjLcwBprz1C/66dc18e766309ea6cf6f1f05feb011e0/agero-logo.png?w=200&q=70&fm=webp`,
  logoUsc: `${CDN}/2yVyiKcf4gdzJj0ueHpsO4/f5cb1e85505aaf1dff5b4215a26a66a2/usc-logo.png?w=200&q=70&fm=webp`,
  logoOtog: `${CDN}/4A9TnddW5YwFfDM44jjJKS/ddecbefad96515885ac2718f03519dee/on-the-go-logo.png?w=200&q=70&fm=webp`,
} as const

const features = [
  {
    title: 'Ride reliably',
    body: "Get your people where they need to go through Joy Ride's on-demand transportation network and always-on safety measures.",
    icon: 'shield',
  },
  {
    title: 'Save time',
    body: "Put your ride programs on autopilot with seamless integration into your team's workflows, automated budget compliance and expenses, and travel management partner integrations.",
    icon: 'clock',
  },
  {
    title: 'Manage costs',
    body: 'Keep budgets under control by setting ride rules, monitoring usage, and tracking spending — all in one place.',
    icon: 'dollar',
  },
] as const

const solutionItems = [
  {
    title: 'Business travel',
    body: 'Make business travel easy and rewarding. Plus, get insights into transportation habits to improve the experience.',
  },
  {
    title: 'Healthcare',
    body: 'Provide patients with easy access to reliable rides to and from medical appointments.',
  },
  {
    title: 'Commute',
    body: 'Get employees where they need to be, when they need to be there, with options for every budget.',
  },
  {
    title: 'Courtesy',
    body: 'Request rides for the people who matter to your organization — with or without a smartphone.',
  },
  {
    title: 'Events',
    body: 'Give your guests a reliable way to get to events (and back home).',
  },
] as const

const industries = [
  { title: 'Healthcare', body: 'Help patients and caregivers get where they need to be.', icon: biz.healthcare },
  { title: 'Automotive', body: 'Make it easy for customers to get to and from your dealership.', icon: biz.automotive },
  { title: 'Government', body: 'Provide access to convenient, reliable rides to employees and community members.', icon: biz.government },
  { title: 'Higher Ed', body: 'Give students and staff a better option to get around.', icon: biz.higherEd },
  { title: 'Transit', body: 'Provide on-demand, last-mile connections to transit riders.', icon: biz.transit },
  { title: 'Hospitality', body: 'Take care of your guests at every step.', icon: biz.hospitality },
] as const

const cases = [
  {
    img: biz.case1,
    brand: 'Ethio Telecom',
    place: 'Addis Ababa · Bole & CMC',
    body: 'Field teams and call-center staff now ride between HQ, shops, and tower sites across the city — with clear ETB budgets and fewer late arrivals.',
    cta: 'Watch story',
  },
  {
    img: biz.case2,
    brand: 'Tikur Anbessa (Black Lion)',
    place: 'Lideta, Addis Ababa',
    body: 'Flexible patient rides helped more mothers and elders reach clinics on time — appointment no-shows dropped by 63%.',
    cta: 'Read story',
  },
  {
    img: biz.case3,
    brand: 'Awash Bank',
    place: 'Piassa & Kazanchis branches',
    body: 'Courtesy rides for priority customers made branch visits smoother and lifted daily foot traffic without hiring more drivers.',
    cta: 'Read story',
  },
  {
    img: biz.case4,
    brand: 'Ethiopian Airlines',
    place: 'Bole International Airport',
    body: 'Crew and passenger transfers between Bole Airport, hotels, and city centers arrive on schedule — even during peak travel seasons.',
    cta: 'Learn more',
  },
  {
    img: biz.case5,
    brand: 'Addis Ababa University',
    place: 'Sidist Kilo & Arat Kilo',
    body: 'Students and staff share safer evening rides between campuses and hostels — with trip rules parents and deans can trust.',
    cta: 'Learn more',
  },
  {
    img: biz.case6,
    brand: 'Regional health clinics',
    place: 'Hawassa · Bahir Dar · Mekelle · Adama',
    body: 'Joy Ride Healthcare connects patients in regional cities to vaccination days, antenatal visits, and referral hospitals.',
    cta: 'Learn more',
  },
] as const

const faqs = [
  {
    q: 'I want to use Joy Ride Business. How do I get started?',
    a: 'Create a free Joy Ride Business account with your work email. Invite your team, set ride rules and budgets, then start providing rides right away.',
  },
  {
    q: 'Does it cost anything to create a Joy Ride Business account?',
    a: 'No. Creating an account is free. You only pay for the rides your organization takes.',
  },
  {
    q: 'How do I know which Joy Ride Business product is best for me?',
    a: 'Whether you need Concierge, Joy Pass, or Business Profiles, our team can help you pick the right fit for your organization.',
  },
  {
    q: 'How do I log in?',
    a: 'Go to the Joy Ride Business login page and sign in with the email you used to create your account.',
  },
  {
    q: 'I have more questions. How can I get help?',
    a: 'Visit our support center or contact us — we’re happy to help you get set up.',
  },
] as const

function FeatureIcon({ type }: { type: (typeof features)[number]['icon'] }) {
  return (
    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF00BF] text-white">
      {type === 'shield' ? (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-2.8 7.8-7 9-4.2-1.2-7-4.5-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : type === 'clock' ? (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 8v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : (
        <span className="text-[18px] font-bold">Br</span>
      )}
    </div>
  )
}

export default function Business() {
  const industryRef = useRef<HTMLDivElement>(null)
  const [email, setEmail] = useState('')
  const [faqOpen, setFaqOpen] = useState<number | null>(null)
  const { t } = useLang()

  return (
    <div>
      <Header variant="business" />
      <main>
        {/* Hero */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-14 md:grid-cols-2 md:gap-14 lg:px-12 lg:py-20">
            <div>
              <h1
                className="m-0 text-ink"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(36px, 5vw, 52px)',
                  fontWeight: 600,
                  lineHeight: 1.1,
                }}
              >
                {t('openDoor')}
              </h1>
              <p className="mt-5 max-w-[480px] text-[17px] leading-[26px] text-ink">
                {t('openDoorBody')}
              </p>
              <form className="mt-8 max-w-[420px]" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder={t('workEmail')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field"
                  required
                />
                <Link to="/business/signup" className="btn mt-4">
                  {t('createAccount')}
                </Link>
                <p className="mt-4 text-[14px] text-muted">
                  {t('alreadyBusiness')}{' '}
                  <Link to="/business/login" className="underline">
                    {t('logIn')}
                  </Link>
                </p>
              </form>
            </div>
            <img
              src={biz.hero}
              alt="Business professionals getting into a Joy Ride"
              className="block w-full object-cover"
              style={{ aspectRatio: '4 / 3', borderRadius: 0 }}
            />
          </div>
        </section>

        {/* 3 pillars */}
        <section className="module bg-soft">
          <div className="module-inner grid gap-10 md:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="text-center">
                <FeatureIcon type={f.icon} />
                <h2 className="mt-5 text-[22px] font-semibold">
                  {f.title === 'Ride reliably'
                    ? t('rideReliably')
                    : f.title === 'Save time'
                      ? t('saveTime')
                      : t('manageCosts')}
                </h2>
                <p className="mt-3 text-[15px] leading-6 text-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Solutions */}
        <section id="solutions" className="module bg-white">
          <div className="module-inner split">
            <img
              src={biz.solutions}
              alt="Riders looking out at the Entoto hills"
              className="media"
            />
            <div>
              <h2 className="h-section">{t('solutions')}</h2>
              <p className="p-lead max-w-[480px]">
                Ground transportation isn&apos;t one-size-fits-all, because your people, and their
                lives, aren&apos;t either. Our teams work with organizations across a wide range of
                industries to deliver transportation solutions made for your business.
              </p>
              <ul className="mt-8 list-none space-y-6 p-0">
                {solutionItems.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF00BF]/15 text-[14px] text-[#FF00BF]">
                      ◆
                    </span>
                    <div>
                      <p className="m-0 font-semibold">{item.title}</p>
                      <p className="mt-1 m-0 text-[14px] leading-5 text-muted">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="module bg-soft">
          <div className="module-inner">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-[720px]">
                <h2 className="h-section">Solutions for every industry</h2>
                <p className="p-lead">
                  A smooth ride can turn a good day into a great one. That&apos;s why leaders from all
                  industries trust Joy Ride Business to help ensure that their customers, employees,
                  patients, students, and guests receive reliable transportation.
                </p>
                <a href="#cases" className="link-row font-semibold">
                  Learn more about the industries we serve →
                </a>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line"
                  onClick={() => industryRef.current?.scrollBy({ left: -280, behavior: 'smooth' })}
                  aria-label="Previous"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-purple text-white"
                  onClick={() => industryRef.current?.scrollBy({ left: 280, behavior: 'smooth' })}
                  aria-label="Next"
                >
                  →
                </button>
              </div>
            </div>

            <div ref={industryRef} className="mt-10 flex gap-4 overflow-x-auto pb-2">
              {industries.map((ind) => (
                <article
                  key={ind.title}
                  className="min-w-[220px] max-w-[240px] shrink-0 rounded-2xl border border-line bg-white p-6"
                >
                  <img src={ind.icon} alt="" className="mb-4 h-12 w-12 object-contain" />
                  <h3 className="text-[18px] font-semibold">{ind.title}</h3>
                  <p className="mt-2 text-[14px] leading-5 text-muted">{ind.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Products CTA */}
        <section className="module bg-white">
          <div className="module-inner split">
            <div>
              <h2 className="h-section max-w-[520px]">
                We&apos;ll help you find the right solution for your organization&apos;s unique needs
                — whether it&apos;s Concierge, Joy Pass, or Business Profiles.
              </h2>
              <a href="#solutions" className="btn mt-8">
                Products
              </a>
            </div>
            <div className="flex justify-center">
              <img src={biz.pass} alt="Joy Pass" className="w-full max-w-[360px] object-contain" />
            </div>
          </div>
        </section>

        {/* Case studies / Customers */}
        <section id="cases" className="module bg-white">
          <div className="module-inner">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="h-section">Stories from Ethiopian organizations</h2>
              <p className="p-lead">
                From Bole to Bahir Dar — see how hospitals, banks, universities, and airlines move
                their people with Joy Ride Business.
              </p>
              <Link
                to="/business/customers"
                className="mt-4 inline-block font-semibold text-purple underline underline-offset-2"
              >
                View all Ethiopian customer stories →
              </Link>
            </div>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {cases.map((c) => (
                <article key={c.brand}>
                  <img src={c.img} alt="" className="aspect-[3/2] w-full object-cover" />
                  <p className="mt-4 m-0 text-[13px] font-semibold tracking-[0.04em] text-[#FF00BF] uppercase">
                    {c.brand}
                  </p>
                  <p className="mt-1 m-0 text-[13px] text-muted">{c.place}</p>
                  <p className="mt-3 text-[16px] leading-6 text-ink">{c.body}</p>
                  <Link
                    to="/business/customers"
                    className="mt-3 inline-block text-[15px] font-medium text-[#FF00BF] underline underline-offset-2"
                  >
                    {c.cta}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Get started */}
        <section className="module bg-soft">
          <div className="module-inner split">
            <img
              src={biz.getStarted}
              alt="Colleagues starting a Joy Ride to work in Addis Ababa"
              className="media"
            />
            <div>
              <h2 className="h-section">Start moving your team across Ethiopia today</h2>
              <p className="p-lead max-w-[480px]">
                Whether you manage staff in Addis Ababa, guests at Bole Airport, or patients in
                regional clinics — set up Joy Ride Business in minutes. Invite your team, set ETB
                budgets, and ride.
              </p>
              <p className="mt-4 text-[15px] text-ink">
                Questions? Our Addis support team is here —{' '}
                <a
                  href="mailto:business@joyride.et"
                  className="underline decoration-[#FF00BF] underline-offset-2"
                >
                  business@joyride.et
                </a>{' '}
                or call +251 11 XXX XXXX.
              </p>
              <Link to="/business/signup" className="btn mt-8">
                Create your Ethiopian business account
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="module bg-white">
          <div className="module-inner max-w-[800px]">
            <h2 className="h-section">{t('faqs')}</h2>
            {faqs.map((item, i) => (
              <div key={item.q} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-[17px] font-semibold"
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  aria-expanded={faqOpen === i}
                >
                  {item.q}
                  <span aria-hidden="true">{faqOpen === i ? '▴' : '▾'}</span>
                </button>
                {faqOpen === i ? (
                  <p className="m-0 pb-5 text-[15px] leading-6 text-muted">{item.a}</p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
