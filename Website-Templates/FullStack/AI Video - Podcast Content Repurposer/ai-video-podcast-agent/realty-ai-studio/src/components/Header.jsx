import React from 'react'


export default function Header({ onLogout }) {
  return (
    <header className="header-navbar">
      {/* Left empty container to push items to the right */}
      <div className="header-left"></div>

      {/* Right: Global Search & Action Buttons */}
      <div className="header-actions">
        <button className="agent-signout" type="button" onClick={onLogout}>Sign out</button>
        {/* Search Bar Input */}
        <div className="header-search-container">
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            width="14"
            height="14"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search sessions, traces, agents..."
            className="header-search-input"
          />
          <kbd className="header-search-shortcut">⌘K</kbd>
        </div>

        {/* Audit Log Button */}
        <button className="btn-audit" onClick={() => {}}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            width="14"
            height="14"
          >
            <path d="M12 8v4l3 3" />
            <circle cx="12" cy="12" r="9" />
          </svg>
          Audit log
        </button>

        {/* Deploy Button */}
        <button className="btn-deploy-header" onClick={() => {}}>
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            width="14"
            height="14"
          >
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          Deploy
        </button>
      </div>
    </header>
  )
}