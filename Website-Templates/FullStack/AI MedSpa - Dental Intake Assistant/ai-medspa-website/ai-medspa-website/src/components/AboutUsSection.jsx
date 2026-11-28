import React from 'react'
import { Sparkles, Award, Users, HeartHandshake } from 'lucide-react'


export default function AboutUsSection() {
  return (
    <section id="about" className="about-container">
      <div className="about-grid">
        {/* Left Column Text */}
        <div className="about-content">
          <span className="section-badge">ABOUT GLOW MEDSPA & DENTAL</span>
          <h2 className="section-title">A modern sanctuary for high-precision clinical aesthetics</h2>
          <p className="about-text">
            Founded by leading dental artists and aesthetic specialists, Glow bridges the gap between top-tier medical care and luxury wellness. Our AI-driven diagnostic tools ensure every treatment plan is tailored to your unique anatomical profile.
          </p>

          <div className="about-stats-grid">
            <div className="stat-card">
              <Award className="stat-icon" size={20} />
              <div className="stat-value">12+</div>
              <div className="stat-label">Years of Excellence</div>
            </div>
            <div className="stat-card">
              <Users className="stat-icon" size={20} />
              <div className="stat-value">15k+</div>
              <div className="stat-label">Patients Treated</div>
            </div>
            <div className="stat-card">
              <HeartHandshake className="stat-icon" size={20} />
              <div className="stat-value">99.4%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>

        {/* Right Column Banner Card */}
        <div className="about-card-banner">
          <div className="banner-badge">
            <Sparkles size={14} />
            <span>State-of-the-Art Clinic</span>
          </div>
          <h3>Beverly Hills Flagship Facility</h3>
          <p>Equipped with 3D intraoral scanners, quiet-laser technology, and private recovery suites.</p>
        </div>
      </div>
    </section>
  )
}