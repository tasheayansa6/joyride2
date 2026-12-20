import { Outlet, useLocation } from 'react-router-dom'
import { AdminShell } from '../components/AdminShell'

const titles: Record<string, string> = {
  '/admin': 'Dashboard · Addis Ababa live',
  '/admin/rides': 'Rides',
  '/admin/drivers': 'Drivers · KYC queue',
  '/admin/riders': 'Riders',
  '/admin/safety': 'Safety & SOS',
  '/admin/payments': 'Payments · TeleBirr / CBE',
  '/admin/cities': 'Cities',
  '/admin/reports': 'Reports',
  '/admin/settings': 'Settings',
}

export default function AdminLayout() {
  const { pathname } = useLocation()
  return (
    <AdminShell title={titles[pathname] ?? 'Admin'}>
      <Outlet />
    </AdminShell>
  )
}
