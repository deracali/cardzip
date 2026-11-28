import React from 'react'
import { Search, ChevronDown, Sparkles, Bell } from 'lucide-react'

export default function Header({ onLogout }) {
  return (
    <header className="top-header">
      {/* Left Actions: Store Selector & Search Input */}
      <div className="header-left">
        <div className="organization-selector">
          <span className="status-dot" />
          <span className="org-name">Urban Thread Co. — Shopify</span>
          <ChevronDown size={14} className="chevron-icon" />
        </div>

        <div className="search-container">
          <Search size={14} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search 3,420 SKUs..." 
            className="search-input"
          />
        </div>
      </div>

      {/* Right Side Actions: AI Credits Badge & Notification */}
      <div className="header-actions">
        <div className="token-badge">
          <Sparkles size={13} className="token-icon" />
          <span>1,850 AI Credits</span>
        </div>

        <button className="btn-notification" aria-label="Notifications" onClick={onLogout}>
          <Bell size={15} />
        </button>
      </div>
    </header>
  )
}