import React, { useState } from 'react'
import {
  Zap,
  LayoutGrid,
  FileText,
  Shield,
  FileCheck,
  Settings,
  HardDrive,
  FileCode,
  Video,
  Plus,
  Menu,
  X,
} from 'lucide-react'

const workspaceNavItems = [
  { name: 'Dashboard', tab: 'Dashboard', icon: LayoutGrid },
  { name: 'Document Manager', tab: 'Document Manager', icon: FileText },
  { name: 'Access Controls', tab: 'Access Controls', icon: Shield },
  { name: 'Audit Logs', tab: 'Audit Logs', icon: FileCheck },
  { name: 'Settings', tab: 'Settings', icon: Settings },
]

const connectedSources = [
  { name: 'Google Drive', icon: HardDrive, statusClass: 'status-emerald' },
  { name: 'Notion', icon: FileCode, statusClass: 'status-slate' },
  { name: 'Loom', icon: Video, statusClass: 'status-pink' },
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
          <div className="logo-icon">
            <Zap size={18} fill="currentColor" />
          </div>
          <div className="brand-text">
            <h2>OnboardPulse AI</h2>
            <span>Knowledge Admin</span>
          </div>
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />
      )}

      {/* Main Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Header / Brand */}
        <div className="brand">
          <div className="logo-icon">
            <Zap size={20} fill="currentColor" />
          </div>
          <div className="brand-text">
            <h2>OnboardPulse AI</h2>
            <span>Knowledge Admin</span>
          </div>
        </div>

        {/* Workspace Navigation */}
        <nav className="nav-menu">
          <div className="nav-group-label">Workspace</div>

          {workspaceNavItems.map((item) => {
            const Icon = item.icon
            const isActive =
              activeTab === item.tab ||
              (activeTab === 'Overview' && item.tab === 'Dashboard')
            return (
              <button
                key={item.name}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.tab)}
              >
                <div className="nav-item-content">
                  <Icon size={18} className="nav-icon" />
                  <span className="nav-label">{item.name}</span>
                </div>
                {isActive && <span className="active-dot"></span>}
              </button>
            )
          })}
        </nav>

        {/* Flex-based Connected Sources Section */}
        <div className="connected-sources-section">
          <div className="section-header">
            <span className="section-title">Connected Sources</span>
            <span className="live-pill">4 live</span>
          </div>

          <div className="sources-list">
            {connectedSources.map((source) => {
              const SourceIcon = source.icon
              return (
                <div key={source.name} className="source-item">
                  <div className="source-item-content">
                    <SourceIcon size={17} className="source-icon" />
                    <span className="source-name">{source.name}</span>
                  </div>
                  <span className={`status-dot ${source.statusClass}`}></span>
                </div>
              )
            })}

            {/* Add Connector Button */}
            <button className="btn-add-connector">
              <Plus size={16} className="add-icon" />
              <span>Add connector</span>
            </button>
          </div>
        </div>

        {/* System Health Bottom Card */}
        <div className="sidebar-bottom">
          <div className="system-health-card">
            <div className="health-header">
              <span className="status-dot status-emerald"></span>
              <span className="health-title">System Healthy</span>
            </div>

            <p className="health-subtext">
              142 Docs Synced • Vector Index Healthy
            </p>

            {/* Progress Bar */}
            <div className="progress-bar-track">
              <div className="progress-fill emerald" style={{ width: '85%' }}></div>
              <div className="progress-fill amber" style={{ width: '15%' }}></div>
            </div>

            {/* Sub-label indicators */}
            <div className="health-footer">
              <span>Index 98.4%</span>
              <span>us-east-1</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}