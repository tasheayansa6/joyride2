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
      <div className="module-inner px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        {kicker ? <p className="eyebrow">{kicker}</p> : null}
        <h1 className="h-hero max-w-[760px]">{title}</h1>
        <p className="p-lead max-w-[560px]">{lead}</p>
        {cta ? (
          <Link to={cta.to} className="btn mt-9">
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
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title}
          className={`panel ${tint === 'soft' ? 'bg-white' : 'bg-soft'}`}
        >
          <h3 className="h-card">{item.title}</h3>
          <p className="p-body">{item.body}</p>
        </article>
      ))}
    </div>
  )
}

/** Numbered step row — Feres/RIDE-style process template */
export function StepGrid({
  steps,
}: {
  steps: { title: string; body: string }[]
}) {
  return (
    <div className="step-grid">
      {steps.map((step, i) => (
        <article key={step.title} className="step-item">
          <span className="step-num" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="h-step">{step.title}</h3>
          <p className="p-body">{step.body}</p>
        </article>
      ))}
    </div>
  )
}
