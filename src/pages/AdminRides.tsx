import { AdminShell, AdminTable, Kpi } from '../components/AdminShell'

export default function AdminRides() {
  return (
    <AdminShell title="Rides">
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Active" value="186" />
        <Kpi label="Completed today" value="3,296" />
        <Kpi label="Cancelled" value="224" />
        <Kpi label="Avg fare" value="ETB 248" />
      </div>
      <AdminTable
        headers={['Ride', 'Type', 'Pickup', 'Drop-off', 'Fare', 'Status']}
        rows={[
          ['#88421', 'Comfort', 'Bole', 'Airport T2', 'ETB 265', { tone: 'info', label: 'En route' }],
          ['#88420', 'Economy', 'CMC', 'Mexico', 'ETB 210', { tone: 'ok', label: 'Completed' }],
          ['#88417', 'XL', 'Piassa', 'Sarbet', 'ETB 380', { tone: 'ok', label: 'Completed' }],
          ['#88412', 'Priority', 'Kazanchis', 'Bole', 'ETB 310', { tone: 'warn', label: 'Driver late' }],
        ]}
      />
    </AdminShell>
  )
}
