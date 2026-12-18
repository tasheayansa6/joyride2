import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'

type Category = 'blog' | 'updates' | 'ebooks' | 'webinars'

const resources: {
  img: string
  title: string
  body: string
  cta: string
  category: Category
}[] = [
  {
    img: `${CDN}/4D5mssgzgiaBo6VDIL0wyr/26fc9f9c05a88ec13c501495ae805cbd/Bus-Canada-Blog-thumb-920x580.png?w=800&q=70&fm=webp`,
    title: 'Joy Ride Business expands across East Africa',
    body: 'Joy Ride Business accelerates growth with expansion into Kenya, Djibouti, and South Sudan corridors.',
    cta: 'Read more',
    category: 'blog',
  },
  {
    img: `${CDN}/7FKGgNkFT50juw9Ac037iM/c64bfae8821fd2f1ed206060f77f023d/Image.png?w=800&q=70&fm=webp`,
    title: 'How we’re continuing to improve the business travel experience',
    body: 'We’re making travel management simpler and taking the work out of work travel.',
    cta: 'Read more',
    category: 'blog',
  },
  {
    img: `${CDN}/4xH4oApbnNQ86gEIUqYoCr/1ea8a41846b444a4dd44ca2dd30dfca2/Image-1.png?w=800&q=70&fm=webp`,
    title: 'New Concierge features for easy ride management',
    body: 'New Concierge enhancements help boost your organization’s efficiency and ensure a smoother experience for your riders.',
    cta: 'See update',
    category: 'updates',
  },
  {
    img: `${CDN}/6tlI6sE7e6H8wk5HTDlkS3/a2bf8521b4f3ed6b0f3f97a3f70a4d51/Image-2.png?w=800&q=70&fm=webp`,
    title: 'Community health rides made easier with Joy Ride Healthcare',
    body: 'Joy Ride Healthcare is now an approved transportation provider for community health patients across Addis Ababa.',
    cta: 'Read more',
    category: 'blog',
  },
  {
    img: `${CDN}/1MqdTOCxtE1C7717filtDP/dd907cb085545a07e996d758ae1a3c4a/Image-3.png?w=800&q=70&fm=webp`,
    title: 'Rolling Back Barriers to Prenatal Care',
    body: 'We’re taking steps to improve maternal health equity, one ride at a time.',
    cta: 'Read more',
    category: 'blog',
  },
  {
    img: `${CDN}/YTPOh01KNx9FgeCYu2h4I/ca5bf059a169f6b776fad2016ea6b080/Image-4.png?w=800&q=70&fm=webp`,
    title: 'Two New Ways to Get Employees Riding',
    body: 'Your riders can now create business profiles in the Joy Ride app and on our website.',
    cta: 'See update',
    category: 'updates',
  },
  {
    img: `${CDN}/6JabuHTI3ixjUsx1ynVsi8/404410ed5bfdf2d4f61dc75632d5a3f9/Image-5.png?w=800&q=70&fm=webp`,
    title: 'Joy Ride Healthcare Improvements Help Patients Keep Their Appointments',
    body: 'We’ve made changes that this year reduced Concierge rider no-shows by 28% across Joy Ride Healthcare.',
    cta: 'Read more',
    category: 'blog',
  },
  {
    img: `${CDN}/7FKGgNkFT50juw9Ac037iM/c64bfae8821fd2f1ed206060f77f023d/Image.png?w=800&q=70&fm=webp`,
    title: 'Introducing Tipping for Joy Pass',
    body: 'You can now turn on tipping for your Joy Pass programs — improving the experience for riders and drivers.',
    cta: 'See update',
    category: 'updates',
  },
  {
    img: `${CDN}/4xH4oApbnNQ86gEIUqYoCr/1ea8a41846b444a4dd44ca2dd30dfca2/Image-1.png?w=800&q=70&fm=webp`,
    title: 'How Joy Ride is Helping Companies Reduce Their Carbon Footprint',
    body: 'Achieve your sustainability goals with hybrid or electric vehicle ride options, carbon offsets, and Sustainability Insights.',
    cta: 'See update',
    category: 'updates',
  },
  {
    img: `${CDN}/6tlI6sE7e6H8wk5HTDlkS3/a2bf8521b4f3ed6b0f3f97a3f70a4d51/Image-2.png?w=800&q=70&fm=webp`,
    title: 'Safety’s First. Always.',
    body: 'In our eBook, you’ll learn about our Health Safety Program and what we do to prioritize every rider and driver’s well-being.',
    cta: 'Read more',
    category: 'ebooks',
  },
  {
    img: `${CDN}/1MqdTOCxtE1C7717filtDP/dd907cb085545a07e996d758ae1a3c4a/Image-3.png?w=800&q=70&fm=webp`,
    title: 'Riding Toward Healthy',
    body: 'This eBook will show you how we build safety and compliance into our healthcare programs.',
    cta: 'Read more',
    category: 'ebooks',
  },
  {
    img: `${CDN}/YTPOh01KNx9FgeCYu2h4I/ca5bf059a169f6b776fad2016ea6b080/Image-4.png?w=800&q=70&fm=webp`,
    title: 'The ABCs of Joy Ride’s API',
    body: 'Learn how to implement Joy Ride’s API to improve pickups, reduce costs, get support — and more.',
    cta: 'Read more',
    category: 'ebooks',
  },
  {
    img: `${CDN}/6JabuHTI3ixjUsx1ynVsi8/404410ed5bfdf2d4f61dc75632d5a3f9/Image-5.png?w=800&q=70&fm=webp`,
    title: 'A Game-Changer for Dealerships',
    body: 'Joy Ride can help auto dealerships elevate their customer service — and scale up their courtesy rides and deliveries.',
    cta: 'Read more',
    category: 'webinars',
  },
  {
    img: `${CDN}/7FKGgNkFT50juw9Ac037iM/c64bfae8821fd2f1ed206060f77f023d/Image.png?w=800&q=70&fm=webp`,
    title: 'Onboarding your Business Travelers',
    body: 'Our webinar walks you through the best ways to get team members on board with your travel program.',
    cta: 'Read more',
    category: 'webinars',
  },
  {
    img: `${CDN}/4xH4oApbnNQ86gEIUqYoCr/1ea8a41846b444a4dd44ca2dd30dfca2/Image-1.png?w=800&q=70&fm=webp`,
    title: 'Your Joy Concierge Toolkit',
    body: 'Our webinar provides step-by-step guidance on getting started with Concierge and making the most of it.',
    cta: 'Read more',
    category: 'webinars',
  },
  {
    img: `${CDN}/6tlI6sE7e6H8wk5HTDlkS3/a2bf8521b4f3ed6b0f3f97a3f70a4d51/Image-2.png?w=800&q=70&fm=webp`,
    title: 'Say Hello to Joy Pass',
    body: 'Learn how to create custom transportation programs and cover rides for your people, while staying in control of budget and usage.',
    cta: 'Read more',
    category: 'webinars',
  },
]

export default function BusinessResources() {
  return (
    <div>
      <Header variant="business" />
      <main>
        <section style={{ background: '#ebe4f5' }}>
          <div className="module-inner px-6 py-14 lg:px-10 lg:py-16">
            <h1
              className="m-0 max-w-[780px] text-ink"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(32px, 4.5vw, 48px)',
                fontWeight: 600,
                lineHeight: 1.12,
              }}
            >
              Welcome to the Joy Ride Business Resource Center
            </h1>
            <p className="mt-5 max-w-[640px] text-[17px] leading-[26px] text-ink">
              This is where we keep our webinars, ebooks, and other tools that can help you make the
              most of Joy Ride Business. Take a browse around.
            </p>
          </div>
        </section>

        <section id="resource-grid" className="module bg-white">
          <div className="module-inner">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {resources.map((r) => (
                <article key={`${r.category}-${r.title}`} className="overflow-hidden">
                  <img src={r.img} alt="" className="aspect-[16/10] w-full object-cover" />
                  <div className="pt-4">
                    <p className="m-0 text-[12px] font-semibold tracking-[0.06em] text-muted uppercase">
                      {r.category === 'updates'
                        ? 'Product Updates'
                        : r.category === 'ebooks'
                          ? 'E-Books'
                          : r.category === 'webinars'
                            ? 'Webinars'
                            : 'Blog'}
                    </p>
                    <h2 className="mt-2 m-0 text-[18px] font-semibold leading-snug">{r.title}</h2>
                    <p className="mt-2 text-[14px] leading-5 text-muted">{r.body}</p>
                    <Link
                      to={
                        r.category === 'blog'
                          ? '/business/resources/blog'
                          : r.category === 'updates'
                            ? '/business/resources/product-updates'
                            : r.category === 'ebooks'
                              ? '/business/resources/ebooks'
                              : '/business/resources/webinars'
                      }
                      className="mt-4 inline-block text-[15px] font-medium text-[#FF00BF] underline underline-offset-2"
                    >
                      {r.cta}
                    </Link>
                  </div>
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
