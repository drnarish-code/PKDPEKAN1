import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const { error } = await signIn(email, password)
    setBusy(false)
    if (error) { setError(error.message); return }
    navigate('/')
  }

  return (
    <div className="screen">
      <div className="topbar">PKD Pekan App</div>
      <div className="content">
        <h2>Log Masuk</h2>
        <p style={{ color: '#666', fontSize: 14 }}>
          Sila log masuk untuk mengakses semua modul. Identiti anda akan direkodkan bagi setiap penghantaran.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Emel</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@pkdpekan.gov.my" />
          </div>
          <div className="field">
            <label>Kata Laluan</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          {error && <div className="error-text">{error}</div>}
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Sedang log masuk...' : 'Log Masuk'}</button>
        </form>
      </div>
    </div>
  )
}
