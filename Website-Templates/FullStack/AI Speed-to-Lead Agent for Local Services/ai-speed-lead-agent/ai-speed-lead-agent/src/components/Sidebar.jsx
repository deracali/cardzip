import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Users, 
  CreditCard, 
  Activity, 
  FileText, 
  Settings, 
  LogOut, 
  Cpu,
  Menu, 
  X 
} from 'lucide-react';


const navItems = [
  { name: 'Overview', label: 'Overview', icon: LayoutGrid },
  { name: 'Tenants', label: 'Tenants', icon: Users },
  { name: 'Costs', label: 'Costs', icon: CreditCard },
  { name: 'Queue', label: 'Queue', icon: Activity },
  { name: 'Logs', label: 'Logs', icon: FileText },
  { name: 'Billing', label: 'Billing', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (name) => {
    setActiveTab(name);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Bar Header */}
      <div className="mobile-header">
        <div className="compact-brand-logo">
          <Cpu size={20} className="text-amber-500" />
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Overlay for Mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

      {/* Vertical Icon Rail Sidebar */}
      <aside className={`compact-sidebar ${isOpen ? 'open' : ''}`}>
        {/* Top Logo Container */}
        <div className="sidebar-top">
          <div className="brand-badge">
            <Cpu size={22} className="brand-cpu-icon" />
          </div>
          <div className="sidebar-divider" />
        </div>

        {/* Navigation Items */}
        <nav className="nav-vertical-menu">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                className={`compact-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.name)}
              >
                <div className="nav-icon-wrapper">
                  <IconComponent size={18} />
                </div>
                <span className="compact-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Logout Item */}
        <div className="sidebar-bottom-action">
          <button className="compact-nav-item logout-btn" onClick={onLogout}>
            <div className="nav-icon-wrapper">
              <LogOut size={18} />
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}