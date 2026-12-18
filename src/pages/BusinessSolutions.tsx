import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SOLUTIONS_VIDEO_EMBED, SOLUTIONS_VIDEO_URL } from '../components/BusinessSubNav'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useLang } from '../i18n/LanguageContext'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'

const img = {
  hero: `${CDN}/2rItj2e3E8aIcwzrysr5Hy/cc2ab0db1c1bbd992824169310b4dda2/lyft-business-solutions-hero.png?w=1400&q=70&fm=webp`,
  cta: `${CDN}/3Fq8MkqbRhzIgducdbhDlZ/c86b0b659f1af398fae8f74456dbf25f/Frame_1.png?w=1200&q=70&fm=webp`,
  iconTravel: `${CDN}/7u1KCGTabdlLX3FbfHjEqZ/8e7468805a67df90414f34494fd20e7a/Web_Icons.svg`,
  iconHealth: `${CDN}/6upQsDkSymkYSBlTNeR8Wz/5426dfb13a5463da7e45f4c590510568/Web_Icons-1.svg`,
  iconCommute: `${CDN}/6sXfJSaNffAwk4C41MKjpg/75d4081cdd46e44b2e169b9d17326051/Web_Icons-2.svg`,
  iconCourtesy: `${CDN}/V81n4hfQvnbIderGiEv75/7a5aad2deceae9377a8407bc0470387b/Web_Icons-3.svg`,
  iconEvents: `${CDN}/14LPFXX2hCHUqVvAdD0wUt/c16327d14d560d5e2e17fc9323f8053d/Web_Icons-4.svg`,
  iconLoyalty: `${CDN}/5ughGe1bPC4RpLj8vbE4zu/0249c7d1ea2765f4314e35472a232b07/Web_Icons-5.svg`,
  illHealth: `${CDN}/6xZ4KMkzHN3ZMbrkHQVj2A/753a92f8005f1cf592dbb172c913c014/health-illustration.png?w=400&q=70&fm=webp`,
  illTravel: `${CDN}/3i8Ep1TzYINJ9NJzkHgxxK/b83476381cceda198ab61ad62ba51217/business-illustration.png?w=400&q=70&fm=webp`,
  illCommute: `${CDN}/5gzO0qj4YztEUhYj2JwtYJ/e2ee3f58a5f77f4469e0b5c455c6ac89/corporate-illustration.png?w=400&q=70&fm=webp`,
  illAuto: `${CDN}/5lPsN6Ic4HQtclU81n4VpC/908d017c6ac625f1b2af75080a2ae23b/automotive-illustration.png?w=400&q=70&fm=webp`,
  illEdu: `${CDN}/1kphbofpjJ6x7WRsWgWvPV/d21c3faa9e6e23802842d20205a153b4/education-illustration.png?w=400&q=70&fm=webp`,
  illTransit: `${CDN}/5BdYAu0680Tp1vpfKUi8dp/1c35d287ddcbbebe44a515a9ffba3df5/transit-illustration.png?w=400&q=70&fm=webp`,
  illHospitality: `${CDN}/74Hg25jWqlrtESTapAD9I2/dbf487e3e996f25179867e6a016f68c1/hospitality-illustration.png?w=400&q=70&fm=webp`,
} as const

const LOGO = 'https://cdn.jsdelivr.net/gh/Chapa-Et/ethiopianlogos@main/logos'

const partners = [
  { name: 'Ethio Telecom', src: `${LOGO}/ethio_telecom/ethio_telecom.png` },
  { name: 'Ethiopian Airlines', src: `${LOGO}/ethiopian_airlines/ethiopian_airlines.png` },
  { name: 'Dashen Bank', src: `${LOGO}/dashen_bank/dashen_bank.png` },
  { name: 'Awash Bank', src: `${LOGO}/awash_international_bank/awash_international_bank.png` },
  { name: 'Commercial Bank of Ethiopia', src: `${LOGO}/commercial_bank_of_ethiopia/commercial_bank_of_ethiopia.png` },
  { name: 'Addis Ababa University', src: `${LOGO}/addis_ababa_university/addis_ababa_university.png` },
  { name: 'Bank of Abyssinia', src: `${LOGO}/bank_of_abyssinia/bank_of_abyssinia.png` },
  { name: 'TeleBirr', src: `${LOGO}/tele_birr/tele_birr.png` },
] as const

const solutions = [
  {
    icon: img.iconTravel,
    title: 'Business Travel',
    body: 'Make business travel easy and rewarding. Plus, get insights into ground transportation habits to improve the experience.',
  },
  {
    icon: img.iconHealth,
    title: 'Healthcare',
    body: 'Provide patients with easy access to reliable rides to and from medical appointments.',
  },
  {
    icon: img.iconCommute,
    title: 'Commute',
    body: 'Get employees where they need to be, when they need to be there, with options for every budget.',
  },
  {
    icon: img.iconCourtesy,
    title: 'Courtesy',
    body: 'Request rides for the people who matter to your organization — with or without a smartphone.',
  },
  {
    icon: img.iconEvents,
    title: 'Events',
    body: 'Give your guests a reliable way to get to events (and back home).',
  },
  {
    icon: img.iconLoyalty,
    title: 'Customer loyalty',
    body: 'Reward your top customers with complimentary rides to and from your store.',
  },
] as const

const industries = [
  {
    img: img.illHealth,
    title: 'Healthcare',
    body: 'Provide access to reliable rides for patients and caregivers.',
  },
  {
    img: img.illTravel,
    title: 'Business travel',
    body: 'Improve employee travel with automatic expensing and exclusive travel rewards.',
  },
  {
    img: img.illCommute,
    title: 'Corporate commute',
    body: 'Get your people to and from work by covering all or a portion of their rides.',
  },
  {
    img: img.illAuto,
    title: 'Automotive',
    body: 'Shorten wait times, reduce shuttle costs, and simplify workflows at dealerships and repair shops.',
  },
  {
    img: img.illEdu,
    title: 'Higher education',
    body: 'Give students, faculty, and staff convenient rides at colleges and universities.',
  },
  {
    img: img.illTransit,
    title: 'Transit',
    body: 'Get riders where they need to go with last-mile connections that help boost ridership.',
  },
  {
    img: img.illHospitality,
    title: 'Hospitality',
    body: 'Lower shuttle costs and take care of your guests with rides throughout their stay.',
  },
] as const

export default function BusinessSolutions() {
  const { t } = useLang()
  const [email, setEmail] = useState('')
  const [emailBottom, setEmailBottom] = useState('')

  return (
    <div>
      <Header variant="business" />
      <main>
        {/* Hero */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-14 md:grid-cols-2 md:gap-14 lg:px-12 lg:py-16">
            <div>
              <h1
                className="m-0 text-ink"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(32px, 4.5vw, 48px)',
                  fontWeight: 600,
                  lineHeight: 1.12,
                }}
              >
                Solutions to your people-moving problems
              </h1>
              <p className="mt-5 max-w-[480px] text-[17px] leading-[26px] text-ink">
                Let us help solve your organization&apos;s transportation needs. Create a free Joy Ride
                Business account to get started today.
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
              src={img.hero}
              alt="Rider in a Joy Ride"
              className="block w-full object-cover"
              style={{ aspectRatio: '4 / 3' }}
            />
          </div>
        </section>

        {/* Partner logos */}
        <section className="module bg-soft">
          <div className="module-inner text-center">
            <h2 className="h-section">Organizations across Ethiopia partner with Joy Ride</h2>
            <p className="p-lead mx-auto mt-3 max-w-[560px]">
              Banks, hospitals, universities, and airlines from Addis Ababa to the regions trust Joy
              Ride Business to move their people.
            </p>
            <div className="mt-10 grid grid-cols-2 items-center gap-6 sm:grid-cols-4">
              {partners.map((p) => (
                <div
                  key={p.name}
                  className="flex h-[88px] items-center justify-center rounded-xl border border-line bg-white px-4 py-3"
                >
                  <img
                    src={p.src}
                    alt={p.name}
                    className="max-h-14 max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Overview video */}
        <section className="module bg-white">
          <div className="module-inner max-w-[960px]">
            <h2 className="h-section text-center">See Joy Ride Business in action</h2>
            <p className="p-lead mx-auto max-w-[560px] text-center">
              Watch how organizations use Joy Ride Business to move their people.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-black shadow-[0_16px_50px_rgba(29,12,23,0.15)]">
              <div className="relative aspect-video w-full">
                <iframe
                  title="Joy Ride Business solutions overview"
                  src={SOLUTIONS_VIDEO_EMBED}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <p className="mt-4 text-center text-[14px] text-muted">
              <a
                href={SOLUTIONS_VIDEO_URL}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-purple underline underline-offset-2"
              >
                Open video on YouTube →
              </a>
            </p>
          </div>
        </section>

        {/* Solution cards */}
        <section className="module bg-soft">
          <div className="module-inner">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {solutions.map((s) => (
                <article key={s.title} className="text-center">
                  <img src={s.icon} alt="" className="mx-auto h-14 w-14 object-contain" />
                  <h2 className="mt-4 text-[22px] font-semibold">{s.title}</h2>
                  <p className="mt-2 text-[15px] leading-6 text-muted">{s.body}</p>
                  <Link to="/business/products" className="link-row font-semibold">
                    Learn more →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="module bg-white">
          <div className="module-inner">
            <h2 className="h-section">Your business is our business</h2>
            <p className="p-lead max-w-[720px]">
              It&apos;s our job to help keep your business moving. We work with organizations across a
              wide range of industries to deliver transportation solutions tailored to your needs.
            </p>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {industries.map((item) => (
                <article key={item.title}>
                  <img
                    src={item.img}
                    alt=""
                    className="aspect-[5/4] w-full object-contain object-left"
                  />
                  <h3 className="mt-4 text-[18px] font-semibold">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-5 text-muted">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="module bg-soft">
          <div className="module-inner split">
            <div>
              <h2 className="h-section">Take care of your people and your transportation needs</h2>
              <p className="p-lead">
                Set up your organization&apos;s Joy Ride Business account and get started today.
              </p>
              <form className="mt-8 max-w-[420px]" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder={t('workEmail')}
                  value={emailBottom}
                  onChange={(e) => setEmailBottom(e.target.value)}
                  className="field"
                  required
                />
                <Link to="/business/signup" className="btn mt-4">
                  {t('createAccount')}
                </Link>
                <p className="mt-4 text-[14px]">
                  <a href="https://help.joyride.et" className="font-medium text-purple underline">
                    Visit our Help Center »
                  </a>
                </p>
              </form>
            </div>
            <img src={img.cta} alt="" className="media" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
