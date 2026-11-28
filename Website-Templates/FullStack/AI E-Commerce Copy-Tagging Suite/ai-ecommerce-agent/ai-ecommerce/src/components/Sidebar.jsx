import React, { useState } from 'react';
import { 
  Home, 
  Folder, 
  Sparkles, 
  Tag, 
  RefreshCw, 
  Settings, 
  Menu, 
  X 
} from 'lucide-react';

const navItems = [
  { name: 'Store Overview', label: 'Store Overview', icon: Home },
  { name: 'Catalog & SKUs', label: 'Catalog & SKUs', icon: Folder },
  { name: 'AI Copy Studio', label: 'AI Copy Studio', icon: Sparkles },
  { name: 'Bulk Tagging', label: 'Bulk Tagging', icon: Tag },
  { name: 'Sync Queue', label: 'Sync Queue', icon: RefreshCw },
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
          <div className="brand-icon">
            <Sparkles size={18} color="#FFFFFF" />
          </div>
          <div className="brand-text-container">
            <h2 className="brand-title">Urban Thread</h2>
            <span className="brand-subtitle">AI SUITE</span>
          </div>
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} color="#FFFFFF" /> : <Menu size={20} color="#FFFFFF" />}
        </button>
      </div>

      {/* Backdrop for Mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

      {/* Main Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={18} color="#FFFFFF" />
          </div>
          <div className="brand-text-container">
            <h2 className="brand-title">Urban Thread</h2>
            <span className="brand-subtitle">AI SUITE</span>
          </div>
        </div>

        {/* Navigation Menu */}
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

        {/* User Profile Footer */}
        <div className="sidebar-bottom">
          <div className="user-profile-card">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
              alt="Marc Jacobs"
              className="user-avatar"
            />
            <div className="user-info">
              <span className="user-name">Marc Jacobs</span>
              <span className="user-role">Manager Account</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}