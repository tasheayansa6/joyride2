import { AdminShell, AdminTable, Kpi } from '../components/AdminShell'

export default function Admin() {
  return (
    <AdminShell title="Dashboard · Addis Ababa live">
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Rides today" value="3,482" />
        <Kpi label="GMV (ETB)" value="1.12M" />
        <Kpi label="Cancel rate" value="6.4%" />
        <Kpi label="SOS open" value="2" />
      </div>
      <AdminTable
        headers={['Ride', 'Rider', 'Driver', 'Route', 'Fare', 'Status']}
        rows={[
          ['#88421', 'Selam B.', 'Dawit K.', 'Bole → Airport', 'ETB 265', { tone: 'info', label: 'En route' }],
          ['#88420', 'Kidus M.', 'Hanna T.', 'CMC → Mexico', 'ETB 210', { tone: 'ok', label: 'Completed' }],
          ['#88419', 'Meron G.', '—', 'Piassa → Sarbet', 'ETB 195', { tone: 'warn', label: 'Matching' }],
          ['#88418', 'Yonas B.', 'Abel S.', 'Kazanchis → Bole', 'ETB 240', { tone: 'bad', label: 'SOS' }],
        ]}
      />
    </AdminShell>
  )
}
