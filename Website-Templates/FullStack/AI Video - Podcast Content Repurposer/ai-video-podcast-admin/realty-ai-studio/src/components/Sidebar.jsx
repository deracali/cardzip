import React, { useState } from 'react'
import {
  LayoutDashboard,
  Building2,
  Server,
  Cpu,
  FileText,
  CreditCard,
  Settings,
  HelpCircle,
  Key,
  Layers,
  ChevronDown,
  ChevronsLeft,
  Menu,
  X,
  Zap
} from 'lucide-react'

const navGroups = [
  {
    group: 'MANAGE',
    items: [
      { name: 'Overview', tab: 'Overview', icon: LayoutDashboard },
      { name: 'Tenant Management', tab: 'Tenant Management', icon: Building2, badge: '1.2k' },
      { name: 'Creator Management', tab: 'Creator Management', icon: Building2 },
      { name: 'Processing Queue', tab: 'Processing Queue', icon: Server },
      { name: 'Content Review', tab: 'Content Review', icon: FileText, badge: '3' },
      { name: 'Infrastructure & Usage', tab: 'Infrastructure & Usage', icon: Server },
      { name: 'Usage & Billing', tab: 'Usage & Billing', icon: CreditCard },
      { name: 'Model Registry', tab: 'Model Registry', icon: Cpu },
      { name: 'AI Models & Prompts', tab: 'AI Models & Prompts', icon: Cpu, badge: '3' },
      { name: 'Audit Logs', tab: 'Audit Logs', icon: FileText },
      { name: 'Billing & Revenue', tab: 'Billing & Revenue', icon: CreditCard },
      { name: 'Settings', tab: 'Settings', icon: Settings },
    ]
  },
  {
    group: 'SYSTEM',
    items: [
      // FIXED: Updated tab value to 'Runbooks' to match App.jsx route switch
      { name: 'Support Runbooks', tab: 'Runbooks', icon: HelpCircle },
      { name: 'API Keys', tab: 'API Keys', icon: Key },
      { name: 'Integrations', tab: 'Integrations', icon: Layers },
      { name: 'Audit Log', tab: 'Audit Log', icon: FileText },
      { name: 'Platform Settings', tab: 'Platform Settings', icon: Settings },
    ]
  }
]

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSelect = (tabName) => {
    setActiveTab(tabName)
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile Top Navigation Header */}
      <div className="mobile-header">
        <div className="brand-header-left">
          <div className="brand-logo-box">
            <Layers size={18} className="brand-logo-icon" />
          </div>
          <div className="brand-info">
            <h2 className="brand-title">RemixAI</h2>
            <span className="brand-subtitle">Admin Console</span>
          </div>
        </div>
        <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />
      )}

      {/* Main Admin Sidebar */}
      <aside className={`sidebar-container ${isOpen ? 'open' : ''}`}>
        {/* Brand Section */}
        <div className="brand-section">
          <div className="brand-header-left">
            <div className="brand-logo-box">
              <Layers size={20} className="brand-logo-icon" />
            </div>
            <div className="brand-info">
              <h2 className="brand-title">RemixAI</h2>
              <span className="brand-subtitle">Admin Console</span>
            </div>
          </div>
          <button className="collapse-btn" aria-label="Collapse Sidebar">
            <ChevronsLeft size={14} />
          </button>
        </div>

        {/* Environment Status Dropdown */}
        <div className="env-selector">
          <div className="env-info">
            <span className="env-status-dot"></span>
            <div className="env-text-group">
              <span className="env-name">Production</span>
              <span className="env-details">us-east-1 · 8 nodes</span>
            </div>
          </div>
          <ChevronDown size={14} className="chevron-icon" />
        </div>

        {/* Navigation Grouped Lists */}
        <nav className="sidebar-nav">
          {navGroups.map((group) => (
            <div key={group.group} className="nav-group">
              <div className="nav-group-title">{group.group}</div>
              {group.items.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.tab
                return (
                  <button
                    key={item.name}
                    className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelect(item.tab)}
                  >
                    <div className="nav-item-left">
                      <Icon size={16} className="nav-icon" />
                      <span className="nav-label">{item.name}</span>
                    </div>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                    {isActive && <span className="active-indicator-dot"></span>}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Bottom GPU Status Card */}
        <div className="sidebar-bottom-section">
          <div className="gpu-card">
            <div className="gpu-header">
              <span className="gpu-title">GPU Cluster</span>
              <span className="gpu-load text-emerald">82% load</span>
            </div>
            <div className="gpu-progress-bar">
              <div className="gpu-progress-fill orange-fill" style={{ width: '68%' }}></div>
              <div className="gpu-progress-fill blue-fill" style={{ width: '14%' }}></div>
            </div>
            <div className="gpu-specs">
              <Zap size={11} className="gpu-icon" />
              <span>A100 ×24 · H100 ×8</span>
            </div>
            <button className="metrics-btn">Open Live Metrics</button>
          </div>
        </div>
      </aside>
    </>
  )
}