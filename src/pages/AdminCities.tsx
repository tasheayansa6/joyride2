import { AdminShell, AdminTable, Kpi } from '../components/AdminShell'

export default function AdminCities() {
  return (
    <AdminShell title="Cities">
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Live cities" value="6" />
        <Kpi label="Wait time (Addis)" value="4 min" />
        <Kpi label="Coverage" value="Core + airport" />
        <Kpi label="Next launch" value="Jimma" />
      </div>
      <AdminTable
        headers={['City', 'Drivers', 'Rides today', 'Status']}
        rows={[
          ['Addis Ababa', '980', '2,841', { tone: 'ok', label: 'Live' }],
          ['Adama', '86', '210', { tone: 'ok', label: 'Live' }],
          ['Hawassa', '64', '142', { tone: 'ok', label: 'Live' }],
          ['Bahir Dar', '51', '128', { tone: 'ok', label: 'Live' }],
          ['Mekelle', '38', '97', { tone: 'ok', label: 'Live' }],
          ['Dire Dawa', '29', '64', { tone: 'ok', label: 'Live' }],
          ['Jimma', '—', '—', { tone: 'warn', label: 'Coming' }],
        ]}
      />
    </AdminShell>
  )
}
