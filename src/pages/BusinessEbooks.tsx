import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'
const q = '?w=800&q=70&fm=webp'

const ebooks = [
  {
    img: `${CDN}/7BPUy3OSTCkdI14TKBDQx3/9b625222d0931f0e82d7469cb8b35b3b/Navigating_the_Evolving_Workplace_Strategy_Landscape.jpeg${q}`,
    title: 'Navigating the Evolving Workplace Strategy Landscape',
    body: 'Find out what we learned about the future of business travel and commute in this study we commissioned with Forrester Consulting.',
  },
  {
    img: `${CDN}/44E1fcOmN0S7YILOqe6Qdn/7b14daf06dbba1a117b4bc9e3713fbb1/Reliable_rides_for_patients_during_COVID-19.jpg${q}`,
    title: 'Reliable Rides for Patients During COVID-19',
    body: 'Learn how ChenMed and Kroger Health partnered with Joy Ride to close transportation gaps and help patients get to their medical appointments and vaccine sites.',
  },
  {
    img: `${CDN}/3As9IdXz5lx6gONmFSfauR/1cf6de32d4cd398007c96a5dfda1f175/Safety-s_first._Always..png${q}`,
    title: "Safety's First. Always.",
    body: "We know how important safety is to your organization. In our eBook, you’ll learn about our Health Safety Program and what we do to prioritize every rider and driver’s well-being.",
  },
  {
    img: `${CDN}/aVWNf8xvChobzhgnQSX96/274e124a387d676065ed67ba7083f755/6_Reasons_to_Create_a_Commute_Program_Before_Returning_to_Work.png${q}`,
    title: '6 Reasons to Create a Commute Program Before Returning to Work',
    body: 'Commute benefits can help you improve the employee experience, increase retention, and elevate recruiting.',
  },
  {
    img: `${CDN}/27i7jbuoD2eFvGRaiDFrwu/0f82851854e17a4e152e544ebf384260/Riding_toward_healthy.png${q}`,
    title: 'Riding Toward Healthy',
    body: 'We’re an industry leader in NEMT transportation and additional types of patient rides. This eBook will show you how we build safety and compliance into our healthcare programs.',
  },
  {
    img: `${CDN}/70UZQhSk1hbfHhNEGRfIkU/1c9fda302b8e0d047ee7a3b4cd4ea873/The_ABCs_of_Lyft_s_API.png${q}`,
    title: "The ABCs of Joy Ride’s API",
    body: 'In our guidebook, you can learn how to implement Joy Ride’s API to improve pickups, reduce costs, get support — and more.',
  },
] as const

export default function BusinessEbooks() {
  return (
    <div>
      <Header variant="business" />
      <main>
        <section style={{ background: '#ececec' }}>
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
              Welcome to Joy Ride Business Ebooks
            </h1>
          </div>
        </section>

        <section className="module bg-white">
          <div className="module-inner">
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {ebooks.map((item) => (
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
                    Download guide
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
