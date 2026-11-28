import React from 'react'
import { Star, Check, ShieldCheck, Zap, ArrowRight } from 'lucide-react'


export default function HeroSection() {
  return (
    <section className="hero-section">
      {/* Top Status Tag */}
      <div className="hero-status-tag">
        <span className="live-dot" />
        <span>AI DISPATCH LIVE • 60-SECOND MATCH GUARANTEE</span>
      </div>

      {/* Main Headline */}
      <h1 className="hero-title">
        24/7 Emergency HVAC &amp; Plumbing — <br className="hero-title-br" />
        Response in Under 60 Seconds
      </h1>

      {/* Subtitle */}
      <p className="hero-subtitle">
        AI-powered instant dispatch. Licensed technicians at your door faster than anyone else. No call hold, no delay.
      </p>

      {/* Trust Badges */}
      <div className="hero-badges">
        <div className="badge-item">
          <Star size={13} className="badge-icon icon-star" />
          <span>4.9★ Rating</span>
        </div>

        <div className="badge-item">
          <Check size={13} className="badge-icon icon-check" />
          <span>2,400+ Jobs Completed</span>
        </div>

        <div className="badge-item">
          <ShieldCheck size={13} className="badge-icon" />
          <span>Licensed &amp; Insured</span>
        </div>

        <div className="badge-item">
          <Zap size={13} className="badge-icon icon-zap" />
          <span>60-Second Response</span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="hero-cta-group">
        <button className="hero-cta-btn">
          <span>Get Instant Estimate</span>
          <ArrowRight size={15} />
        </button>
        <p className="hero-cta-subtext">No wait times. No hold music. Instant AI dispatch.</p>
      </div>
    </section>
  )
}