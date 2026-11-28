import React from 'react'
import {
  LayoutGrid,
  Users,
  CircleDollarSign,
  ListOrdered,
  FileText,
  CreditCard,
  Unplug,
  Settings2,
} from 'lucide-react'


const navItems = [
  { name: 'OVERVIEW', tab: 'Overview', icon: LayoutGrid },
  { name: 'TENANTS', tab: 'Tenants', icon: Users },
  { name: 'COSTS', tab: 'Costs', icon: CircleDollarSign },
  { name: 'QUEUE', tab: 'Queue', icon: ListOrdered },
  { name: 'LOGS', tab: 'Logs', icon: FileText },
  { name: 'BILLING', tab: 'Billing', icon: CreditCard },
]

export default function Sidebar({ activeTab = 'Overview', setActiveTab }) {
  return (
    <aside className="nav-rail">
      {/* Top Logo Badge */}
      <div className="top-badge-container">
        <div className="top-amber-badge">
          <Unplug size={24} className="amber-icon" />
        </div>
      </div>

      {/* Main Vertical Nav Items */}
      <nav className="nav-menu">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.tab

          return (
            <button
              key={item.name}
              onClick={() => setActiveTab && setActiveTab(item.tab)}
              className={`nav-button ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} className="nav-icon" />
              <span className="nav-label">{item.name}</span>
            </button>
          )
        })}
      </nav>

      {/* Bottom Settings & Status */}
      <div className="bottom-controls">
        <button className="settings-btn">
          <Settings2 size={20} />
        </button>
        <div className="divider-line" />
        <div className="status-indicator">
          <span className="green-status-dot" />
        </div>
      </div>
    </aside>
  )
}