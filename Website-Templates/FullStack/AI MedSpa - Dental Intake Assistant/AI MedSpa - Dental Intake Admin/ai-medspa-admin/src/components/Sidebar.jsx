import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Sparkles, 
  Calendar, 
  Users, 
  Layers, 
  BarChart3, 
  Settings, 
  Sparkle,
  Menu, 
  X 
} from 'lucide-react';


const navItems = [
  { name: 'overview', label: 'Overview', icon: LayoutGrid },
  { name: 'ai-triage', label: 'AI Triage', icon: Sparkles, badge: 12 },
  { name: 'schedule', label: 'Schedule', icon: Calendar },
  { name: 'patients', label: 'Patients', icon: Users },
  { name: 'services', label: 'Services', icon: Layers },
  { name: 'analytics', label: 'Analytics', icon: BarChart3 },
  { name: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab = 'overview', setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (name) => {
    if (setActiveTab) setActiveTab(name);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Bar Header */}
      <div className="admin-mobile-header">
        <div className="brand-logo-container">
          <div className="brand-icon-box">
            <Sparkle size={18} className="brand-sparkle-icon" />
          </div>
          <div className="brand-text-block">
            <span className="brand-title">GLOW MEDSPA</span>
            <span className="brand-subtitle">ADMIN PORTAL</span>
          </div>
        </div>
        <button className="mobile-hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Overlay for Mobile */}
      {isOpen && <div className="admin-sidebar-overlay" onClick={() => setIsOpen(false)} />}

      {/* Sidebar Container */}
      <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-brand-header">
          <div className="brand-icon-box">
            <Sparkle size={20} className="brand-sparkle-icon" />
          </div>
          <div className="brand-text-block">
            <h2 className="brand-title">GLOW MEDSPA</h2>
            <span className="brand-subtitle">ADMIN PORTAL</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="sidebar-nav-list">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                type="button"
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.name)}
              >
                <div className="nav-item-content">
                  <IconComponent size={18} className="nav-item-icon" />
                  <span className="nav-item-label">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="nav-item-badge">{item.badge}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile & Engine Status Footer */}
        <div className="sidebar-footer">
          <div className="user-profile-card">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop" 
              alt="Dr. Elena Rostova" 
              className="user-avatar"
            />
            <div className="user-info">
              <h4 className="user-name">Dr. Elena Rostova</h4>
              <p className="user-role">Lead Aesthetician</p>
            </div>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            <span className="status-text">
              AI Engine: <strong className="status-online">Online</strong>
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}