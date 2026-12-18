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
import AdminSafety from './pages/AdminSafety'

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
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Admin />} />
        <Route path="rides" element={<AdminRides />} />
        <Route path="drivers" element={<AdminDrivers />} />
        <Route path="riders" element={<AdminRiders />} />
        <Route path="safety" element={<AdminSafety />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="cities" element={<AdminCities />} />
      </Route>
      <Route path="/signup" element={<Navigate to="/business/signup" replace />} />
      <Route path="/auth" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
