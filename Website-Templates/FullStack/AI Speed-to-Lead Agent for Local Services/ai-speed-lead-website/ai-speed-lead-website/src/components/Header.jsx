import React from 'react'
import { Zap, Phone } from 'lucide-react'


export default function Header() {
  return (
    <header className="header-main-card">
      <div className="brand-badge">
        <div className="brand-icon-box">
          <Zap size={14} className="brand-icon" />
        </div>
        <span className="brand-title">
          <strong>APEX</strong> HVAC & PLUMBING
        </span>
      </div>

      <div className="emergency-contact">
        <Phone size={13} className="phone-icon" />
        <span className="emergency-text">
          EMERGENCY HOTLINE: (800) 555-APEX
        </span>
      </div>
    </header>
  )
}