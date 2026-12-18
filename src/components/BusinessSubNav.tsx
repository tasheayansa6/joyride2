import { Link, NavLink, useLocation } from 'react-router-dom'

/** Joy Ride Business solutions overview video */
export const SOLUTIONS_VIDEO_URL = 'https://www.youtube.com/watch?v=ZOk3OjanlQ0'
export const SOLUTIONS_VIDEO_EMBED = 'https://www.youtube.com/embed/ZOk3OjanlQ0'

const linkBase =
  'shrink-0 whitespace-nowrap px-0.5 text-[15px] leading-none text-[#1d0c17] hover:underline'

const resourceItems = [
  { to: '/business/resources/blog', label: 'Blog' },
  { to: '/business/resources/product-updates', label: 'Product Updates' },
  { to: '/business/resources/ebooks', label: 'E-Books' },
  { to: '/business/resources/webinars', label: 'Webinars' },
] as const

export function BusinessSubNav() {
  const { pathname } = useLocation()
  const resourcesActive = pathname.startsWith('/business/resources')

  return (
    <div className="w-full overflow-x-auto" style={{ background: '#f4f4f2' }}>
      <nav
        aria-label="Business"
        className="relative mx-auto flex h-12 w-max min-w-full max-w-[1200px] items-center justify-start gap-5 px-4 text-[15px] sm:h-14 sm:justify-center sm:gap-8 lg:gap-10 lg:px-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <NavLink
          to="/business/products"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'font-semibold underline' : 'font-normal'}`
          }
        >
          Products
        </NavLink>
        <NavLink
          to="/business/solutions"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'font-semibold underline' : 'font-normal'}`
          }
        >
          Solutions
        </NavLink>
        <NavLink
          to="/business/customers"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'font-semibold underline' : 'font-normal'}`
          }
        >
          Customers
        </NavLink>

        {/* Resources dropdown — matches lyft.com hover menu */}
        <div className="group relative shrink-0">
          <Link
            to="/business/resources"
            className={`${linkBase} inline-flex items-center group-hover:font-semibold group-hover:underline ${
              resourcesActive ? 'font-semibold underline' : 'font-normal'
            }`}
          >
            Resources
          </Link>
          <div className="invisible absolute left-0 top-full z-[60] min-w-[180px] pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
            <div
              className="bg-white py-2"
              style={{
                boxShadow: '0 4px 24px rgba(29,12,23,0.12)',
                border: '1px solid rgba(54,34,1,0.08)',
              }}
            >
              {resourceItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="block px-5 py-2.5 text-[15px] text-[#1d0c17] hover:bg-[#f4f4f2]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <NavLink
          to="/business/contact"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'font-semibold underline' : 'font-normal'}`
          }
        >
          Contact us
        </NavLink>
        <Link to="/business/signup" className={`${linkBase} font-normal`}>
          Get started
        </Link>
      </nav>
    </div>
  )
}
