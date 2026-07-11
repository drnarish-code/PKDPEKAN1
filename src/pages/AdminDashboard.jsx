import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      // Admin sees all submissions across modules (extend with unions
      // for Penguatkuasaan/Kenderaan tables as those modules are built out)
      const { data } = await supabase
        .from('aduan_kerosakan')
        .select('*')
        .order('created_at', { ascending: false })
      setItems(data || [])
      setLoading(false)
    }
    load()
  }, [])

  return (
    <div className="screen">
      <div className="topbar">
        <span className="back" onClick={() => navigate('/')}>←</span>
        Admin Dashboard
      </div>
      <div className="content">
        <h3>Semua Penghantaran (Aduan Kerosakan)</h3>
        {loading && <p>Memuatkan...</p>}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
              <th>Kategori</th><th>Facility</th><th>Status</th><th>Kelulusan</th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr key={i.id} style={{ borderBottom: '1px solid #eee' }}>
                <td>{i.kategori}</td>
                <td>{i.facility}</td>
                <td>{i.status}</td>
                <td>{i.hod_approval || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
