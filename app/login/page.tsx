'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [msg, setMsg] = useState('')
  const router = useRouter()

  async function submit(e: any) {
    e.preventDefault()
    setMsg('Loading...')
    const url = isRegister ? '/api/auth/register' : '/api/auth/login'
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name })
    })
    const data = await res.json()
    if (!res.ok) { setMsg('Gagal: ' + data.error); return }
    setMsg('Berhasil! Masuk...')
    router.push('/')
    router.refresh()
  }

  return (
    <div style={{ maxWidth: 400, margin: '60px auto', padding: 20, fontFamily: 'sans-serif' }}>
      <h1>{isRegister ? 'Daftar - Belinokos' : 'Login - Belinokos'}</h1>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {isRegister && (
          <input placeholder="Nama" value={name} onChange={e => setName(e.target.value)} style={{ padding: 12 }} />
        )}
        <input placeholder="Email" type="email" required value={email} onChange={e => setEmail(e.target.value)} style={{ padding: 12 }} />
        <input placeholder="Password (min 6)" type="password" required value={password} onChange={e => setPassword(e.target.value)} style={{ padding: 12 }} />
        <button type="submit" style={{ padding: 12, background: '#000', color: '#fff', cursor: 'pointer' }}>
          {isRegister ? 'Daftar' : 'Login'}
        </button>
      </form>
      <p>{msg}</p>
      <button onClick={() => setIsRegister(!isRegister)} style={{ marginTop: 10, background: 'none', border: 'none', color: 'blue', cursor: 'pointer', textDecoration: 'underline' }}>
        {isRegister ? 'Udah punya akun? Login' : 'Belum punya akun? Daftar'}
      </button>
      <br /><br />
      <a href="/">← Balik ke Beranda</a>
    </div>
  )
}
