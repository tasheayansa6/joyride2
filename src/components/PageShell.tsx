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

/** Shared content band for secondary pages — keeps spacing/type consistent */
export function ContentBand({
  kicker,
  title,
  lead,
  children,
  tint = 'soft',
  center = false,
}: {
  kicker?: string
  title?: string
  lead?: string
  children: React.ReactNode
  tint?: 'soft' | 'white'
  center?: boolean
}) {
  return (
    <section className={tint === 'soft' ? 'bg-soft' : 'bg-white'}>
      <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        {title || lead || kicker ? (
          <div className={`mb-10 ${center ? 'section-head is-center' : 'section-head'}`}>
            {kicker ? <p className="eyebrow">{kicker}</p> : null}
            {title ? <h2 className="h-section">{title}</h2> : null}
            {lead ? <p className="p-lead max-w-[560px]">{lead}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}

export function MidCta({
  title,
  lead,
  cta,
}: {
  title: string
  lead: string
  cta: { to: string; label: string }
}) {
  return (
    <section className="bg-white">
      <div className="module-inner px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="rounded-2xl bg-purple px-6 py-10 text-white sm:px-10 sm:py-12">
          <h2 className="m-0 max-w-[640px] text-[28px] font-bold leading-tight tracking-[-0.025em] sm:text-[36px]">
            {title}
          </h2>
          <p className="mt-3 m-0 max-w-[520px] text-[17px] leading-7 text-white/90">{lead}</p>
          <Link
            to={cta.to}
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold text-purple"
          >
            {cta.label}
          </Link>
        </div>
      </div>
    </section>
  )
}
