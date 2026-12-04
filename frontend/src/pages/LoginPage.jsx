import { useState } from 'react'
import Icon from '../components/Icon.jsx'

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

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
            placeholder="Masukkan password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button className="button button-primary login-submit" type="submit">
            <Icon name="login" size={18} /> Masuk
          </button>
        </form>
      </section>
    </main>
  )
}
