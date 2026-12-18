import { Link } from 'react-router-dom'

const nav = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/drivers', label: 'Drivers' },
  { to: '/admin/safety', label: 'Safety' },
  { to: '/admin/payments', label: 'Payments' },
]

const rides = [
  { id: '#88421', rider: 'Selam B.', driver: 'Dawit K.', route: 'Bole → Airport', fare: 'ETB 265', status: 'En route', tone: 'info' },
  { id: '#88420', rider: 'Kidus M.', driver: 'Hanna T.', route: 'CMC → Mexico', fare: 'ETB 210', status: 'Completed', tone: 'ok' },
  { id: '#88419', rider: 'Meron G.', driver: '—', route: 'Piassa → Sarbet', fare: 'ETB 195', status: 'Matching', tone: 'warn' },
  { id: '#88418', rider: 'Yonas B.', driver: 'Abel S.', route: 'Kazanchis → Bole', fare: 'ETB 240', status: 'SOS', tone: 'bad' },
]

export default function Admin() {
  return (
    <div className="flex min-h-svh bg-[#F6F5F7] text-ink">
      <aside className="hidden w-56 shrink-0 bg-[#1D0C17] p-5 text-white md:block">
        <p className="mb-6 text-[18px] font-extrabold">
          joy ride <span className="text-[11px] opacity-60">ADMIN</span>
        </p>
        <nav className="flex flex-col gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-lg px-3 py-2 text-[13px] font-semibold ${
                item.to === '/admin' ? 'bg-purple' : 'text-[#d8c8d2] hover:bg-white/10'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link to="/" className="mt-8 block text-[12px] text-[#d8c8d2] underline">
          ← Marketing site
        </Link>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-line bg-white px-4 sm:px-6">
          <b>Addis Ababa · live</b>
          <span className="rounded-full bg-[#e8f8f1] px-3 py-1 text-[12px] font-bold text-[#12805C]">
            ● 412 drivers online
          </span>
        </header>
        <main className="p-4 sm:p-6">
          <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ['Rides today', '3,482'],
              ['GMV (ETB)', '1.12M'],
              ['Cancel rate', '6.4%'],
              ['SOS open', '2'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-line bg-white p-4">
                <p className="m-0 text-[12px] text-muted">{k}</p>
                <p className="m-0 mt-1 text-[22px] font-extrabold">{v}</p>
              </div>
            ))}
          </div>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[640px] text-left text-[13px]">
              <thead className="bg-[#faf8fa] text-[11px] uppercase tracking-wide text-muted">
                <tr>
                  {['Ride', 'Rider', 'Driver', 'Route', 'Fare', 'Status'].map((h) => (
                    <th key={h} className="px-3 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rides.map((r) => (
                  <tr key={r.id} className="border-t border-line">
                    <td className="px-3 py-3">{r.id}</td>
                    <td className="px-3 py-3">{r.rider}</td>
                    <td className="px-3 py-3">{r.driver}</td>
                    <td className="px-3 py-3">{r.route}</td>
                    <td className="px-3 py-3">{r.fare}</td>
                    <td className="px-3 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          r.tone === 'ok'
                            ? 'bg-[#e8f8f1] text-[#12805C]'
                            : r.tone === 'warn'
                              ? 'bg-[#fff4e0] text-[#B54708]'
                              : r.tone === 'bad'
                                ? 'bg-[#fde8e8] text-[#E31B23]'
                                : 'bg-[#F8E8F5] text-purple'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}
