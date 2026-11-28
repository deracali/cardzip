import React, { useState } from 'react'
import { Sparkle } from 'lucide-react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleEmailSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate authentication delay
    setTimeout(() => {
      setIsSubmitting(false)
      if (onLogin) onLogin({ method: 'email', email })
    }, 600)
  }

  const handleGoogleLogin = () => {
    if (onLogin) onLogin({ method: 'google' })
  }

  const handleAppleLogin = () => {
    if (onLogin) onLogin({ method: 'apple' })
  }

  return (
    <div className="login-container bg-[#080d14] min-h-screen flex items-center justify-center p-4">
      <div className="login-card bg-[#0f1722] border border-[#1e293b] rounded-2xl p-8 max-w-md w-full space-y-6 shadow-xl">
        {/* Brand Header */}
        <div className="login-brand text-center">
          <div className="brand-icon-box inline-flex items-center justify-center w-10 h-10 bg-[#00be9b]/10 text-[#00be9b] rounded-xl mb-3">
            <Sparkle size={22} className="brand-sparkle-icon" />
          </div>
          <h1 className="brand-title text-xl font-bold tracking-wide text-white">
            GLOW MEDSPA
          </h1>
          <p className="brand-subtitle text-xs tracking-wider text-[#00be9b] font-semibold mt-0.5 uppercase">
            ADMIN PORTAL
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Sign in to access AI Triage & Clinical Dashboard
          </p>
        </div>

        {/* SSO Buttons */}
        <div className="sso-buttons space-y-3">
          <button
            type="button"
            className="btn-sso w-full flex items-center justify-center gap-3 bg-[#080d14] hover:bg-[#162030] border border-[#1e293b] py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
            onClick={handleGoogleLogin}
          >
            <svg className="sso-icon w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
              />
              <path
                fill="#FBBC05"
                d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12s.7 2.3 1.9 4.7l3.7-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
              />
            </svg>
            <span className="font-semibold text-xs text-slate-200">
              Continue with Google
            </span>
          </button>

          <button
            type="button"
            className="btn-sso w-full flex items-center justify-center gap-3 bg-[#080d14] hover:bg-[#162030] border border-[#1e293b] py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
            onClick={handleAppleLogin}
          >
            <svg
              className="sso-icon apple-icon w-4 h-4 fill-current shrink-0 text-white"
              viewBox="0 0 24 24"
            >
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.34c.67-.82 1.13-1.96.99-3.1-.98.04-2.19.66-2.88 1.47-.62.72-1.17 1.88-.99 3 .09 0 2.21-.55 2.88-1.37z" />
            </svg>
            <span className="font-semibold text-xs text-slate-200">
              Continue with Apple
            </span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-4">
          <div className="border-t border-[#1e293b] w-full" />
          <span className="bg-[#0f1722] px-3 text-[11px] font-medium text-slate-400 uppercase tracking-wider absolute">
            Or continue with
          </span>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Work Email
            </label>
            <input
              type="email"
              required
              placeholder="dr.rostova@glowmedspa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#080d14] border border-[#1e293b] rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00be9b] focus:ring-1 focus:ring-[#00be9b] transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-medium text-slate-300">
                Password
              </label>
              <a href="#forgot" className="text-[11px] text-[#00be9b] hover:underline">
                Forgot?
              </a>
            </div>
            <input
              type="password"
              required
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#080d14] border border-[#1e293b] rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00be9b] focus:ring-1 focus:ring-[#00be9b] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#00be9b] hover:bg-[#00a889] text-white font-semibold text-xs py-2.5 px-4 rounded-xl transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {isSubmitting ? 'Authenticating...' : 'Sign In to Portal'}
          </button>
        </form>

        {/* Footer */}
        <div className="login-footer text-center text-xs text-slate-400">
          Need clinical portal access?{' '}
          <a href="#signup" className="text-[#00be9b] hover:underline font-medium">
            Contact Administrator
          </a>
        </div>
      </div>
    </div>
  )
}