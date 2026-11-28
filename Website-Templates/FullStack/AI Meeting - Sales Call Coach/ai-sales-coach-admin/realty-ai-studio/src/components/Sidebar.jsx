import React, { useState } from 'react';


const navItems = [
  { id: 'dashboard', name: 'Dashboard', icon: 'grid', badge: null },
  { id: 'ai', name: 'AI Models & Prompt Rules', icon: 'sparkles', badge: null },
  { id: 'integrations', name: 'Integrations & Webhooks', icon: 'extension', badge: '4' },
  { id: 'audit', name: 'Audit Logs & Compliance', icon: 'shield', badge: null },
  { id: 'billing', name: 'Billing & Infrastructure', icon: 'receipt', badge: null },
];

export default function Sidebar({ activeTab = 'Dashboard', setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (name) => {
    if (setActiveTab) setActiveTab(name);
    setIsOpen(false);
  };

  const renderSvgIcon = (iconName) => {
    switch (iconName) {
      case 'grid':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
        );
      case 'call':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        );
      case 'people':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case 'sparkles':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" />
          </svg>
        );
      case 'extension':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
        );
      case 'shield':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        );
      case 'receipt':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="sidebar-wrapper">
      {/* Mobile Header */}
      <header className="mobile-header">
        <div className="brand">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div className="brand-text">
            <h2 className="brand-title">SalesPulse AI</h2>
            <span className="brand-subtitle">Meeting Coach</span>
          </div>
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </header>

      {/* Mobile Backdrop */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}

      {/* Sidebar Container */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-content">
          {/* Brand Header */}
          <div className="brand-container">
            <div className="brand">
              <div className="logo-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <div className="brand-text">
                <h2 className="brand-title">SalesPulse AI</h2>
                <span className="brand-subtitle">Meeting Coach</span>
              </div>
            </div>
          </div>

          {/* Workspace Switcher */}
          <button className="workspace-card">
            <div className="workspace-avatar">
              <span>A</span>
            </div>
            <div className="workspace-info">
              <span className="workspace-title">Acme Corp</span>
              <span className="workspace-tier">Enterprise Tier</span>
            </div>
            <svg className="swap-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>

          {/* Nav List */}
          <nav className="nav-menu">
            {navItems.map((item) => {
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.id}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelect(item.name)}
                >
                  <div className="nav-left">
                    <span className="nav-icon">{renderSvgIcon(item.icon)}</span>
                    <span className="nav-label">{item.name}</span>
                  </div>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </button>
              );
            })}
          </nav>

          {/* Footer Area */}
          <div className="sidebar-bottom">
            {/* System Status Indicator */}
            <div className="status-card">
              <div className="status-header">
                <span className="status-dot"></span>
                <span className="status-title">All Systems Operational</span>
              </div>
              <span className="status-subtext">42ms latency</span>
            </div>

            {/* Profile Bar */}
            <div className="user-profile">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Marcus Chen"
                className="avatar"
              />
              <div className="user-info">
                <span className="user-name">Marcus Chen</span>
                <span className="user-role">Workspace Admin</span>
              </div>
              <button className="menu-btn" aria-label="User Options">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="5" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="12" cy="19" r="2" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}