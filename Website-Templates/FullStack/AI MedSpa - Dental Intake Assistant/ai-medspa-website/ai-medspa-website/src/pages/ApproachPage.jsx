import React from 'react'
import { Cpu, Sparkles, ShieldCheck, Clock, Layers, Activity, Lock } from 'lucide-react'
import Footer from '../components/Footer'
import AIChatAssistantDrawer from '../components/AIChatAssistantDrawer'


const PILLARS = [
  {
    icon: Cpu,
    title: 'AI Clinical Triage',
    description: 'Instant treatment mapping using advanced optical AI to analyze facial symmetry and dental alignment.'
  },
  {
    icon: Sparkles,
    title: 'Micro-Invasive Artistry',
    description: 'Ultra-precise aesthetic procedures designed to preserve natural tissue and minimize recovery time.'
  },
  {
    icon: ShieldCheck,
    title: 'HIPAA Secured Intake',
    description: 'Encrypted end-to-end data safety ensuring your health profiles and scans remain private.'
  },
  {
    icon: Clock,
    title: 'Concierge Scheduling',
    description: 'Zero wait times. Seamless digital check-ins with immediate access to your care team.'
  }
]

export default function ApproachPage() {
  return (
    <div className="page-wrapper">
  

      <main className="page-main">
        {/* Page Hero */}
        <section className="page-hero">
          <span className="section-badge">OUR CLINICAL PHILOSOPHY</span>
          <h1 className="page-title">Where medical precision meets luxury care</h1>
          <p className="page-subtitle">
            We bridge the gap between high-end aesthetic medicine and advanced digital dentistry using proprietary AI intake protocols.
          </p>
        </section>

        {/* Pillars Grid */}
        <section className="pillars-container">
          <div className="pillars-grid">
            {PILLARS.map((p, idx) => {
              const Icon = p.icon
              return (
                <div key={idx} className="pillar-card">
                  <div className="pillar-icon-box">
                    <Icon size={22} />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Detailed Breakdown */}
        <section className="deep-dive-section">
          <div className="deep-dive-card">
            <div className="deep-dive-content">
              <span className="sub-badge">TECHNOLOGY & SAFETY</span>
              <h2>End-to-End Encrypted Health Portal</h2>
              <p>
                Every optical scan and treatment log uploaded to our portal is encrypted using enterprise HIPAA standards. Our Clara AI engine pre-screens clinical intent to streamline your in-clinic consultation.
              </p>
              <div className="feature-bullets">
                <div><Lock size={14} /> 256-Bit SSL Encryption</div>
                <div><Activity size={14} /> Real-Time Scan Diagnostics</div>
                <div><Layers size={14} /> Multi-Layered Patient Data Protection</div>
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