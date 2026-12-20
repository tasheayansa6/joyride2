import { Kpi } from '../components/AdminShell'

const rows = [
  ['Take rate', '18%', 'All cities'],
  ['SOS SLA', '60 seconds', 'Safety desk'],
  ['KYC SLA', '24 hours', 'Driver success'],
  ['Support hours', '24/7', '112 always on'],
  ['Brand', '#0A8F3C / #F5C518', 'Do not use other primaries'],
]

export default function AdminSettings() {
  return (
    <>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Operators" value="12" />
        <Kpi label="Roles" value="Admin · Safety · Pay" />
        <Kpi label="City lock" value="Addis default" />
        <Kpi label="Env" value="Demo" />
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[480px] text-left text-[13px]">
          <thead className="bg-[#faf8fa] text-[11px] uppercase tracking-wide text-muted">
            <tr>
              {['Setting', 'Value', 'Owner'].map((h) => (
                <th key={h} className="px-3 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-t border-line">
                {row.map((cell) => (
                  <td key={cell} className="px-3 py-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
