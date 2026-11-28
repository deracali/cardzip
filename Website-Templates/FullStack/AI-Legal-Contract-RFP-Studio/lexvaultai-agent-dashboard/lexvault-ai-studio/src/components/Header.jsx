import React from 'react'
import { Search, ChevronDown, Zap, Bell } from 'lucide-react'

export default function Header({ onLogout }) {
  return (
    <header className="top-header">
      {/* Search Input Box */}
      <div className="search-container">
        <Search size={14} className="search-icon" />
        <input 
          type="text" 
          placeholder="Search contracts, clauses, RFPs..." 
          className="search-input"
        />
      </div>

      {/* Right Side Actions */}
      <div className="header-actions">
        <div className="organization-selector">
          <span className="org-name">Apex Legal Corp</span>
          <ChevronDown size={14} className="chevron-icon" />
        </div>

        <div className="header-divider" />

        <div className="token-badge">
          <Zap size={13} className="token-icon" />
          <span>280 Tokens</span>
        </div>

        <button className="btn-notification" aria-label="Notifications" onClick={onLogout}>
          <Bell size={16} />
        </button>
      </div>
    </header>
  )
}