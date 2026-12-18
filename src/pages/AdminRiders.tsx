import { AdminShell, AdminTable, Kpi } from '../components/AdminShell'

export default function AdminRiders() {
  return (
    <AdminShell title="Riders">
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Active riders" value="28.4k" />
        <Kpi label="New today" value="312" />
        <Kpi label="Wallet balance" value="ETB 4.1M" />
        <Kpi label="Support open" value="19" />
      </div>
      <AdminTable
        headers={['Rider', 'Phone', 'City', 'Trips', 'Status']}
        rows={[
          ['Selam Bekele', '+251 911 234 567', 'Addis Ababa', '128', { tone: 'ok', label: 'Active' }],
          ['Kidus Mengistu', '+251 922 111 008', 'Addis Ababa', '46', { tone: 'ok', label: 'Active' }],
          ['Meron Girma', '+251 910 555 221', 'Adama', '12', { tone: 'warn', label: 'Review' }],
        ]}
      />
    </AdminShell>
  )
}
