import React, { useState } from 'react'
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react'

export default function LoginPage({ onLogin }) {
  const handleGoogleLogin = () => {
    if (onLogin) onLogin()
  }

  const handleAppleLogin = () => {
    if (onLogin) onLogin()
  }

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Brand Header */}
        <div className="login-brand">
          <div className="brand-badge">
            <Sparkles size={16} />
            <span>AI E-Commerce Suite</span>
          </div>
          <h1 className="brand-title">Welcome Back</h1>
          <p className="brand-subtitle">
            Sign in to access your AI Product Metadata & Automation Workspace
          </p>
        </div>

        {/* SSO Buttons */}
        <div className="sso-buttons">
          <button type="button" className="btn-sso" onClick={handleGoogleLogin}>
            <svg className="sso-icon" viewBox="0 0 24 24">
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
            <span>Continue with Google</span>
          </button>

          <button type="button" className="btn-sso" onClick={handleAppleLogin}>
            <svg className="sso-icon apple-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.34c.67-.82 1.13-1.96.99-3.1-.98.04-2.19.66-2.88 1.47-.62.72-1.17 1.88-.99 3 .09 0 2.21-.55 2.88-1.37z" />
            </svg>
            <span>Continue with Apple</span>
          </button>
        </div>

        {/* Workspace Feature Highlights */}
        <div className="login-features">
          <div className="feature-item">
            <Zap size={14} className="feature-icon" />
            <span>Instant Shopify catalog synchronization</span>
          </div>
          <div className="feature-item">
            <ShieldCheck size={14} className="feature-icon" />
            <span>Enterprise-grade Vision & Copy AI models</span>
          </div>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <span>Don't have an account?</span>
          <button className="btn-link-action" onClick={handleGoogleLogin}>
            <span>Start free trial</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}