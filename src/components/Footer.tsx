import { Link } from 'react-router-dom'
import { JoyRideLogo } from './JoyRideLogo'

const footer = {
  Rider: [
    { label: 'Sign up to ride', to: '/ride' },
    { label: 'Ride options', to: '/rider' },
    { label: 'Airports', to: '/airports' },
    { label: 'Safety', to: '/safety' },
    { label: 'Help', to: '/help' },
  ],
  Driver: [
    { label: 'Become a driver', to: '/driver' },
    { label: 'Earnings', to: '/earnings' },
    { label: 'Requirements', to: '/requirements' },
    { label: 'Insurance', to: '/insurance' },
    { label: 'Safety', to: '/safety' },
  ],
  Business: [
    { label: 'Joy Ride Business', to: '/business' },
    { label: 'Solutions', to: '/business/solutions' },
    { label: 'Get started', to: '/business/signup' },
    { label: 'Contact sales', to: '/business/contact' },
  ],
  Company: [
    { label: 'Cities', to: '/cities' },
    { label: 'Careers', to: '/careers' },
    { label: 'Press', to: '/press' },
    { label: 'Terms', to: '/terms' },
    { label: 'Privacy', to: '/privacy' },
  ],
} as const

const cities = ['Addis Ababa', 'Adama', 'Hawassa', 'Bahir Dar', 'Mekelle', 'Dire Dawa']

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="module-inner px-4 py-10 sm:px-6 sm:py-14 md:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <JoyRideLogo size={36} />
          <p className="m-0 max-w-md text-[14px] leading-6 text-muted">
            Licensed ride-hailing for riders and drivers across Ethiopia. Two mobile apps. One
            operations team.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 sm:gap-10">
          {Object.entries(footer).map(([title, links]) => (
            <div key={title}>
              <h3 className="m-0 mb-4 text-[17px] font-medium">{title}</h3>
              <ul className="m-0 list-none space-y-3 p-0">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-[14px] text-muted hover:text-ink hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <p className="m-0 mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
            Cities
          </p>
          <p className="m-0 text-[14px] text-muted">{cities.join(' · ')}</p>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© 2026 Joy Ride Ethiopia PLC</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/safety">Safety</Link>
          </div>
        </div>
        <p className="mt-3 text-[12px] text-muted">
          Emergency: call 112 · Rider app and Driver app are separate products
        </p>
      </div>
    </footer>
  )
}
