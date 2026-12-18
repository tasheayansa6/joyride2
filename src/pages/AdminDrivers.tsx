import { AdminShell, AdminTable, Kpi } from '../components/AdminShell'

export default function AdminDrivers() {
  return (
    <AdminShell title="Drivers · KYC queue">
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Active drivers" value="1,248" />
        <Kpi label="Online now" value="412" />
        <Kpi label="Pending KYC" value="14" />
        <Kpi label="Avg rating" value="4.92" />
      </div>
      <AdminTable
        headers={['Driver', 'Vehicle', 'City', 'Docs', 'Action']}
        rows={[
          ['Abel Tesfaye', 'Hyundai i10 · AA-8821', 'Addis Ababa', { tone: 'warn', label: 'Insurance' }, 'Review'],
          ['Liya Mekonnen', 'Suzuki Dzire · AA-1102', 'Adama', { tone: 'ok', label: 'Complete' }, 'Approve'],
          ['Henok Alemu', 'Toyota Vitz · AA-3340', 'Addis Ababa', { tone: 'bad', label: 'License expired' }, 'Reject'],
          ['Dawit Kebede', 'Toyota Corolla · AA-4521', 'Addis Ababa', { tone: 'ok', label: 'Complete' }, 'View'],
        ]}
      />
    </AdminShell>
  )
}
