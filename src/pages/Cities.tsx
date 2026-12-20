import { Link } from 'react-router-dom'
import { PageHero, PageShell } from '../components/PageShell'

const cities = [
  { name: 'Addis Ababa', status: 'Live', wait: '4 min', note: 'Core city + Bole Airport' },
  { name: 'Adama', status: 'Live', wait: '7 min', note: 'Expressway corridor' },
  { name: 'Hawassa', status: 'Live', wait: '8 min', note: 'Lakeside + campus' },
  { name: 'Bahir Dar', status: 'Live', wait: '9 min', note: 'City + airport road' },
  { name: 'Mekelle', status: 'Live', wait: '10 min', note: 'Downtown coverage' },
  { name: 'Dire Dawa', status: 'Live', wait: '11 min', note: 'Station + airport' },
  { name: 'Jimma', status: 'Coming', wait: '—', note: 'Driver waitlist open' },
  { name: 'Gondar', status: 'Coming', wait: '—', note: 'Mapped for launch' },
]

export default function Cities() {
  return (
    <PageShell variant="home">
      <PageHero
        kicker="Cities"
        title="Ride-hailing across Ethiopia"
        lead="Six live cities today. Same apps, same ETB fares, same safety desk in Addis Ababa."
        cta={{ to: '/ride', label: 'Sign up to ride' }}
      />
      <section className="bg-soft">
        <div className="module-inner px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[560px] text-left text-[14px]">
              <thead className="bg-[#faf8fa] text-[11px] uppercase tracking-wide text-muted">
                <tr>
                  {['City', 'Status', 'Typical wait', 'Coverage'].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cities.map((c) => (
                  <tr key={c.name} className="border-t border-line">
                    <td className="px-4 py-3 font-semibold">{c.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          c.status === 'Live'
                            ? 'bg-[#e8f8f1] text-[#12805C]'
                            : 'bg-[#fff4e0] text-[#B54708]'
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{c.wait}</td>
                    <td className="px-4 py-3 text-muted">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[14px] text-muted">
            Airport trips:{' '}
            <Link to="/airports" className="font-semibold text-ink underline">
              Bole and city airports
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  )
}
