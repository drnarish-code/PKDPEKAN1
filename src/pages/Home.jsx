import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'

const TILES = [
  { label: 'Aduan Kerosakan', path: '/aduan' },
  { label: 'Penguatkuasaan', path: '/penguatkuasaan' },
  { label: 'Laporan Kenderaan', path: '/kenderaan' },
  { label: 'KPI Star Rating', path: '/kpi' },
  { label: 'REKS', path: '/reks' },
]

export default function Home() {
  const navigate = useNavigate()
  const { role, signOut } = useAuth()

  // Role-based dashboard shortcuts
  const roleTile =
    role === 'technician' ? { label: 'Technician Dashboard', path: '/technician' } :
    role === 'hod' ? { label: 'HOD Dashboard', path: '/hod' } :
    role === 'admin' ? { label: 'Admin', path: '/admin' } : null

  const tiles = roleTile ? [...TILES, roleTile] : TILES

  return (
    <div className="screen">
      <div className="topbar">Menu Utama</div>
      <div className="content">
        <div className="menu-grid">
          {tiles.map(t => (
            <div key={t.path} className="menu-tile" onClick={() => navigate(t.path)}>
              {t.label}
            </div>
          ))}
        </div>
        <button className="btn secondary" style={{ marginTop: 32 }} onClick={() => signOut()}>
          Log Keluar
        </button>
      </div>
    </div>
  )
}
