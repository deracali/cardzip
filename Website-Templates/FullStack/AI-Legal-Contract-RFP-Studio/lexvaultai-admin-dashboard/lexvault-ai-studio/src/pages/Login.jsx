import React from 'react'

export default function Login({ onLogin }) {
  const handleGoogleLogin = () => {
    if (onLogin) onLogin()
  }

  const handleAppleLogin = () => {
    if (onLogin) onLogin()
  }

  return (
    <div className="login-container bg-zinc-950 min-h-screen flex items-center justify-center p-4">
      <div className="login-card bg-zinc-900 border border-zinc-800 rounded-xl p-8 max-w-md w-full space-y-6">
        {/* Brand Header */}
        <div className="login-brand text-center">
          <div className="brand-icon text-3xl mb-2">⚖️</div>
          <h1 className="brand-title text-xl font-bold text-zinc-100">
            Welcome to LexVault AI
          </h1>
          <p className="brand-subtitle text-xs text-zinc-400 mt-1">
            Sign in to access your Legal AI & Contract Workspace
          </p>
        </div>

        {/* SSO Buttons (Google & Apple) */}
        <div className="sso-buttons space-y-3">
          <button
            type="button"
            className="btn-sso w-full flex items-center justify-center gap-3 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
            style={{ color: '#ffffff' }}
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
            <span className="font-semibold text-xs" style={{ color: '#ffffff' }}>
              Continue with Google
            </span>
          </button>

          <button
            type="button"
            className="btn-sso w-full flex items-center justify-center gap-3 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
            style={{ color: '#ffffff' }}
            onClick={handleAppleLogin}
          >
            <svg
              className="sso-icon apple-icon w-4 h-4 fill-current shrink-0"
              style={{ color: '#ffffff' }}
              viewBox="0 0 24 24"
            >
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.34c.67-.82 1.13-1.96.99-3.1-.98.04-2.19.66-2.88 1.47-.62.72-1.17 1.88-.99 3 .09 0 2.21-.55 2.88-1.37z" />
            </svg>
            <span className="font-semibold text-xs" style={{ color: '#ffffff' }}>
              Continue with Apple
            </span>
          </button>
        </div>

        {/* Footer */}
        <div className="login-footer text-center text-xs text-zinc-500">
          Don’t have an enterprise account?{' '}
          <a href="#signup" className="text-cyan-400 hover:underline">
            Request LexVault AI access
          </a>
        </div>
      </div>
    </div>
  )
}