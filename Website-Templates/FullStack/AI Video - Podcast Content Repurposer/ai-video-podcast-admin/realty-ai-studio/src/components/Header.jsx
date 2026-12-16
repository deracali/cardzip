import React from 'react'
import { Search, Bell, ChevronDown, Database } from 'lucide-react'


export default function Header({
  onLogout,
  systemStatus = 'All AI Nodes Operational',
  latency = '99.99% - 42ms'
}) {
  return (
    <header className="app-header">
      {/* Search Input with Keyboard Shortcut */}
      <div className="search-wrapper">
        <Search size={14} className="search-icon" />
        <input
          type="text"
          placeholder="Search tenants, jobs, models, logs..."
          className="search-input"
        />
        <kbd className="search-kbd">⌘K</kbd>
      </div>

      {/* Right Action Toolbar */}
      <div className="header-actions">
        <button className="btn-secondary" type="button" onClick={onLogout}>Sign out</button>
        {/* Tenant Selector Dropdown */}
        <div className="tenant-selector">
          <div className="tenant-icon-box">
            <Database size={13} className="tenant-icon" />
          </div>
          <span className="tenant-label">All Tenants</span>
          <ChevronDown size={12} className="chevron-icon" />
          <span className="tenant-count">1,240</span>
        </div>

        {/* System Status Pill */}
        <div className="status-pill">
          <span className="status-dot"></span>
          <div className="status-text-group">
            <span className="status-title">{systemStatus}</span>
            <span className="status-metrics">{latency}</span>
          </div>
        </div>

        {/* Notification Button */}
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={15} />
          <span className="notification-dot"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="profile-wrapper">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
            alt="A. Sharma"
            className="profile-avatar-img"
          />
          <div className="profile-info">
            <span className="profile-name">A. Sharma</span>
            <span className="profile-role">Super Admin</span>
          </div>
          <ChevronDown size={12} className="chevron-icon" />
        </div>
      </div>
    </header>
  )
}