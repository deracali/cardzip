import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'


export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Brand Column */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-sparkle">✦</span>
            <span className="logo-text">GLOW</span>
          </div>
          <p className="brand-desc">
            Reimagining clinical dental care and aesthetic spa restoration through intelligent intake and micro-invasive precision.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="col-title">Navigation</h4>
          <ul>
            <li><a href="#services">Services</a></li>
            <li><a href="#approach">Our Approach</a></li>
            <li><a href="#portal">AI Care Portal</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#reviews">Reviews</a></li>
          </ul>
        </div>

        {/* Treatments */}
        <div className="footer-col">
          <h4 className="col-title">Treatments</h4>
          <ul>
            <li><a href="#cosmetic">Cosmetic Dentistry</a></li>
            <li><a href="#botox">Botox & Fillers</a></li>
            <li><a href="#whitening">Teeth Whitening</a></li>
            <li><a href="#invisalign">Invisalign</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col contact-col">
          <h4 className="col-title">Contact</h4>
          <div className="contact-item">
            <MapPin size={14} />
            <span>450 Beverly Hills Dr, CA 90210</span>
          </div>
          <div className="contact-item">
            <Phone size={14} />
            <span>1-800-GLOW-SPA</span>
          </div>
          <div className="contact-item">
            <Mail size={14} />
            <span>care@glowmedspa.com</span>
          </div>
          <div className="contact-item">
            <Clock size={14} />
            <span>Mon - Sat: 8:00 AM - 7:00 PM</span>
          </div>
        </div>
      </div>

      {/* Sub-Footer */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Glow MedSpa & Dental. All rights reserved.</p>
        <div className="legal-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#hipaa">HIPAA Compliance</a>
        </div>
      </div>
    </footer>
  )
}