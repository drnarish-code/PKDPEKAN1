import { useNavigate } from 'react-router-dom'

const CATEGORIES = [
  { key: 'pembangunan', label: 'Pembangunan' },
  { key: 'ict', label: 'ICT' },
  { key: 'aset', label: 'Aset' },
]

export default function CategorySelect() {
  const navigate = useNavigate()
  return (
    <div className="screen">
      <div className="topbar">
        <span className="back" onClick={() => navigate('/aduan')}>←</span>
        Pilih Kategori
      </div>
      <div className="content">
        <div className="category-list">
          {CATEGORIES.map(c => (
            <div key={c.key} className="category-item" onClick={() => navigate(`/aduan/borang/${c.key}`)}>
              {c.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
