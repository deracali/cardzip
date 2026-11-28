import React from 'react'
import { Award, Users, HeartHandshake, MapPin, Sparkles } from 'lucide-react'
import Footer from '../components/Footer'
import AIChatAssistantDrawer from '../components/AIChatAssistantDrawer'


export default function AboutUsPage() {
  return (
    <div className="page-wrapper">
   

      <main className="page-main">
        {/* Hero */}
        <section className="page-hero">
          <span className="section-badge">ABOUT GLOW MEDSPA & DENTAL</span>
          <h1 className="page-title">A sanctuary for high-precision clinical aesthetics</h1>
          <p className="page-subtitle">
            Founded in Beverly Hills, Glow was created to redefine patient care—replacing sterile dental clinics with luxury aesthetic suites.
          </p>
        </section>

        {/* Stats & Banner */}
        <section className="about-main-section">
          <div className="about-grid-layout">
            <div className="stats-column">
              <div className="big-stat-card">
                <Award className="stat-icon" size={24} />
                <div className="stat-number">12+</div>
                <div className="stat-title">Years of Clinical Excellence</div>
                <p>Pioneering non-invasive facial rejuvenation and digital smile design.</p>
              </div>
              <div className="big-stat-card">
                <Users className="stat-icon" size={24} />
                <div className="stat-number">15,000+</div>
                <div className="stat-title">Patients Restored</div>
                <p>Delivering personalized outcomes tailored to each individual facial profile.</p>
              </div>
              <div className="big-stat-card">
                <HeartHandshake className="stat-icon" size={24} />
                <div className="stat-number">99.4%</div>
                <div className="stat-title">Satisfaction Score</div>
                <p>Consistently rated 5 stars across Google and Healthgrades reviews.</p>
              </div>
            </div>

            <div className="facility-banner-card">
              <div className="facility-badge">
                <Sparkles size={14} />
                <span>Beverly Hills Flagship</span>
              </div>
              <h2>Designed for comfort, engineered for accuracy</h2>
              <p>
                Our facility features private recovery lounges, noise-canceling suites, 3D intraoral scanners, and soft-tissue lasers for frictionless care.
              </p>
              <div className="location-tag">
                <MapPin size={14} />
                <span>450 Beverly Hills Dr, CA 90210</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIChatAssistantDrawer />
    </div>
  )
}