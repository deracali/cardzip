import React from 'react'
import { Zap, Bell, Shield } from 'lucide-react'


export default function Header({ onLogout }) {
  return (
    <header className="lex-header">
      {/* Left Section: Title & Webhook Status Pill */}
      <div className="lex-header-left">
        <h1 className="lex-header-title">Speed-to-Lead Admin</h1>
        <div className="lex-status-pill">
          <span className="lex-status-dot" />
          <span className="lex-status-text">Webhooks & Twilio SIP Active</span>
        </div>
      </div>

      {/* Right Section: Monitor Badge, Icons, Profile */}
      <div className="lex-header-right">
        {/* Real-Time API Monitor Badge */}
        <div className="lex-monitor-badge">
          <Zap size={14} className="lex-amber-icon" />
          <span>Real-Time API Monitor</span>
        </div>

        {/* Action Icons */}
        <div className="lex-icon-btn relative">
          <Bell size={16} />
          <span className="lex-bell-dot" />
        </div>

        <div className="lex-icon-btn">
          <Shield size={16} />
        </div>

        {/* User Profile Card */}
        <div 
          className="lex-profile-card" 
          onClick={onLogout} 
          role="button" 
          tabIndex={0}
        >
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80"
            alt="Super Admin"
            className="lex-profile-avatar"
          />
          <div className="lex-profile-info">
            <span className="lex-profile-name">Super Admin</span>
            <span className="lex-profile-role">leadagent.ai</span>
          </div>
        </div>
      </div>
    </header>
  )
}