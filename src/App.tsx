import { Navigate, Route, Routes } from 'react-router-dom'
import Business from './pages/Business'
import BusinessBlog from './pages/BusinessBlog'
import BusinessContact from './pages/BusinessContact'
import BusinessCustomers from './pages/BusinessCustomers'
import BusinessEbooks from './pages/BusinessEbooks'
import BusinessLogin from './pages/BusinessLogin'
import BusinessProducts from './pages/BusinessProducts'
import BusinessProductUpdates from './pages/BusinessProductUpdates'
import BusinessResources from './pages/BusinessResources'
import BusinessSignup from './pages/BusinessSignup'
import BusinessSolutions from './pages/BusinessSolutions'
import BusinessWebinars from './pages/BusinessWebinars'
import Driver from './pages/Driver'
import Home from './pages/Home'
import Login from './pages/Login'
import Ride from './pages/Ride'
import Rider from './pages/Rider'
import Admin from './pages/Admin'
import AdminLayout from './pages/AdminLayout'
import AdminCities from './pages/AdminCities'
import AdminDrivers from './pages/AdminDrivers'
import AdminPayments from './pages/AdminPayments'
import AdminRiders from './pages/AdminRiders'
import AdminRides from './pages/AdminRides'
import AdminReports from './pages/AdminReports'
import AdminSafety from './pages/AdminSafety'
import AdminSettings from './pages/AdminSettings'
import Airports from './pages/Airports'
import Careers from './pages/Careers'
import Cities from './pages/Cities'
import Community from './pages/Community'
import Earnings from './pages/Earnings'
import Help from './pages/Help'
import Insurance from './pages/Insurance'
import JoyUp from './pages/JoyUp'
import { Privacy, Terms } from './pages/Legal'
import Payments from './pages/Payments'
import Press from './pages/Press'
import Requirements from './pages/Requirements'
import Rewards from './pages/Rewards'
import Safety from './pages/Safety'
import Signup from './pages/Signup'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rider" element={<Rider />} />
      <Route path="/driver" element={<Driver />} />
      <Route path="/business" element={<Business />} />
      <Route path="/business/products" element={<BusinessProducts />} />
      <Route path="/business/solutions" element={<BusinessSolutions />} />
      <Route path="/business/customers" element={<BusinessCustomers />} />
      <Route path="/business/resources" element={<BusinessResources />} />
      <Route path="/business/resources/blog" element={<BusinessBlog />} />
      <Route path="/business/resources/product-updates" element={<BusinessProductUpdates />} />
      <Route path="/business/resources/ebooks" element={<BusinessEbooks />} />
      <Route path="/business/resources/webinars" element={<BusinessWebinars />} />
      <Route path="/business/contact" element={<BusinessContact />} />
      <Route path="/business/login" element={<BusinessLogin />} />
      <Route path="/business/signup" element={<BusinessSignup />} />
      <Route path="/ride" element={<Ride />} />
      <Route path="/login" element={<Login />} />
      <Route path="/safety" element={<Safety />} />
      <Route path="/help" element={<Help />} />
      <Route path="/cities" element={<Cities />} />
      <Route path="/airports" element={<Airports />} />
      <Route path="/insurance" element={<Insurance />} />
      <Route path="/requirements" element={<Requirements />} />
      <Route path="/earnings" element={<Earnings />} />
      <Route path="/rewards" element={<Rewards />} />
      <Route path="/community" element={<Community />} />
      <Route path="/joy-up" element={<JoyUp />} />
      <Route path="/payments" element={<Payments />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/press" element={<Press />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Admin />} />
        <Route path="rides" element={<AdminRides />} />
        <Route path="drivers" element={<AdminDrivers />} />
        <Route path="riders" element={<AdminRiders />} />
        <Route path="safety" element={<AdminSafety />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="cities" element={<AdminCities />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
      <Route path="/signup" element={<Signup />} />
      <Route path="/auth" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
