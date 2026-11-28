import React from 'react';
import {
  LayoutDashboard,
  Cpu,
  Layers,
  ShieldCheck,
  FileText,
  CreditCard,
  Zap,
} from 'lucide-react';


const navItems = [
  { name: 'Overview', tab: 'Overview', icon: LayoutDashboard },
  { name: 'SaaS Metrics', tab: 'SaaS Metrics', icon: Layers },
  { name: 'AI & Tokens', tab: 'AI & Tokens', icon: Cpu },
  { name: 'Vault Health', tab: 'Vault Health', icon: ShieldCheck },
  { name: 'Audit Logs', tab: 'Audit Logs', icon: FileText },
  { name: 'Billing', tab: 'Billing', icon: CreditCard },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="lex-sidebar">
      {/* Brand Header */}
      <div className="lex-brand">
        <div className="lex-logo-box">
          <Zap size={14} className="lex-logo-icon" fill="#38BDF8" />
        </div>
        <span className="lex-brand-title">LexVault AI</span>
      </div>

      {/* Navigation List */}
      <nav className="lex-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.tab;
          return (
            <button
              key={item.name}
              className={`lex-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.tab)}
            >
              <Icon size={16} className="lex-nav-icon" />
              <span className="lex-nav-label">{item.name}</span>
              {isActive && <div className="lex-active-indicator" />}
            </button>
          );
        })}
      </nav>

      {/* Bottom Status Card */}
      <div className="lex-bottom-card">
        <div className="lex-status-title">Platform v2.4.0</div>
        <div className="lex-status-sub">All legal pipelines operational</div>
      </div>
    </aside>
  );
}