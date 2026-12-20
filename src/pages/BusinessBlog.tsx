import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'
const q = '?w=800&q=70&fm=webp'

const posts = [
  {
    img: `${CDN}/560xxAcKLeiE9G51iRtMBp/e4eb8428f388a345d26a718b354b6ce9/HCBS_Blog_Thumbnail_1200x757.jpg${q}`,
    title: 'Tech-Driven Transportation Solution for HCBS Participants',
    body: 'Joy Ride’s revamped LPPF program meets the needs of HCBS organizations and the individuals they serve.',
  },
  {
    img: `${CDN}/5kB3mJ5HPWrRn8x4tXbijj/cfdf26b76f4ef72262e96c7fdc718850/Flex-image_V2.png${q}`,
    title: 'Easier rides home with Flexible rides in Joy Concierge',
    body: 'We’ve upgraded the Flexible ride experience to give riders more flexibility and independence.',
  },
  {
    img: `${CDN}/2hTb81uBLNmUDTCsMbr1IL/47b930d47348f1fa4a468b4cd8857186/GME_blog_header_week_4_920x580.png${q}`,
    title: 'Resident well-being: integrating rideshare in fatigue mitigation programs',
    body: 'Three strategies for building holistic fatigue mitigation programs.',
  },
  {
    img: `${CDN}/4ohde6zx6rXtEO4AWllrNC/966cb4e1292bf870afc4cb5e3a5a0736/core_healthcare_worker_nurse_920x580.png${q}`,
    title: '6 steps to address resident needs with smarter transportation',
    body: 'Improve well-being and support your residents with a rideshare program built around their needs.',
  },
  {
    img: `${CDN}/41488QozPV4TeFAhb84Cp2/ee3617112c8d360052edd00484f50d6c/lyft-healtchare-rides-for-residents_1840x972.png${q}`,
    title: 'Joy Ride Healthcare helps hospitals address resident fatigue and well-being',
    body: 'Help improve resident wellness with reliable, on-demand commute solutions.',
  },
  {
    img: `${CDN}/2oB8oPVmCRpirDQVdJO0Rw/ea550eb8903ccdaf1b8216a30af6b466/Joy Ride-Rippling-Rev-Thumb-920x580.png${q}`,
    title: 'Announcing a new travel management integration',
    body: 'Organizations that use Rippling now have a new way to easily manage corporate travel on their Joy Ride Business Profiles.',
  },
  {
    img: `${CDN}/1pgPhrj6sgeT1XzCjZWOY4/616c330af70c24e54f93c6e176fb66d5/Joy Ride-OTG-Lockup-833x469.png${q}`,
    title: 'Expanding Transportation Solutions for Seniors Nationwide',
    body: 'Joy Ride Healthcare and On the Go partner to provide access to transportation to underserved communities across Ethiopia.',
  },
  {
    img: `${CDN}/4Qw4b0ppHD6cjdsFCnnXGv/f9b1e95d0939756e8b21287eaa35eabf/FQHC-Blog-thumb-920x580-1.png${q}`,
    title: 'A joint effort to promote health equity',
    body: 'Joy Ride is partnering with FQHCs to improve access to care and patient outcomes in underserved areas.',
  },
  {
    img: `${CDN}/4D5mssgzgiaBo6VDIL0wyr/26fc9f9c05a88ec13c501495ae805cbd/Bus-Canada-Blog-thumb-920x580.png${q}`,
    title: 'Joy Ride Business expands across East Africa',
    body: 'Joy Ride Business accelerates growth with expansion into Kenya, Djibouti, and South Sudan corridors.',
  },
  {
    img: `${CDN}/7DeK4dTiQpjbZGGNt3j3ZI/d2eaee9678d7913a466eb1b117123bbf/20220607_LYFT_Biz_Travel_W_Driver_00638_V2__1_.jpg${q}`,
    title: 'How we’re continuing to improve the business travel experience',
    body: 'We’re making travel management simpler and taking the work out of work travel.',
  },
  {
    img: `${CDN}/3PO1PcqNC5PsFrBx5wrleD/6b80a00aa1c06961346131d0a6f20ab7/Driver_Photoshoot23_Residential-Henri-Sallis_03398_v3-921x614-9dd50d5__1_.png${q}`,
    title: 'Community health rides made easier with Joy Ride Healthcare',
    body: 'Joy Ride Healthcare is now an approved transportation provider for community health patients across Addis Ababa.',
  },
  {
    img: `${CDN}/2K9VpdOHJ0Yyn1c2XlyyLN/ffdb4a17e0336a6c146188e426b849a2/20210503_Lyft_Baby_4580__1_.jpg${q}`,
    title: 'Rolling Back Barriers to Prenatal Care',
    body: 'We’re taking steps to improve maternal health equity, one ride at a time.',
  },
  {
    img: `${CDN}/5cho5dmhsLIBnWMDZlRnKT/651c4b61a7fce24b84c98d8337023f8f/Lyft_Healthcare_and_its_community_partners_tackle_senior_mobility.png${q}`,
    title: 'Joy Ride Healthcare and its community partners tackle senior mobility',
    body: 'Learn how three organizations are using Joy Ride Healthcare to redesign how seniors access transportation.',
  },
  {
    img: `${CDN}/7pyEmAFjExN8ejHuh9QenF/4493644f001f13ac9f3928d0a44d05c9/16914453632a28775e1761ce07dc3484b2d12ebe96.jpeg${q}`,
    title: 'Joy Ride Healthcare expands across Ethiopian regions for CBHI members',
    body: 'Joy Ride Healthcare now supports community health transport in major regions of Ethiopia, helping more CBHI beneficiaries reach care on time.',
  },
  {
    img: `${CDN}/EkuIV7zLMWaS9rewBURrc/bb723641309b3e5db0bed62fd41a4d33/1681871375fdb4c1424fab950ec9550a1e7b45ce08.png${q}`,
    title: 'How a Hawassa clinic used Joy Ride during seasonal flooding',
    body: 'After seasonal flooding, a Hawassa clinic created a Joy Pass program so staff could still reach work and keep essential services running.',
  },
  {
    img: `${CDN}/6xYDxUM63BSDcRXaTWo1D4/ea3807da7afe2527b2118accb10cc702/1671469614b6e69186b2f24dada4319f3467997437.jpg${q}`,
    title: 'Joy Ride’s Impact on Social Drivers of Health',
    body: 'Joy Ride Healthcare works closely with community health insurance (CBHI) Agencies, health plans, and transportation brokers to help address inequalities in the accessibility of healthcare services.',
  },
  {
    img: `${CDN}/2fgzpDOkMfdr4xh5tO5ODP/8618b9849811a2577dcac8736230a06a/Member_Spotlight-Jenny_Clemmens.png${q}`,
    title: 'Member Spotlight: Jenny Clemmens',
    body: 'Get to know Jenny, our Head of Platform Partnerships!',
  },
  {
    img: `${CDN}/6UKCJClmPsnD9cwny4hsvn/c4b26d18dbb81268982301708a336285/The_Future_of_Business_Travel.png${q}`,
    title: 'The Future of Business Travel',
    body: 'Dive into what the future of business travel and commuting look like in the face of changing employee needs. We uncover insights from the recent study commissioned from Forrester Consulting.',
  },
  {
    img: `${CDN}/llSIhem1tx4PJU4zzWw89/e7485291cafa580a3e851f6090f9387b/Lyft_20250409_Podcast_0809_Final-1200x800-5b2df79.jpg${q}`,
    title: 'Breaking Down Barriers to Early Breast Cancer Detection & Screening',
    body: "Wheels for Women, the country's first and only free transportation program dedicated exclusively to breast cancer screenings and diagnostics, has reached the remarkable milestone of 1,000 rides with Joy Ride.",
  },
  {
    img: `${CDN}/2GaOkmxWu5UTRb8b8EYQ1p/e62f3c636ccd5b91d6fce2e8efdfd2eb/Brand_ID_7_25_Rideshare_Bungalow_Pickup_XC_0425_Final-1200x800-5b2df79.jpg${q}`,
    title: 'Unwinding of the COVID-19 Public Health Emergency is Unlikely to Impact community health transport Utilization',
    body: 'Although COVID-19 may stay with us for the foreseeable future, the forthcoming end of the government’s official recognition of COVID-19 as a Public Health Emergency (PHE) will have a significant impact on the healthcare system.',
  },
  {
    img: `${CDN}/3hRnh8ZVadHSjjyBlxvynR/18a009c757371fd5906ba051213f9c8f/Tips_for_bringing_back_the_in-person_party_in_2022.png${q}`,
    title: 'Tips for Bringing Back the In-Person Party in 2022',
    body: 'It’s been a while since any of us attended a company holiday party, so here are a handful of tips for making sure the whole shebang goes off with, well, a bang!',
  },
  {
    img: `${CDN}/7eSyLYazEPqG0O0MFJbSre/1e5703e6a4a39899c7bf64096c1e8c5d/Member_Spotlight-_Linda_Jiang.png${q}`,
    title: 'Member Spotlight: Linda Jiang',
    body: 'Get to know Linda, our Head of Strategy and Government Partnerships!',
  },
  {
    img: `${CDN}/7qprhAV8wZTHC7nsl2wUCD/3fe0b10932ff9c97de753db2c2168190/3_ways_to_win_at_retail_with_rideshare.jpg${q}`,
    title: '3 Ways to Win at Retail with Rideshare',
    body: 'The demand for employees is still at an all-time high, as labor shortages continue to impact industries across the board—especially frontline workers.',
  },
  {
    img: `${CDN}/7LnStglNkTSqimTaflGlAD/160ccd7c66a3074219d428a535a935dc/Member_Spotlight-_Betty_Yen.png${q}`,
    title: 'Member Spotlight: Betty Yen',
    body: 'Get to know Betty Yen, our Head of Healthcare Partnerships!',
  },
  {
    img: `${CDN}/44oC04oGPpFuLiBNDg9qd0/6de049b1ca8d16786affda915b3dd40a/4_Ways_to_Optimize_Safety_with_Business_Travel.png${q}`,
    title: '4 Ways to Optimize Safety with Business Travel',
    body: 'A business traveler’s itinerary can get jam-packed fast. There are client meetings. Working lunches. Training sessions. Woof.',
  },
  {
    img: `${CDN}/5WYlLBOTkiiWCSHOMaMr0S/d403a6ac51e0be29a1c2bb1ec8a780c9/How_to_help_your_company_encourage_sustainability.png${q}`,
    title: 'How to Help Your Company Encourage Sustainability',
    body: 'Now more than ever, employees are concerned about the environmental impact of the companies they work for.',
  },
  {
    img: `${CDN}/4602W9wpBI6iwI5mHtwqy7/98c32983b215bccc35f5bb41184dd9d5/How_to_take_the_stress_out_of_employee_commutes_.png${q}`,
    title: 'How to Take the Stress Out of Employee Commutes',
    body: 'It goes without saying: the pandemic has brought unprecedented uncertainty to anyone that used to commute to their workplace.',
  },
  {
    img: `${CDN}/1BWiO5iz5xjAWdERcXdFFk/7ed4af298e73450b217f54b8e1b24ae0/One_program_every_company_should_have_before_returning_to_work.png${q}`,
    title: 'One Program Every Company Should Have Before Returning to Work',
    body: 'More than a year into the pandemic and after vaccinations, the trade-offs of a completely remote culture are clearly surfacing.',
  },
  {
    img: `${CDN}/6ne2wHT9DrXrBEnsKjiyOl/c020881e2212e967f0207b585435ee4d/Taking_on_the_loaner_shortage_with_rideshares.png${q}`,
    title: 'Taking on the Loaner Shortage with Rideshares',
    body: 'Nationwide, auto dealerships face a decision when it comes to their loaner cars. The new and used vehicle shortage has dealerships deciding whether to keep their loaner fleet, or take advantage of rising used car prices and sell them.',
  },
  {
    img: `${CDN}/3o0FA3Jk4Qzi6PQdhDiOeL/d1bd499031e706fb6adeefcf13bbc0cd/How_commute_benefits_help_recruiters_attract_new_talent.png${q}`,
    title: 'How Commute Benefits Help Recruiters Attract New talent',
    body: 'Hiring has been difficult for many businesses since the pandemic began. And for the last year-plus, companies have had to find unique ways to attract and retain employees.',
  },
] as const

export default function BusinessBlog() {
  return (
    <div>
      <Header variant="business" />
      <main>
        <section style={{ background: '#fce8f3' }}>
          <div className="module-inner px-6 py-14 text-center lg:px-10 lg:py-16">
            <h1
              className="m-0 text-ink"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(32px, 4.5vw, 48px)',
                fontWeight: 600,
                lineHeight: 1.12,
              }}
            >
              Welcome to the Joy Ride Business Blog
            </h1>
          </div>
        </section>

        <section className="module bg-white">
          <div className="module-inner">
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article key={post.title}>
                  <img
                    src={post.img}
                    alt=""
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <h2 className="mt-4 m-0 text-[20px] font-semibold leading-snug text-ink">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-6 text-muted">{post.body}</p>
                  <Link
                    to="/business/contact"
                    className="mt-3 inline-block text-[15px] font-medium text-[#FF00BF] underline underline-offset-2"
                  >
                    Read more →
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
