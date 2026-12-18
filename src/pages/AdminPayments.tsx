import { AdminShell, AdminTable, Kpi } from '../components/AdminShell'

export default function AdminPayments() {
  return (
    <AdminShell title="Payments · TeleBirr / CBE">
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Pending payouts" value="ETB 240k" />
        <Kpi label="Failed" value="11" />
        <Kpi label="Refunds today" value="ETB 8.4k" />
        <Kpi label="Take rate" value="18%" />
      </div>
      <AdminTable
        headers={['Driver', 'Amount', 'Rail', 'Status']}
        rows={[
          ['Dawit Kebede', 'ETB 8,640', 'TeleBirr', { tone: 'ok', label: 'Paid' }],
          ['Hanna Tesfaye', 'ETB 5,120', 'CBE Birr', { tone: 'warn', label: 'Queued' }],
          ['Liya Mekonnen', 'ETB 3,400', 'TeleBirr', { tone: 'bad', label: 'Failed' }],
        ]}
      />
    </AdminShell>
  )
}
