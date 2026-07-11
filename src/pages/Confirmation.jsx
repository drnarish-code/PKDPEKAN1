import { useNavigate, useParams } from 'react-router-dom'

export default function Confirmation() {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div className="screen">
      <div className="topbar">Penghantaran Berjaya</div>
      <div className="content center-text">
        <div className="success-icon">✅</div>
        <h2>Aduan Anda Telah Dihantar</h2>
        <p style={{ color: '#666' }}>
          Rujukan: <b>{id}</b><br />
          Salinan emel telah dihantar kepada anda.<br />
          Aduan telah dihalakan kepada Technician yang berkenaan dan HOD.
        </p>
        <button className="btn" onClick={() => navigate('/aduan')}>Kembali ke Aduan Kerosakan</button>
        <button className="btn secondary" onClick={() => navigate('/')}>Ke Menu Utama</button>
      </div>
    </div>
  )
}
