import React from 'react'
import { RefreshCw, ChevronDown } from 'lucide-react'

export default function Header({ onLogout }) {
  return (
    <header className="lex-header">
      {/* Left Section: Status & Rate Limit */}
      <div className="lex-header-left">
        <div className="lex-status-badge">
          <span className="lex-status-dot" />
          <span>Shopify Webhooks Operational</span>
        </div>

        <div className="lex-rate-limit">
          <span className="lex-rate-label">Global API Rate Limit (68%):</span>
          <div className="lex-progress-bar">
            <div className="lex-progress-fill" style={{ width: '68%' }} />
          </div>
        </div>
      </div>

      {/* Right Section: Live Sync Indicator & User Profile */}
      <div className="lex-header-right">
        <div className="lex-live-sync">
          <RefreshCw size={13} className="lex-sync-icon" />
          <span>LIVE SYNC</span>
        </div>

        <div className="lex-divider" />

        <div className="lex-profile-card" onClick={onLogout} role="button" tabIndex={0}>
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80"
            alt="H. Vance"
            className="lex-profile-avatar"
          />
          <div className="lex-profile-info">
            <span className="lex-profile-name">H. Vance</span>
            <span className="lex-profile-role">System Owner</span>
          </div>
          <ChevronDown size={14} className="lex-profile-chevron" />
        </div>
      </div>
    </header>
  )
}