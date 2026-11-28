import React from 'react'
import { Search, Bell } from 'lucide-react'


export default function Header({ systemStatus = 'All APIs Operational' }) {
  return (
    <header className="app-header">
      {/* Global Search Bar */}
      <div className="search-wrapper">
        <Search size={14} className="search-icon" />
        <input
          type="text"
          placeholder="Global search (agents, subscriptions, logs...)"
          className="search-input"
        />
      </div>

      {/* Right Action Toolbar */}
      <div className="header-actions">
        {/* System Status Pill */}
        <div className="status-pill">
          <span className="status-dot"></span>
          <span>{systemStatus}</span>
        </div>

        {/* Notification Trigger */}
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="notification-dot"></span>
        </button>

        {/* Super Admin Profile */}
        <div className="profile-wrapper">
          <div className="profile-avatar">SA</div>
          <div className="profile-info">
            <div className="profile-name">Owner Console</div>
            <div className="profile-role">Super Admin</div>
          </div>
        </div>
      </div>
    </header>
  )
}