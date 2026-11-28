import React from 'react'
import {
  LayoutGrid,
  Banknote,
  Cpu,
  ListOrdered,
  Users,
  CreditCard
} from 'lucide-react'

const navItems = [
  { name: 'Dashboard', tab: 'Dashboard', icon: LayoutGrid },
  { name: 'SaaS Revenue', tab: 'SaaS Revenue', icon: Banknote },
  { name: 'Vision & LLM Usage', tab: 'Vision & LLM Usage', icon: Cpu },
  { name: 'Shopify API Queue', tab: 'Shopify API Queue', icon: ListOrdered },
  { name: 'Tenants', tab: 'Tenants', icon: Users },
  { name: 'Billing', tab: 'Billing', icon: CreditCard },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="lex-sidebar">
      {/* Brand Header */}
      <div className="lex-brand">
        <div className="lex-logo-box">
          <span className="lex-logo-text">AI</span>
        </div>
        <div className="lex-brand-details">
          <span className="lex-brand-title">CopySuite</span>
          <span className="lex-brand-subtitle">CORE ADMIN</span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="lex-nav">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.tab
          return (
            <button
              key={item.name}
              className={`lex-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.tab)}
            >
              <Icon size={16} className="lex-nav-icon" />
              <span className="lex-nav-label">{item.name}</span>
            </button>
          )
        })}
      </nav>

      {/* Bottom Status Card */}
      <div className="lex-bottom-card">
        <div className="lex-status-header">
          <span className="lex-status-dot" />
          <span className="lex-status-title">PRODUCTION MODE</span>
        </div>
        <div className="lex-status-sub">Region: us-east-1 (AWS)</div>
      </div>
    </aside>
  )
}