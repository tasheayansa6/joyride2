import { AdminShell, AdminTable, Kpi } from '../components/AdminShell'

export default function AdminSafety() {
  return (
    <AdminShell title="Safety & SOS">
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Live SOS" value="2" />
        <Kpi label="112 called" value="1" />
        <Kpi label="Trip shares today" value="86" />
        <Kpi label="Avg response" value="48s" />
      </div>
      <AdminTable
        headers={['Case', 'Ride', 'Who', 'Type', 'Status']}
        rows={[
          ['SOS-102', '#88418', 'Yonas B. (rider)', 'Panic', { tone: 'bad', label: 'Live · dispatcher' }],
          ['SOS-101', '#88390', 'Hanna T. (driver)', 'Accident', { tone: 'warn', label: 'Follow-up' }],
          ['SOS-099', '#88211', 'Selam B. (rider)', 'Share trip', { tone: 'ok', label: 'Closed' }],
        ]}
      />
      <p className="mt-4 m-0 text-[13px] text-muted">Emergency protocol: Call 112 · keep the trip open · notify trusted contacts.</p>
    </AdminShell>
  )
}
