import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'
const q = '?w=800&q=70&fm=webp'

const updates = [
  {
    img: `${CDN}/5kB3mJ5HPWrRn8x4tXbijj/cfdf26b76f4ef72262e96c7fdc718850/Flex-image_V2.png${q}`,
    title: 'Easier rides home with Flexible rides',
    body: 'We’ve upgraded the Flexible ride experience to give riders an easier ride home.',
    cta: 'See update',
  },
  {
    img: `${CDN}/4aOIOemqPCaqpdUnAJMrrR/c9a94ae6ae020567b6437a5e33fae076/r-XE1WRD.jpeg${q}`,
    title: 'New Concierge features for easy ride management',
    body: 'New Concierge enhancements help boost your organization’s efficiency and ensure a smoother experience for your riders.',
    cta: 'See update',
  },
  {
    img: `${CDN}/5wwfXrreFQ5S673Ie5DolT/53da1647514fd10ce0f16b9a5f8ca9f8/Concierge_Rider_XP_Thumbnail.png${q}`,
    title: 'Concierge improvements for even smoother rides',
    body: 'Your riders can now look forward to clearer messages, easier ride management, and helpful reminders.',
    cta: 'See update',
  },
  {
    img: `${CDN}/6bZIJ4XSLHftXBLN1BkahG/13fe6d9c9614547a810950b7c89b538b/Product_Illustration_920x580.png${q}`,
    title: 'Two New Ways to Get Employees Riding',
    body: 'Your riders can now create business profiles in the Joy Ride app and on our website.',
    cta: 'See update',
  },
  {
    img: `${CDN}/6LBiuwVCGrJ90D3JQMdWkQ/723d20f30ffdd11814500db112a043bf/Improving_access_to_care_for_seniors.jpg${q}`,
    title: 'Joy Ride Healthcare Improvements Help Patients Keep Their Appointments',
    body: 'We’ve made changes that this year reduced Concierge rider no-shows by 28% across Joy Ride Healthcare.',
    cta: 'Read more',
  },
  {
    img: `${CDN}/5IB6E2GY911rSxm8BwRMGp/9ff1f57afb89c18e501ecfa0ee133428/Introducing_tipping_for_Lyft_Pass.png${q}`,
    title: 'Introducing Tipping for Joy Pass',
    body: 'Good news: You can now turn on tipping for your Joy Pass programs. Built-in tipping improves the experience for riders and drivers, and makes things easier for you, too.',
    cta: 'See update',
  },
  {
    img: `${CDN}/6NIue3VNrYNaag1fnpnZmU/4c849d31e0043043c18770d5e860dc11/Introducing_tipping_for_Concierge_rides.png${q}`,
    title: 'Introducing Tipping for Concierge Rides',
    body: 'Reward drivers who provide a great rider experience by turning on tipping for your Concierge programs.',
    cta: 'See update',
  },
  {
    img: `${CDN}/1PVV07PzI91fqRe6ZGCKmW/2f0a9850e2bf2bca9e45de51789acf56/16814322090f74b6fc8b2c4b84b44294cb30523bb1.png${q}`,
    title: 'How Joy Ride is Helping Companies Reduce Their Carbon Footprint',
    body: 'Achieve your sustainability goals with help from our new hybrid or electric vehicle ride options, carbon offset program, and Sustainability Insights.',
    cta: 'See update',
  },
  {
    img: `${CDN}/73qFxBzV0xNd7snvj87qOS/508a50356d4e9612cbd1bead185b76b9/16763242502ea15db87dee55ff6349a23389658382.png${q}`,
    title: 'New Ways to Manage Your Riders with Joy Pass',
    body: 'We’re simplifying user management. Now you can search for riders, invite riders, find rider status, and remove groups of riders in seconds.',
    cta: 'See update',
  },
  {
    img: `${CDN}/KdbPhUeqWXCAWvuxcaexs/53dd96a8cab2f62dc652729e71a64cf1/167146938479d4e5d034120c0a2563a14315c5b059.png${q}`,
    title: 'Driving Towards a More Sustainable Future',
    body: 'As part of our mission to help fight climate change, we’re launching a sustainability dashboard in the Joy Ride Business Portal. Now you can easily monitor your rideshare programs’ greenhouse gas emissions and help plan for a better future.',
    cta: 'See update',
  },
  {
    img: `${CDN}/59lLnPtKbJqYE2qnlKpgCe/59cbe6b50e78c0fbf299564db02e73e5/Introducing_3_New_Ride_Options.png${q}`,
    title: 'Introducing 3 New Ride Options',
    body: 'As a Concierge user, you can now offer your riders the options they want.',
    cta: 'See update',
  },
  {
    img: `${CDN}/42Y6h8DWRtPAWMV2XcB1ng/f32041305d29578be17c7a85177d2dd1/Concierge_now_supports_multiple_languages.png${q}`,
    title: 'Concierge Now Supports Multiple Languages',
    body: 'We want to make transportation more accessible, and we’re excited that Concierge now offers trip info in three additional languages: Spanish, French, and Portuguese. That means more Concierge riders can get their trip info in the language they prefer.',
    cta: 'See update',
  },
  {
    img: `${CDN}/5ngiW4bKNgpyTkOodoXRq0/01e193ff8466d6dd938b901f2f9a9d60/The_new_Business_Profiles_experience.png${q}`,
    title: 'The New Business Profiles Experience',
    body: 'Ready for a return to business travel? We’re excited to introduce a smoother experience for our customers. As you prepare for getting travelers back on the road (sooner or later), we’ve revamped Business Profiles for your company’s travel needs.',
    cta: 'See update',
  },
] as const

export default function BusinessProductUpdates() {
  return (
    <div>
      <Header variant="business" />
      <main>
        <section style={{ background: '#5c3dff' }}>
          <div className="module-inner px-6 py-14 text-center lg:px-10 lg:py-16">
            <h1
              className="m-0 text-white"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(28px, 4vw, 44px)',
                fontWeight: 600,
                lineHeight: 1.15,
              }}
            >
              Welcome to Joy Ride Business Product Updates
            </h1>
          </div>
        </section>

        <section className="module bg-white">
          <div className="module-inner">
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {updates.map((item) => (
                <article key={item.title}>
                  <img
                    src={item.img}
                    alt=""
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <h2 className="mt-4 m-0 text-[20px] font-semibold leading-snug text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-6 text-muted">{item.body}</p>
                  <Link
                    to="/business/products"
                    className="mt-3 inline-block text-[15px] font-medium text-[#FF00BF] underline underline-offset-2"
                  >
                    {item.cta}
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
