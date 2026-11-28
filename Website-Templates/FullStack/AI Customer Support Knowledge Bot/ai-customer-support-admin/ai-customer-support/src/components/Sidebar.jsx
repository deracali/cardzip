import React, { useState } from 'react'
import {
  LayoutDashboard,
  Users,
  Cpu,
  CreditCard,
  Activity,
  Settings,
  ShieldCheck,
  Zap,
  Menu,
  X,
  ChevronUp,
} from 'lucide-react'

const navItems = [
  { name: 'Dashboard Metrics', tab: 'Overview', icon: LayoutDashboard },
  { name: 'Users & Subscriptions', tab: 'Users & Subscriptions', icon: Users },
  { name: 'AI Model Logs', tab: 'AI Model Logs', icon: Cpu },
  { name: 'Revenue & Stripe', tab: 'Revenue & Stripe', icon: CreditCard },
  { name: 'System Health', tab: 'System Health', icon: Activity },
  { name: 'Settings', tab: 'Settings', icon: Settings },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSelect = (tabName) => {
    setActiveTab(tabName)
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="mobile-header">
        <div className="brand">
          <div className="logo-icon admin-accent">
            <ShieldCheck size={18} className="text-emerald-400" />
          </div>
          <div className="brand-text">
            <h2>RealtyAI</h2>
            <span className="admin-badge">ADMIN</span>
          </div>
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />
      )}

      {/* Admin Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Admin Logo Header */}
        <div className="brand">
          <div className="logo-icon admin-accent">
            <ShieldCheck size={20} />
          </div>
          <div className="brand-text">
            <h2>RealtyAI Studio</h2>
            <span className="admin-badge">ADMIN CONSOLE</span>
          </div>
        </div>

        {/* Real-time System Status Badge */}
        <div className="system-status-pill">
          <span className="status-dot"></span>
          <span className="status-text">Gemini APIs 100% Operational</span>
        </div>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <div className="nav-group-label">Core Management</div>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.tab
            return (
              <button
                key={item.name}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.tab)}
              >
                <Icon size={18} className="icon" />
                <span className="label">{item.name}</span>
              </button>
            )
          })}
        </nav>

        {/* Admin Sidebar Bottom Section */}
        <div className="sidebar-bottom">
          <div className="credits-card admin-usage-card">
            <div className="credits-header">
              <span className="flex items-center gap-1">
                <Zap size={13} className="text-emerald-400" /> Gemini API Cost
              </span>
              <span className="credits-count text-emerald-400">$18.42</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '24%' }}></div>
            </div>
            <p className="credits-subtext">24% of $75.00 monthly quota</p>
          </div>

          <div className="user-profile">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
              alt="Admin Superuser"
              className="avatar"
            />
            <div className="user-info">
              <span className="user-name">Alex Vance</span>
              <span className="user-role text-emerald-400">Super Admin</span>
            </div>
            <ChevronUp size={16} className="chevron" />
          </div>
        </div>
      </aside>
    </>
  )
}