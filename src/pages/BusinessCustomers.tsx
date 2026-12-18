import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useLang } from '../i18n/LanguageContext'

const CDN = 'https://images.ctfassets.net/7qj0pq66qmy0'

const stories = [
  {
    img: `${CDN}/2oKUQppzJiKapvuPSFumi1/17ee8c66fec44ae1478b714c0f21f295/PSTA_Thumb_476x286.png?w=800&q=70&fm=webp`,
    title: 'How Addis Ababa Light Rail partners with Joy Ride for last-mile trips',
    cta: 'Read more',
  },
  {
    img: `${CDN}/7FKGgNkFT50juw9Ac037iM/c64bfae8821fd2f1ed206060f77f023d/Image.png?w=800&q=70&fm=webp`,
    title: 'How Ethio Telecom is simplifying staff travel while reducing costs',
    cta: 'Watch the video',
  },
  {
    img: `${CDN}/4xH4oApbnNQ86gEIUqYoCr/1ea8a41846b444a4dd44ca2dd30dfca2/Image-1.png?w=800&q=70&fm=webp`,
    title: 'How Black Lion Hospital reduced no-shows by 63% with flexible patient rides',
    cta: 'Read more',
  },
  {
    img: `${CDN}/6tlI6sE7e6H8wk5HTDlkS3/a2bf8521b4f3ed6b0f3f97a3f70a4d51/Image-2.png?w=800&q=70&fm=webp`,
    title: 'How one Awash Bank branch increased daily customer visits with courtesy rides',
    cta: 'Read more',
  },
  {
    img: `${CDN}/1MqdTOCxtE1C7717filtDP/dd907cb085545a07e996d758ae1a3c4a/Image-3.png?w=800&q=70&fm=webp`,
    title: 'How Addis Ababa University partners with Joy Ride for safer student transport',
    cta: 'Read more',
  },
  {
    img: `${CDN}/YTPOh01KNx9FgeCYu2h4I/ca5bf059a169f6b776fad2016ea6b080/Image-4.png?w=800&q=70&fm=webp`,
    title: 'How Safaricom Ethiopia gives safe rides to field teams',
    cta: 'Read more',
  },
  {
    img: `${CDN}/6JabuHTI3ixjUsx1ynVsi8/404410ed5bfdf2d4f61dc75632d5a3f9/Image-5.png?w=800&q=70&fm=webp`,
    title: 'How Bahir Dar University moves students, faculty, and staff',
    cta: 'Read more',
  },
  {
    img: `${CDN}/7FKGgNkFT50juw9Ac037iM/c64bfae8821fd2f1ed206060f77f023d/Image.png?w=800&q=70&fm=webp`,
    title: 'How community clinics improve seniors’ access to care across Ethiopia',
    cta: 'Watch the video',
  },
  {
    img: `${CDN}/4xH4oApbnNQ86gEIUqYoCr/1ea8a41846b444a4dd44ca2dd30dfca2/Image-1.png?w=800&q=70&fm=webp`,
    title: 'How St. Paul’s Hospital improves the patient experience in Addis Ababa',
    cta: 'Read more',
  },
] as const

export default function BusinessCustomers() {
  const { t } = useLang()

  return (
    <div>
      <Header variant="business" />
      <main>
        <section className="bg-white">
          <div className="module-inner px-6 py-14 lg:px-10 lg:py-16">
            <h1
              className="m-0 max-w-[720px] text-ink"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(32px, 4.5vw, 48px)',
                fontWeight: 600,
                lineHeight: 1.12,
              }}
            >
              Our customers put their people first
            </h1>
            <p className="mt-5 max-w-[640px] text-[17px] leading-[26px] text-ink">
              See how Ethiopian organizations — from hospitals to banks and universities — improve
              people&apos;s lives and move business forward with Joy Ride Business.
            </p>
          </div>
        </section>

        <section className="module bg-soft">
          <div className="module-inner">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {stories.map((s) => (
                <article key={s.title}>
                  <img src={s.img} alt="" className="aspect-[16/10] w-full object-cover" />
                  <h2 className="mt-4 m-0 text-[18px] font-semibold leading-snug">{s.title}</h2>
                  <Link to="/business/resources" className="mt-3 inline-block text-[15px] font-medium text-[#FF00BF] underline">
                    {s.cta}
                  </Link>
                </article>
              ))}
            </div>
            <p className="mt-10 text-[14px] text-muted">{t('caseStudies')}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
