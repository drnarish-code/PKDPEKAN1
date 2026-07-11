import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function HODDashboard() {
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

  async function approve(id, approved) {
    await supabase.from('aduan_kerosakan').update({
      hod_approval: approved ? 'approved' : 'rejected',
    }).eq('id', id)
    load()
  }

  return (
    <div className="screen">
      <div className="topbar">
        <span className="back" onClick={() => navigate('/')}>←</span>
        HOD Dashboard
      </div>
      <div className="content">
        <h3>Menunggu Kelulusan Ketua Jabatan</h3>
        {loading && <p>Memuatkan...</p>}
        {items.map(item => (
          <div className="card" key={item.id}>
            <h4>{item.kategori} — {item.facility}</h4>
            <small>{item.lokasi}</small>
            <p style={{ fontSize: 14 }}>{item.maklumat}</p>
            <span className={`status-badge status-${item.status}`}>{item.status}</span>
            <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
              <button className="btn" style={{ margin: 0 }} onClick={() => approve(item.id, true)}>Approve</button>
              <button className="btn secondary" style={{ margin: 0 }} onClick={() => approve(item.id, false)}>Reject</button>
            </div>
            {item.hod_approval && <p style={{ marginTop: 8, fontSize: 13 }}>Keputusan: <b>{item.hod_approval}</b></p>}
          </div>
        ))}
      </div>
    </div>
  )
}
