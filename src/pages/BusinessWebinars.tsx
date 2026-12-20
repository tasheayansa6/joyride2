import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'
const q = '?w=900&q=70&fm=webp'

const webinars = [
  {
    img: `${CDN}/4YI9ETFEjHDUhSMaN3qfd8/46636215a12d6b598a89533e77dfda87/Navigating_Uncertainty-_The_Future_of_Business_Travel___Commute.jpeg${q}`,
    title: 'The future of business travel & commute in Ethiopia',
    body: 'Insights for Addis Ababa employers on commuting between Bole, CMC, and Kazanchis — plus how regional teams in Hawassa and Bahir Dar stay mobile with Joy Ride Business.',
    featured: true,
  },
  {
    img: `${CDN}/6Zsj8HhZi7kUXJ53RGg1H3/765c2eb24455f5ff02a7413ad6a1f800/Driving_Better_Outcomes_with_Lyft_Healthcare.jpg${q}`,
    title: 'Better health outcomes with Joy Ride Healthcare',
    body: 'See how Ethiopian clinics use rides to cut missed appointments and support CBHI patients from Lideta to regional referral hospitals.',
  },
  {
    img: `${CDN}/6LBiuwVCGrJ90D3JQMdWkQ/723d20f30ffdd11814500db112a043bf/Improving_access_to_care_for_seniors.jpg${q}`,
    title: 'Improving access to care for elders',
    body: 'Learn how Tikur Anbessa and community clinics partner with Joy Ride to get elders to checkups safely — without needing a family driver every time.',
  },
  {
    img: `${CDN}/7Ae1Krfm5Td9WmpKEsGFEY/a23bdce8b065d1f8103db88e642d5d81/A_game-changer_for_dealerships.png${q}`,
    title: 'Courtesy rides for banks & service centers',
    body: 'Awash Bank and local auto service centers use Joy Ride courtesy rides so customers reach branches and workshops without parking stress in Addis.',
  },
  {
    img: `${CDN}/Cq1obJlIHvXKkNsvE0PN2/7b5f8aec993e4d1070a6fcbe67eaab9f/Onboarding_your_business_travelers.png${q}`,
    title: 'Onboarding your Ethiopian business travelers',
    body: 'Get Ethio Telecom field teams and airline crews using your Joy Pass program — with clear ETB budgets and trip rules that stick.',
  },
  {
    img: `${CDN}/17GgsNQIGb3YGmj4ntPSPF/52e7cb4865865987e757ad423c1afa17/Better_patient_outcomes_with_Lyft.png${q}`,
    title: 'Fewer missed appointments with Joy Ride',
    body: 'Discover how St. Paul’s, Black Lion, and regional clinics team with Joy Ride to lower no-shows, reduce costs in ETB, and improve patient satisfaction.',
  },
  {
    img: `${CDN}/42rp2j5ccJwzfhLDqRotnZ/c7438474df0703594043115ce78eadf2/Your_Lyft_Concierge_toolkit.png${q}`,
    title: 'Your Joy Concierge toolkit for Ethiopia',
    body: 'Set up Concierge for hotels, NGOs, and corporate guests in Addis — step-by-step guidance for dispatchers who book rides without a rider app.',
  },
  {
    img: `${CDN}/4wp1mxpktaWKJ4O4irHo0C/9542fd6ca8f28c913dc1cb7ea237f1b6/Win_Back_Service_Revenue_with_Flexible_Transportation.jpg${q}`,
    title: 'Flexible rides when loaner cars aren’t available',
    body: 'When workshops can’t spare a loaner, Joy Ride keeps service customers moving across Addis Ababa — and brings them back for the next visit.',
  },
  {
    img: `${CDN}/5f9kuh2RRRL6X5QDUR3k7i/91e6cf36caf09caab8eed84a925b5bc5/Say_Hello_to_Lyft_Pass.png${q}`,
    title: 'Say hello to Joy Pass',
    body: 'Build custom programs for universities, banks, and ministries — cover rides for your people while staying in control of ETB budget and usage.',
  },
  {
    img: `${CDN}/1PpJsNYaAiatAce8I59CbW/b275f5f0832ddd38dccffa407b3effdb/How_Rideshare_Can_Reduce_Transportation_Barriers_to_Care.png${q}`,
    title: 'Cutting transport barriers to care in Ethiopia',
    body: 'Every year, millions of Ethiopians miss a medical appointment because they lack a reliable ride. Learn how Joy Ride Healthcare closes that gap.',
  },
] as const

export default function BusinessWebinars() {
  const [featured, ...rest] = webinars

  return (
    <div>
      <Header variant="business" />
      <main>
        <section style={{ background: '#ebe4f5' }}>
          <div className="module-inner px-6 py-14 text-center lg:px-10 lg:py-16">
            <h1
              className="m-0 text-ink"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(28px, 4vw, 44px)',
                fontWeight: 600,
                lineHeight: 1.15,
              }}
            >
              Joy Ride Business webinars for Ethiopia
            </h1>
            <p className="mx-auto mt-4 max-w-[640px] text-[17px] leading-[26px] text-ink">
              Live and on-demand sessions for Ethiopian employers, clinics, banks, and universities
              — from Addis Ababa to the regions.
            </p>
          </div>
        </section>

        <section className="module bg-white">
          <div className="module-inner">
            <article className="mx-auto max-w-[900px]">
              <img src={featured.img} alt="" className="aspect-[16/9] w-full object-cover" />
              <h2 className="mt-6 m-0 text-[28px] font-semibold leading-snug text-ink md:text-[32px]">
                {featured.title}
              </h2>
              <p className="mt-3 text-[16px] leading-6 text-muted">{featured.body}</p>
              <Link
                to="/business/contact"
                className="mt-3 inline-block text-[15px] font-medium text-[#FF00BF] underline underline-offset-2"
              >
                Watch webinar
              </Link>
            </article>

            <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((item) => (
                <article key={item.title}>
                  <img src={item.img} alt="" className="aspect-[16/10] w-full object-cover" />
                  <h2 className="mt-4 m-0 text-[20px] font-semibold leading-snug text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-6 text-muted">{item.body}</p>
                  <Link
                    to="/business/contact"
                    className="mt-3 inline-block text-[15px] font-medium text-[#FF00BF] underline underline-offset-2"
                  >
                    Watch webinar
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
