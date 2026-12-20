import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'

const nav = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/rides', label: 'Rides' },
  { to: '/admin/drivers', label: 'Drivers' },
  { to: '/admin/riders', label: 'Riders' },
  { to: '/admin/safety', label: 'Safety' },
  { to: '/admin/payments', label: 'Payments' },
  { to: '/admin/cities', label: 'Cities' },
  { to: '/admin/reports', label: 'Reports' },
  { to: '/admin/settings', label: 'Settings' },
] as const

export function StatusBadge({
  tone,
  children,
}: {
  tone: 'ok' | 'warn' | 'bad' | 'info'
  children: string
}) {
  const cls =
    tone === 'ok'
      ? 'bg-[#e8f8f1] text-[#12805C]'
      : tone === 'warn'
        ? 'bg-[#fff4e0] text-[#B54708]'
        : tone === 'bad'
          ? 'bg-[#fde8e8] text-[#E31B23]'
          : 'bg-[#F8E8F5] text-purple'
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${cls}`}>{children}</span>
}

export function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="m-0 text-[12px] text-muted">{label}</p>
      <p className="m-0 mt-1 text-[22px] font-extrabold text-ink">{value}</p>
    </div>
  )
}

export function AdminTable({
  headers,
  rows,
}: {
  headers: string[]
  rows: (string | { tone: 'ok' | 'warn' | 'bad' | 'info'; label: string })[][]
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-[640px] text-left text-[13px]">
        <thead className="bg-[#faf8fa] text-[11px] uppercase tracking-wide text-muted">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-3 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-line">
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-3 text-ink">
                  {typeof cell === 'string' ? cell : <StatusBadge tone={cell.tone}>{cell.label}</StatusBadge>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function AdminShell({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex min-h-svh bg-[#F6F5F7] font-[inherit] text-ink">
      <aside className="hidden w-56 shrink-0 bg-[#1D0C17] p-5 text-white md:flex md:flex-col">
        <p className="mb-6 text-[18px] font-extrabold tracking-tight">
          joy ride <span className="text-[11px] font-semibold text-[#FF00BF]">ADMIN</span>
        </p>
        <nav className="flex flex-col gap-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={'end' in item ? item.end : false}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-[13px] font-semibold ${
                  isActive ? 'bg-purple text-white' : 'text-[#d8c8d2] hover:bg-white/10'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="mt-auto pt-8 text-[12px] text-[#d8c8d2] hover:text-white">
          ← Marketing site
        </Link>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between gap-3 border-b border-line bg-white px-4 sm:px-6">
          <div>
            <b className="text-[15px]">{title}</b>
            <p className="m-0 hidden text-[12px] text-muted sm:block">Joy Ride Ethiopia PLC · operations</p>
          </div>
          <span className="rounded-full bg-[#e8f8f1] px-3 py-1 text-[12px] font-bold text-[#12805C]">
            ● 412 drivers online
          </span>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b border-line bg-white px-4 py-2 md:hidden">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={'end' in item ? item.end : false}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold ${
                  isActive ? 'bg-purple text-white' : 'bg-soft text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  )
}
