import React from 'react'


export default function StatusBarFooter() {
  return (
    <footer className="status-bar-footer">
      {/* Left Status Indicators */}
      <div className="status-group left">
        <div className="status-item highlight-green">
          <span className="status-icon green-check">✔</span>
          <span>All systems cited · 0 hallucinations</span>
        </div>

        <span className="divider">|</span>

        <div className="status-item">
          <span className="status-icon">📄</span>
          <span>Enterprise_Handbook_2026.pdf indexed</span>
        </div>

        <span className="divider">|</span>

        <div className="status-item">
          <span className="status-icon">🔒</span>
          <span>SOC2 · PII vault locked</span>
        </div>
      </div>

      {/* Right Status Indicators */}
      <div className="status-group right">
        <div className="status-item">
          <span>Latency p95 · 1.18s</span>
        </div>

        <span className="divider">|</span>

        <div className="status-item highlight-green">
          <span className="status-dot green"></span>
          <span>Staging: ready to deploy</span>
        </div>
      </div>
    </footer>
  )
}