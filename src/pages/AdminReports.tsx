import { AdminTable, Kpi } from '../components/AdminShell'

export default function AdminReports() {
  return (
    <>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="NPS (riders)" value="62" />
        <Kpi label="Driver hours" value="18.4k" />
        <Kpi label="Airport share" value="11%" />
        <Kpi label="Week vs last" value="+8%" />
      </div>
      <AdminTable
        headers={['City', 'Rides', 'GMV', 'Cancel', 'Trend']}
        rows={[
          ['Addis Ababa', '2,841', 'ETB 720k', '6.1%', { tone: 'ok', label: 'Up' }],
          ['Adama', '210', 'ETB 48k', '7.2%', { tone: 'ok', label: 'Flat' }],
          ['Hawassa', '142', 'ETB 31k', '5.8%', { tone: 'ok', label: 'Up' }],
          ['Bahir Dar', '128', 'ETB 27k', '8.0%', { tone: 'warn', label: 'Watch' }],
        ]}
      />
    </>
  )
}
