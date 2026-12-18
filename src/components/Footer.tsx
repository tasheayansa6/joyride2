import { JoyRideLogo } from './JoyRideLogo'

const footer = {
  Driver: [
    'Become a Driver',
    'New Driver Guide',
    'Earnings',
    'Cities',
    'Help',
    'Safety',
    'Application Requirements',
    'Vehicle Rental',
    'Bonus',
    'Joy Rewards',
    'Insurance',
    'Fleet Partners',
    'Driver Blog',
    'Beta Program',
  ],
  Rider: [
    'Sign up to ride',
    'Joy Go',
    'Cities',
    'Help',
    'Safety',
    'Business Profile',
    'Rewards',
    'Events',
    'Airports',
    'Gift Cards',
    'Donate',
  ],
  'Joy Ride': [
    'Careers',
    'Joy Up',
    'Business',
    'Healthcare',
    'Bikes',
    'Scooters',
    'Autonomous',
    'Joy Ads',
    'Venue Partnerships',
    'Developers',
    'Joy Ride Blog',
    'Press',
    'Investor Relations',
  ],
} as const

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="module-inner px-4 py-10 sm:px-6 sm:py-14 md:px-10">
        <div className="mb-8 sm:mb-10">
          <JoyRideLogo size={36} />
        </div>
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-10">
          {Object.entries(footer).map(([title, links]) => (
            <div key={title}>
              <h3 className="m-0 mb-4 text-[17px] font-medium">{title}</h3>
              <ul className="m-0 list-none space-y-3 p-0">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[14px] text-muted hover:text-ink hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© 2026 Joy Ride Ethiopia PLC</p>
          <div className="flex flex-wrap gap-5">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Accessibility Statement</a>
            <a href="#">Your Privacy Choices</a>
          </div>
        </div>
        <p className="mt-3 text-[12px] text-muted">
          Licensed ride-hailing service · Addis Ababa &amp; major cities across Ethiopia
        </p>
      </div>
    </footer>
  )
}
