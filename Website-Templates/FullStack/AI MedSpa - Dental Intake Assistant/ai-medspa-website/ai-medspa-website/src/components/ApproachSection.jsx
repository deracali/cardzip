import React from 'react'
import { Cpu, Sparkles, ShieldCheck, Clock } from 'lucide-react'


const APPROACH_ITEMS = [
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
    description: 'No wait times. Seamless digital check-ins with immediate access to your care team.'
  }
]

export default function ApproachSection() {
  return (
    <section className="approach-container">
      <div className="approach-header">
        <span className="section-badge">OUR APPROACH</span>
        <h2 className="section-title">Where medical precision meets luxury aesthetic care</h2>
        <p className="section-description">
          We combine cutting-edge dental technology with medical spa aesthetics to deliver personalized, restorative results.
        </p>
      </div>

      <div className="approach-grid">
        {APPROACH_ITEMS.map((item, idx) => {
          const Icon = item.icon
          return (
            <div key={idx} className="approach-card">
              <div className="approach-icon-box">
                <Icon size={20} className="approach-icon" />
              </div>
              <h3 className="approach-card-title">{item.title}</h3>
              <p className="approach-card-desc">{item.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}