import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../AuthContext.jsx'
import { supabase } from '../supabaseClient'

const FACILITIES = [
  'PKD Pekan', 'Inspektorat', 'KK Bandar Pekan', 'KK Peramu Jaya',
  'KK Nenasi', 'KK Padang Rumbia', 'KK Chini', 'KK Temai', 'KK Runchang',
]

export default function ReportForm() {
  const { kategori } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [telefon, setTelefon] = useState('')
  const [facility, setFacility] = useState(FACILITIES[0])
  const [lokasi, setLokasi] = useState('')
  const [maklumat, setMaklumat] = useState('')
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      let gambar_url = null
      if (file) {
        const path = `${user.id}/${Date.now()}_${file.name}`
        const { error: upErr } = await supabase.storage.from('aduan-gambar').upload(path, file)
        if (upErr) throw upErr
        const { data } = supabase.storage.from('aduan-gambar').getPublicUrl(path)
        gambar_url = data.publicUrl
      }

      const { data: inserted, error: insErr } = await supabase
        .from('aduan_kerosakan')
        .insert({
          kategori,
          telefon,
          facility,
          lokasi,
          maklumat,
          gambar_url,
          submitted_by: user.id,
          status: 'penilaian',
        })
        .select()
        .single()

      if (insErr) throw insErr

      // Note: routing email to Technician + HOD is best done via a Supabase
      // Edge Function trigger on insert (see backend notes). This keeps the
      // frontend simple and secure (no email keys in the client).

      navigate(`/aduan/selesai/${inserted.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="screen">
      <div className="topbar">
        <span className="back" onClick={() => navigate('/aduan/kategori')}>←</span>
        Report Kerosakan — {kategori}
      </div>
      <div className="content">
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Nombor Telefon</label>
            <input required value={telefon} onChange={e => setTelefon(e.target.value)} placeholder="01X-XXXXXXX" />
          </div>
          <div className="field">
            <label>Facility</label>
            <select value={facility} onChange={e => setFacility(e.target.value)}>
              {FACILITIES.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Lokasi</label>
            <input required value={lokasi} onChange={e => setLokasi(e.target.value)} placeholder="cth: Tingkat 2, Bilik Mesyuarat" />
          </div>
          <div className="field">
            <label>Maklumat Kerosakan</label>
            <textarea required value={maklumat} onChange={e => setMaklumat(e.target.value)} placeholder="Terangkan kerosakan secara terperinci" />
          </div>
          <div className="field">
            <label>Gambar</label>
            <input type="file" accept="image/*" capture="environment" onChange={e => setFile(e.target.files[0])} />
          </div>
          {error && <div className="error-text">{error}</div>}
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Menghantar...' : 'Submit'}</button>
        </form>
      </div>
    </div>
  )
}
