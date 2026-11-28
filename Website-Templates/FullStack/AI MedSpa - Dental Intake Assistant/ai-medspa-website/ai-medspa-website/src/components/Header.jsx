import React from 'react'
import { Sparkles, Phone } from 'lucide-react'

export default function Header({ currentTab, onSelectTab, onBookVisit }) {
  return (
    <header className="top-header">
      {/* Left Section: Brand Logo */}
      <div 
        className="header-left" 
        onClick={() => onSelectTab('ai-portal')} 
        style={{ cursor: 'pointer' }}
      >
        <div className="logo-container">
          <div className="logo-icon-bg">
            <Sparkles size={18} className="logo-icon" />
          </div>
          <div className="logo-text">
            <span className="brand-name">GLOW</span>
            <span className="brand-subtext">MEDSPA & DENTAL</span>
          </div>
        </div>
      </div>

      {/* Center Section: Navigation Links */}
      <nav className="header-center">
        <button
          type="button"
          className={`nav-link ${currentTab === 'services' ? 'active' : ''}`}
          onClick={() => onSelectTab('services')}
        >
          Services
        </button>

        <button
          type="button"
          className={`nav-link ${currentTab === 'approach' ? 'active' : ''}`}
          onClick={() => onSelectTab('approach')}
        >
          Our Approach
        </button>

        <button
          type="button"
          className={`nav-link ${currentTab === 'ai-portal' ? 'active' : ''}`}
          onClick={() => onSelectTab('ai-portal')}
        >
          AI Care Portal
        </button>

        <button
          type="button"
          className={`nav-link ${currentTab === 'about' ? 'active' : ''}`}
          onClick={() => onSelectTab('about')}
        >
          About Us
        </button>

        <button
          type="button"
          className={`nav-link ${currentTab === 'reviews' ? 'active' : ''}`}
          onClick={() => onSelectTab('reviews')}
        >
          Reviews
        </button>
      </nav>

      {/* Right Section: Call CTA & Book Button */}
      <div className="header-right">
        <a href="tel:8004569669" className="phone-link">
          <Phone size={14} className="phone-icon" />
          <span>Call (800) GLOW-NOW</span>
        </a>

        <button 
          className="book-visit-btn" 
          onClick={onBookVisit}
        >
          Book Visit
        </button>
      </div>
    </header>
  )
}