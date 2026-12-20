import { Link } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

type HeaderVariant = 'home' | 'rider' | 'driver' | 'business' | 'ride'

export function PageShell({
  variant = 'rider',
  children,
}: {
  variant?: HeaderVariant
  children: React.ReactNode
}) {
  return (
    <div className="min-w-0 overflow-x-clip">
      <Header variant={variant} />
      <main className="min-w-0">{children}</main>
      <Footer />
    </div>
  )
}

export function PageHero({
  kicker,
  title,
  lead,
  cta,
}: {
  kicker?: string
  title: string
  lead: string
  cta?: { to: string; label: string }
}) {
  return (
    <section className="bg-white">
      <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        {kicker ? <p className="eyebrow">{kicker}</p> : null}
        <h1 className="h-hero max-w-[720px]">{title}</h1>
        <p className="p-lead max-w-[560px] text-muted">{lead}</p>
        {cta ? (
          <Link to={cta.to} className="btn mt-8">
            {cta.label}
          </Link>
        ) : null}
      </div>
    </section>
  )
}

export function CardGrid({
  items,
  tint = 'soft',
}: {
  items: { title: string; body: string }[]
  tint?: 'soft' | 'white'
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title}
          className={`rounded-2xl border border-line p-6 ${tint === 'soft' ? 'bg-white' : 'bg-soft'}`}
        >
          <h3 className="m-0 text-[18px] font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 m-0 text-[15px] leading-6 text-muted">{item.body}</p>
        </article>
      ))}
    </div>
  )
}
