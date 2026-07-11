import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

const STATUSES = [
  { key: 'penilaian', label: 'Penilaian' },
  { key: 'tengah', label: 'Tengah Dibaiki' },
  { key: 'selesai', label: 'Selesai' },
]

export default function TechnicianDashboard() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const { data } = await supabase
      .from('aduan_kerosakan')
      .select('*')
      .order('created_at', { ascending: false })
    setItems(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function updateStatus(id, status) {
    await supabase.from('aduan_kerosakan').update({ status }).eq('id', id)
    load()
  }

  return (
    <div className="screen">
      <div className="topbar">
        <span className="back" onClick={() => navigate('/')}>←</span>
        Technician Dashboard
      </div>
      <div className="content">
        <h3>Kerosakan Queue</h3>
        {loading && <p>Memuatkan...</p>}
        {items.map(item => (
          <div className="card" key={item.id}>
            <h4>{item.kategori} — {item.facility}</h4>
            <small>{item.lokasi}</small>
            <p style={{ fontSize: 14 }}>{item.maklumat}</p>
            {item.gambar_url && <img src={item.gambar_url} alt="kerosakan" style={{ width: '100%', borderRadius: 8, marginBottom: 8 }} />}
            <select value={item.status} onChange={e => updateStatus(item.id, e.target.value)}>
              {STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}
