import React from 'react'

export default function Header() {
  return (
    <header className="top-header">
      <div className="dropdown-selector">
        <span className="building-icon">🏛️</span>
        <span className="group-name">Mitchell Realty Group</span>
        <span className="arrow-icon">∨</span>
      </div>

      <div className="header-actions">
        <button className="btn-create-listing">
          <span className="plus-symbol">+</span> Create New Listing
        </button>
        <button className="btn-notification" aria-label="Notifications">
          <span className="bell-icon">🔔</span>
          <span className="notification-dot"></span>
        </button>
      </div>
    </header>
  )
}