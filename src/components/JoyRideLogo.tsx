import { Link } from 'react-router-dom'

/** Wordmark logo for Joy Ride */
export function JoyRideLogo({
  size = 40,
  to = '/',
  label = 'Joy Ride',
}: {
  size?: number
  to?: string
  label?: string
}) {
  const fontSize = Math.round(size * 0.55)
  return (
    <Link
      to={to}
      aria-label={label}
      className="inline-flex items-center justify-center"
      style={{ height: size + 8 }}
    >
      <span
        className="font-bold leading-none tracking-tight text-[#FF00BF]"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize }}
      >
        joy ride
      </span>
    </Link>
  )
}

export function JoyRideBusinessLogo() {
  return (
    <Link to="/business" aria-label="Joy Ride Business" className="inline-flex items-baseline gap-1.5">
      <span
        className="text-[26px] font-bold leading-none tracking-tight text-[#FF00BF]"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        joy ride
      </span>
      <span
        className="text-[17px] font-normal text-ink"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        business
      </span>
    </Link>
  )
}
