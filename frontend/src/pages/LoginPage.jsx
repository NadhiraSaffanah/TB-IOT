import { useState, useEffect, useRef } from 'react'
import Icon from '../components/Icon.jsx'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const googleButtonRef = useRef(null)

  useEffect(() => {
    const initializeGoogleSignIn = () => {
      if (window.google && googleButtonRef.current) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleResponse,
        })

        window.google.accounts.id.renderButton(googleButtonRef.current, {
          theme: 'outline',
          size: 'large',
          width: 320,
          text: 'signin_with',
        })
      }
    }

    const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]')
    if (!existingScript) {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      script.onload = initializeGoogleSignIn
      document.body.appendChild(script)
    } else {
      initializeGoogleSignIn()
    }
  }, [])

  async function handleGoogleResponse(response) {
    setErrorMsg('')
    setIsLoading(true)

    try {
      const res = await fetch(`${BACKEND_URL}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: response.credential }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Gagal memverifikasi akun Google')
      }

      // Langsung arahkan ke halaman berikutnya dengan mengirim email user ke App.jsx
      onLogin(data.user.email)
    } catch (err) {
      setErrorMsg(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  function submit(event) {
    event.preventDefault()
    onLogin(email)
  }

  return (
    <main className="login-page">
      <div className="login-decoration login-decoration-one" />
      <div className="login-decoration login-decoration-two" />
      <section className="login-card">
        <div className="login-heading">
          <h1>Smart Water Quality UNPAR</h1>
          <p>Sistem pemantauan kualitas air water refill station</p>
        </div>

        {errorMsg && (
          <p style={{ color: '#dc2626', fontSize: '0.875rem', marginBottom: '1rem', textAlign: 'center' }}>
            {errorMsg}
          </p>
        )}

        <form onSubmit={submit} className="login-form">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="Example@unpar.ac.id"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <div className="label-row">
            <label htmlFor="password">Password</label>
          </div>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button className="button button-primary login-submit" type="submit" disabled={isLoading}>
            <Icon name="login" size={18} /> Masuk
          </button>
        </form>

        <div style={{ margin: '1.25rem 0', textAlign: 'center', fontSize: '0.85rem', opacity: 0.7 }}>
          atau masuk dengan
        </div>
        <div ref={googleButtonRef} style={{ display: 'flex', justifyContent: 'center' }} />
      </section>
    </main>
  )
}