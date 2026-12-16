import React, { useState } from 'react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState(localStorage.getItem('remixai.agent.email.v1') || 'operator@remixai.local')

  const submit = (event) => {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedEmail || !normalizedEmail.includes('@')) return
    localStorage.setItem('remixai.agent.email.v1', normalizedEmail)
    onLogin?.()
  }

  return (
    <div className="login-container bg-zinc-950 min-h-screen flex items-center justify-center p-4">
      <form className="login-card bg-zinc-900 border border-zinc-800 rounded-xl p-8 max-w-md w-full space-y-6" onSubmit={submit}>
        <div className="login-brand text-center">
          <div className="brand-icon text-3xl mb-2">✨</div>
          <h1 className="brand-title text-xl font-bold text-zinc-100">RemixAI Agent Ops</h1>
          <p className="brand-subtitle text-xs text-zinc-400 mt-1">Sign in to the local agent workspace.</p>
        </div>
        <label className="login-field">
          <span>Operator email</span>
          <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <button type="submit" className="btn-primary w-full">Continue to demo</button>
        <p className="login-disclaimer">Demo access is stored in this browser only. This is not production authentication.</p>
      </form>
    </div>
  )
}
