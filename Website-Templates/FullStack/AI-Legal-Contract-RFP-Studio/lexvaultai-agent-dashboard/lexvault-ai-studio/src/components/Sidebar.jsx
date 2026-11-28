import React, { useState } from 'react';
import { 
  LayoutGrid, 
  FileText, 
  Database, 
  ClipboardCheck, 
  History, 
  Settings,
  Menu,
  X
} from 'lucide-react';

const navItems = [
  { name: 'Overview', label: 'Dashboard', icon: LayoutGrid },
  { name: 'Active RFPs', label: 'Active RFPs', icon: FileText },
  { name: 'Knowledge Vault', label: 'Knowledge Vault', icon: Database },
  { name: 'Review & Approvals', label: 'Review & Approvals', icon: ClipboardCheck },
  { name: 'Export History', label: 'Export History', icon: History },
  { name: 'Settings', label: 'Settings', icon: Settings }
];

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (name) => {
    setActiveTab(name);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="mobile-header">
        <div className="brand">
          <div className="logo-icon">🎯</div>
          <h2>LexVault<span className="brand-accent"> AI</span></h2>
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Backdrop for Mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

      {/* Main Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="logo-badge">
            <div className="logo-inner-dot" />
          </div>
          <h2 className="brand-text">
            LexVault <span className="brand-highlight">AI</span>
          </h2>
        </div>

        <nav className="nav-menu">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.name)}
              >
                <IconComponent className="nav-icon" size={18} />
                <span className="label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-profile-card">
            <div className="avatar-circle">
              <span>JM</span>
            </div>
            <div className="user-info">
              <span className="user-name">Jane Miller</span>
              <span className="user-role">Senior Counsel</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}