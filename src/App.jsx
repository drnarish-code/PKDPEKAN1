import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './AuthContext.jsx'

import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import AduanLanding from './pages/AduanLanding.jsx'
import CategorySelect from './pages/CategorySelect.jsx'
import ReportForm from './pages/ReportForm.jsx'
import Confirmation from './pages/Confirmation.jsx'
import TechnicianDashboard from './pages/TechnicianDashboard.jsx'
import HODDashboard from './pages/HODDashboard.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Placeholder from './pages/Placeholder.jsx'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="screen"><div className="content">Loading...</div></div>
  if (!user) return <Navigate to="/login" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />

      {/* Aduan Kerosakan flow */}
      <Route path="/aduan" element={<PrivateRoute><AduanLanding /></PrivateRoute>} />
      <Route path="/aduan/kategori" element={<PrivateRoute><CategorySelect /></PrivateRoute>} />
      <Route path="/aduan/borang/:kategori" element={<PrivateRoute><ReportForm /></PrivateRoute>} />
      <Route path="/aduan/selesai/:id" element={<PrivateRoute><Confirmation /></PrivateRoute>} />

      {/* Dashboards */}
      <Route path="/technician" element={<PrivateRoute><TechnicianDashboard /></PrivateRoute>} />
      <Route path="/hod" element={<PrivateRoute><HODDashboard /></PrivateRoute>} />
      <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />

      {/* Placeholder modules (TBA per wireframe) */}
      <Route path="/penguatkuasaan" element={<PrivateRoute><Placeholder title="Penguatkuasaan" /></PrivateRoute>} />
      <Route path="/kenderaan" element={<PrivateRoute><Placeholder title="Laporan Kenderaan" /></PrivateRoute>} />
      <Route path="/kpi" element={<PrivateRoute><Placeholder title="KPI Star Rating" /></PrivateRoute>} />
      <Route path="/reks" element={<PrivateRoute><Placeholder title="REKS" /></PrivateRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
