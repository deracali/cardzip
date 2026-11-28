import React from 'react'
import { Zap } from 'lucide-react'



export default function FooterSection() {
  return (
    <footer className="footer-container">
      <div className="footer-top">
        <div className="footer-brand">
          <h3 className="footer-brand-name">APEX HVAC &amp; PLUMBING</h3>
          <p className="footer-meta">License #HVC-99120 • Licensed, Bonded &amp; Fully Insured.</p>
        </div>

        <div className="footer-contact">
          <div className="footer-line">Emergency Line: (800) 555-APEX</div>
          <div className="footer-meta">Serving all Metro Areas • 24/7/365 Available</div>
        </div>
      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <p className="copyright-text">
          © 2026 Apex HVAC &amp; Plumbing. All rights reserved. Powered by Apex Instant Dispatch AI.
        </p>

        {/* Floating Action Button */}
        <button className="chat-widget-btn">
          <span className="widget-online-dot" />
          <Zap size={13} className="widget-icon" />
          <span>Chat with Instant Dispatch</span>
        </button>
      </div>
    </footer>
  )
}