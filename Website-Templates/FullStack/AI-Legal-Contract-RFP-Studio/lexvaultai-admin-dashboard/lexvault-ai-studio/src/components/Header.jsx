import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';


export default function Header({ 
  title = 'Admin Dashboard', 
  systemStatus = 'All Systems Operational' 
}) {
  return (
    <header className="lex-header">
      {/* Left: Title & System Status */}
      <div className="lex-header-left">
        <h1 className="lex-header-title">{title}</h1>
        <div className="lex-status-pill">
          <span className="lex-status-dot"></span>
          <span>{systemStatus}</span>
        </div>
      </div>

      {/* Right: Actions & Profile Toolbar */}
      <div className="lex-header-right">
        {/* Secondary Uptime Pill */}
        <div className="lex-status-pill uptime-pill">
          <span className="lex-status-dot"></span>
          <span>99.8% uptime</span>
        </div>

        {/* Notification Button */}
        <button className="lex-notification-btn" aria-label="Notifications">
          <Bell size={16} />
        </button>

        {/* User Profile Card */}
        <div className="lex-profile-card">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
            alt="Sarah Chen"
            className="lex-profile-avatar"
          />
          <div className="lex-profile-info">
            <span className="lex-profile-name">Sarah Chen</span>
            <span className="lex-profile-role">Platform Admin</span>
          </div>
          <ChevronDown size={14} className="lex-profile-chevron" />
        </div>
      </div>
    </header>
  );
}