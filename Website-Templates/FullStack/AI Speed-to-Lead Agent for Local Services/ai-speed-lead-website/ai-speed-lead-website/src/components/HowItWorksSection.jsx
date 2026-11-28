import React from 'react'
import { MessageSquare, Zap, Truck } from 'lucide-react'



const steps = [
  {
    step: 'STEP 1',
    icon: MessageSquare,
    title: 'Describe Your Issue',
    description: 'Tell our AI agent what\'s wrong — text, photo, or voice.',
    highlighted: false,
  },
  {
    step: 'STEP 2',
    icon: Zap,
    title: 'Get Matched Instantly',
    description: 'AI matches you with the nearest available tech in under 60 seconds.',
    highlighted: true,
  },
  {
    step: 'STEP 3',
    icon: Truck,
    title: 'Tech Arrives',
    description: 'Confirmed dispatch with real-time ETA and tech profile.',
    highlighted: false,
  },
]

export default function HowItWorksSection() {
  return (
    <section className="section-container">
      <h2 className="section-title">How AI Instant Dispatch Works</h2>
      <div className="steps-grid">
        {steps.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className={`step-card ${item.highlighted ? 'highlighted' : ''}`}
            >
              <div className="step-card-header">
                <span className={`step-pill ${item.highlighted ? 'pill-active' : ''}`}>
                  {item.step}
                </span>
                <Icon size={18} className={item.highlighted ? 'icon-active' : 'icon-muted'} />
              </div>
              <h3 className="step-title">{item.title}</h3>
              <p className="step-desc">{item.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}