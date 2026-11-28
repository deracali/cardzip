import React, { useState } from 'react'
import {
  ChevronsLeft,
  Plus,
  MoreVertical,
  Menu,
  X
} from 'lucide-react'


const agentRoster = [
  {
    name: 'Objection Detector AI',
    version: 'v2.4',
    status: 'Active',
    accuracy: '98.4%',
    tab: 'Objection Detector AI',
    color: 'emerald'
  },
  {
    name: 'Action Item Extractor',
    version: 'v1.8',
    status: 'Active',
    accuracy: '94.1%',
    tab: 'Action Item Extractor',
    color: 'emerald'
  },
  {
    name: 'CRM Follow-up Synth',
    version: 'v1.2',
    status: 'Pending',
    accuracy: '91.8%',
    tab: 'CRM Follow-up Synth',
    color: 'amber'
  },
  {
    name: 'Talk-Listen Monitor',
    version: 'v0.9',
    status: 'Offline',
    accuracy: '88.3%',
    tab: 'Talk-Listen Monitor',
    color: 'zinc'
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
      {/* Mobile Top Header */}
      <div className="mobile-sidebar-header">
        <div className="brand-group">
          <div className="brand-icon">S</div>
          <div>
            <h2 className="brand-title">SalesPulse AI</h2>
            <span className="brand-subtitle">Agent Studio</span>
          </div>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="icon-btn"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="sidebar-backdrop"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Main Sidebar */}
      <aside className={`studio-sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand Section */}
        <div className="sidebar-brand-row">
          <div className="brand-group">
            <div className="brand-icon">S</div>
            <div>
              <h2 className="brand-title">SalesPulse AI</h2>
              <span className="brand-subtitle">Agent Studio</span>
            </div>
          </div>
          <button className="icon-btn">
            <ChevronsLeft size={16} />
          </button>
        </div>

        {/* Section Title */}
        <div className="sidebar-section-header">
          <span>AGENT ROSTER</span>
          <button className="icon-btn-sm">
            <Plus size={14} />
          </button>
        </div>

        {/* Roster Navigation */}
        <nav className="agent-nav-list">
          {agentRoster.map((agent) => {
            const isActive = activeTab === agent.tab
            return (
              <button
                key={agent.name}
                onClick={() => handleSelect(agent.tab)}
                className={`agent-card ${isActive ? 'active' : ''}`}
              >
                <div className="agent-card-top">
                  <div className="agent-name-group">
                    <span className={`status-dot dot-${agent.color}`} />
                    <span className="agent-name">{agent.name}</span>
                  </div>
                  {isActive && (
                    <span className="accuracy-text-active">{agent.accuracy}</span>
                  )}
                </div>

                <div className="agent-card-bottom">
                  <span>{agent.version} • {agent.status}</span>
                  {!isActive && <span>{agent.accuracy}</span>}
                </div>
              </button>
            )
          })}
        </nav>

        {/* Footer Metrics Panel */}
        <div className="sidebar-footer-panel">
          <div className="sidebar-section-header px-0">SYSTEM STATUS</div>

          <div className="metrics-card">
            {/* Token Burn */}
            <div className="metric-group">
              <div className="metric-header">
                <span className="metric-label">Token burn</span>
                <span className="metric-value-cyan">1.28M</span>
              </div>
              <div className="multi-progress-bar">
                <div className="bar-segment seg-cyan" style={{ width: '62%' }} />
                <div className="bar-segment seg-emerald" style={{ width: '23%' }} />
                <div className="bar-segment seg-amber" style={{ width: '15%' }} />
              </div>
              <div className="metric-subtext">
                <span>62% inference</span>
                <span>live</span>
              </div>
            </div>

            {/* Latency Bar Chart */}
            <div className="metric-group">
              <div className="metric-header">
                <span className="metric-label">API latency</span>
                <span className="metric-value-light">640ms avg</span>
              </div>
              <div className="bar-chart-container">
                {[35, 45, 30, 50, 40, 60, 45, 55, 38, 90].map((height, i) => (
                  <div
                    key={i}
                    style={{ height: `${height}%` }}
                    className={`chart-bar ${i === 9 ? 'highlight' : ''}`}
                  />
                ))}
              </div>
            </div>

            {/* Compliance Badge */}
            <div className="compliance-row">
              <div className="compliance-tag">
                <span className="status-dot dot-emerald" />
                <span>SOC2 Compliant</span>
              </div>
              <span className="subtext-muted">guardrails on</span>
            </div>
          </div>

          {/* User Profile */}
          <div className="user-profile-card">
            <div className="user-profile-left">
              <div className="user-avatar">MK</div>
              <div className="user-details">
                <div className="user-name">Maya Chen</div>
                <div className="user-role">Prompt Engineer</div>
              </div>
            </div>
            <button className="icon-btn-sm">
              <MoreVertical size={14} />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}