import React, { useState } from 'react'

const navItems = [
  { name: 'Overview', icon: '🪟' },
  { name: 'Active Listings', icon: '📋' },
  { name: 'Social Studio', icon: '📢' },
  { name: 'Media Library', icon: '🖼️' },
  { name: 'Billing & Credits', icon: '💳' },
  { name: 'Settings', icon: '⚙️' },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSelect = (name) => {
    setActiveTab(name)
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="mobile-header">
        <div className="brand">
          <div className="logo-icon">🏠</div>
          <h2>RealtyAI Studio</h2>
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Backdrop for Mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}

      {/* Main Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="logo-icon">🏠</div>
          <h2>RealtyAI Studio</h2>
        </div>

        <nav className="nav-menu">
          {navItems.map((item) => {
            const isActive = activeTab === item.name
            return (
              <button
                key={item.name}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.name)}
              >
                <span className="icon">{item.icon}</span>
                <span className="label">{item.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="credits-card">
            <div className="credits-header">
              <span>Credits Remaining</span>
              <span className="credits-count">14/20</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '70%' }}></div>
            </div>
            <p className="credits-subtext">14/20 Listings Remaining</p>
          </div>

          <div className="user-profile">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80"
              alt="Sarah Mitchell"
              className="avatar"
            />
            <div className="user-info">
              <span className="user-name">Sarah Mitchell</span>
              <span className="user-role">Premier Agent</span>
            </div>
            <span className="chevron">^</span>
          </div>
        </div>
      </aside>
    </>
  )
}