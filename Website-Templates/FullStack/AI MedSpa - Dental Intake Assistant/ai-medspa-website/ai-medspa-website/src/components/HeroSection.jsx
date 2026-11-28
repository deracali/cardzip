import React from 'react'
import { Sparkles, Bot, Star, ShieldCheck } from 'lucide-react'


export default function HeroSection({ onChatClick, onExploreClick }) {
  return (
    <section className="hero-container">
      {/* Left Column: Content */}
      <div className="hero-content">
        {/* Badge */}
        <div className="hero-badge">
          <Sparkles className="badge-icon" size={13} />
          <span>NEXT-GEN CLINICAL EXCELLENCE</span>
        </div>

        {/* Headline */}
        <h1 className="hero-title">
          Clinical luxury, <span className="highlight-text">reimagined</span> with intelligent care
        </h1>

        {/* Subtitle / Paragraph */}
        <p className="hero-description">
          Experience Glow MedSpa & Dental. Our AI-powered digital intake maps
          your treatment plan instantly, pairing medical rigor with luxury aesthetic
          restoration.
        </p>

        {/* Call to Action Buttons */}
        <div className="hero-cta-group">
          <button className="btn-primary" onClick={onChatClick}>
            <Bot size={18} />
            <span>Chat with AI Intake</span>
          </button>

          <button className="btn-secondary" onClick={onExploreClick}>
            Explore Treatments
          </button>
        </div>

        {/* Metrics & Reviews Footer */}
        <div className="hero-stats-row">
          <div className="stat-item">
            <span className="stat-number">99.4%</span>
            <span className="stat-label">Accurate AI Triage</span>
          </div>

          <div className="stat-divider" />

          <div className="reviews-item">
            <div className="star-rating">
              {[...Array(5)].map((_, index) => (
                <Star key={index} size={14} className="star-icon" fill="#EAA122" />
              ))}
            </div>
            <span className="reviews-label">4,800+ Verified Patient Reviews</span>
          </div>
        </div>
      </div>

      {/* Right Column: Hero Image with Floating Glass Badge */}
      <div className="hero-image-wrapper">
        <div className="image-card">
          {/* Floating Glass Pill Badge on Top Left of Image */}
          <div className="floating-badge">
            <ShieldCheck size={14} className="floating-badge-icon" />
            <span>Board-Certified Medical Staff</span>
          </div>

          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"
            alt="Lumina MedSpa Modern Luxury Reception"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  )
}