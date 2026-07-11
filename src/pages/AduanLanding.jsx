import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'
import { supabase } from '../supabaseClient'

export default function AduanLanding() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('aduan_kerosakan')
        .select('*')
        .eq('submitted_by', user.id)
        .order('created_at', { ascending: false })
      setSubmissions(data || [])
      setLoading(false)
    }
    if (user) load()
  }, [user])

  const total = submissions.length
  const done = submissions.filter(s => s.status === 'selesai').length
  const pct = total ? Math.round((done / total) * 100) : 0

  return (
    <div className="screen">
      <div className="topbar">
        <span className="back" onClick={() => navigate('/')}>←</span>
        Aduan Kerosakan
      </div>
      <div className="content">
        <div className="card">
          <h4>Progres Penghantaran Saya</h4>
          <div style={{ background: '#eee', borderRadius: 8, height: 10, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, background: '#0f4c81', height: '100%' }} />
          </div>
          <small>{done} / {total} selesai</small>
        </div>

        <button className="btn" onClick={() => navigate('/aduan/kategori')}>
          + Aduan Baharu
        </button>

        <h4 style={{ marginTop: 24 }}>Penghantaran Terkini</h4>
        {loading && <p>Memuatkan...</p>}
        {!loading && submissions.length === 0 && <p style={{ color: '#888' }}>Tiada aduan lagi.</p>}
        {submissions.map(s => (
          <div className="card" key={s.id}>
            <h4>{s.kategori} — {s.facility}</h4>
            <small>{s.lokasi}</small><br />
            <span className={`status-badge status-${s.status}`}>{statusLabel(s.status)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function statusLabel(status) {
  return { penilaian: 'Status: Penilaian', tengah: 'Tengah Dibaiki', selesai: 'Selesai' }[status] || status
}
