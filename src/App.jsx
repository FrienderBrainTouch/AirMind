import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './Layout'
import Dashboard from './pages/Dashboard'
import AirQuality from './pages/AirQuality'
import Anomaly from './pages/Anomaly'
import Risk from './pages/Risk'
import Report from './pages/Report'
import Settings from './pages/Settings'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="air-quality" element={<AirQuality />} />
        <Route path="anomaly" element={<Anomaly />} />
        <Route path="risk" element={<Risk />} />
        <Route path="report" element={<Report />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}
