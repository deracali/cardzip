import React from 'react'
import { Search, Bell, Plus } from 'lucide-react'


export default function Header({
  title = 'Knowledge Base & Ingestion',
  date = 'Monday, Sep 13',
  systemStatus = 'All systems syncing',
  region = 'us-east-1',
  onIngestClick,
}) {
  return (
    <header className="app-header">
      {/* Left Title & Status Section */}
      <div className="header-left">
        <h1 className="header-title">{title}</h1>
        <p className="header-meta">
          <span>{date}</span>
          <span className="meta-divider">•</span>
          <span>{systemStatus}</span>
          <span className="meta-divider">•</span>
          <span>{region}</span>
        </p>
      </div>

      {/* Right Action Toolbar */}
      <div className="header-actions">
        {/* Global Search Bar */}
        <div className="search-wrapper">
          <Search size={14} className="search-icon" />
          <input
            type="text"
            placeholder="Search docs, queries..."
            className="search-input"
          />
          <kbd className="search-shortcut">⌘K</kbd>
        </div>

        {/* Notification Trigger */}
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={16} />
          <span className="notification-dot"></span>
        </button>

        {/* Primary Action Button */}
        <button className="ingest-btn" onClick={onIngestClick}>
          <Plus size={16} strokeWidth={2.5} />
          <span>Ingest docs</span>
        </button>
      </div>
    </header>
  )
}