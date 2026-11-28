import React from 'react'
import { Search, ChevronDown, Sparkles, Bell } from 'lucide-react'


export default function Header({ onLogout }) {
  return (
    <header className="top-header">
      {/* Left Section: Active Status + Subtext */}
      <div className="header-left">
        <div className="status-container">
          <span className="status-dot" />
          <span className="status-title">Urban Thread Co. — Shopify</span>
          <ChevronDown size={13} className="chevron-icon" />
        </div>
        <span className="status-subtext">• 3,420 SKUs Active</span>
      </div>

      {/* Center Section: Real-Time Activity Monitor with Sparkline */}
      <div className="header-center">
        <span className="monitor-label">AI Engine Monitor</span>
        <svg className="monitor-sparkline" viewBox="0 0 60 18" fill="none">
          <path
            d="M2 12 L12 14 L22 8 L32 15 L42 6 L52 10 L58 4"
            stroke="#10b981"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="monitor-value">1,850 Credits</span>
      </div>

      {/* Right Section: User Profile Profile */}
      <div className="header-right">
        <div className="search-quick-btn" title="Search SKUs">
          <Search size={14} className="search-icon" />
        </div>

        <button 
          className="icon-action-btn" 
          aria-label="Notifications" 
          onClick={onLogout}
        >
          <Bell size={14} />
        </button>

        <div className="user-profile">
          <div className="user-text">
            <span className="user-name">Marc Jacobs</span>
            <span className="user-role">Platform Administrator</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
            alt="Marc Jacobs"
            className="user-avatar"
          />
        </div>
      </div>
    </header>
  )
}