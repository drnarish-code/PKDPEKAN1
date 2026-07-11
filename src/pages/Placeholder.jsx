import { useNavigate } from 'react-router-dom'

export default function Placeholder({ title }) {
  const navigate = useNavigate()
  return (
    <div className="screen">
      <div className="topbar">
        <span className="back" onClick={() => navigate('/')}>←</span>
        {title}
      </div>
      <div className="content">
        <div className="placeholder-box">
          Modul <b>{title}</b> — butiran akan ditetapkan (TBA mengikut wireframe).
        </div>
      </div>
    </div>
  )
}
