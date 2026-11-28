import React from 'react';
import {
  Clock,
  MessageSquare,
  PhoneCall,
  FileText,
  Calendar,
  BarChart2,
  Headphones,
  Cpu
} from 'lucide-react';

export default function Sidebar({ activeTab = 'active-queue', setActiveTab }) {
  const navItems = [
    { id: 'active-queue', label: 'Active Queue', icon: Clock },
    { id: 'live-chats', label: 'Live Chats', icon: MessageSquare, badge: 8 },
    { id: 'callbacks', label: 'Callbacks', icon: PhoneCall },
    { id: 'insurance-verification', label: 'Insurance Verification', icon: FileText },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  ];

  return (
    <aside className="glow-sidebar">
      <div className="sidebar-top">
        {/* Brand Logo Header */}
        <div className="brand-header">
          <div className="brand-icon-box">
            <Headphones size={20} strokeWidth={2.5} />
          </div>
          <div className="brand-titles">
            <h1 className="brand-title">GLOW CONSOLE</h1>
            <p className="brand-subtitle">SPA & DENTAL INTAKE</p>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab && setActiveTab(item.id)}
                className={`nav-button ${isActive ? 'active' : ''}`}
              >
                <div className="nav-item-left">
                  <Icon size={16} className="nav-icon" />
                  <span>{item.label}</span>
                </div>
                {item.badge && <span className="badge-count">{item.badge}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Details */}
      <div className="sidebar-footer">
        <div className="agent-info">
          <span className="status-dot-green"></span>
          <span>
            Agent: <strong>Sarah Miller (Online)</strong>
          </span>
        </div>

        <div className="ai-engine-card">
          <Cpu size={15} />
          <span>AI Engine: Connected</span>
        </div>
      </div>
    </aside>
  );
}