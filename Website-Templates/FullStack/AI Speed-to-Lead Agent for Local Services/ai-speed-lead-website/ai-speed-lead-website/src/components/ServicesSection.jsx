import React from 'react'
import { Thermometer, Droplet, Flame, Wrench, Search, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Thermometer,
    title: 'AC Not Cooling',
    description: "System blowing warm air or won't turn on. Rapid diagnostic and fix.",
    urgent: false,
  },
  {
    icon: Droplet,
    title: 'Emergency Leak Repair',
    description: 'Burst pipes, slab leaks, running water shutoff and permanent fix.',
    urgent: true,
  },
  {
    icon: Flame,
    title: 'Heater Maintenance',
    description: 'Furnace and heat pump tuneups to ensure safe operation through the cold.',
    urgent: false,
  },
  {
    icon: Wrench,
    title: 'Drain Cleaning',
    description: 'Stubborn clogs and main sewer line clearings using advanced hydro jetting.',
    urgent: false,
  },
  {
    icon: Thermometer,
    title: 'Water Heater Install',
    description: 'Tankless and traditional replacements. Energy-efficient options available.',
    urgent: false,
  },
  {
    icon: Search,
    title: 'Full System Inspection',
    description: 'Comprehensive safety and performance analysis for peace of mind.',
    urgent: false,
  },
]

export default function ServicesSection() {
  return (
    <section className="section-container">
      <h2 className="section-title">Emergency &amp; Scheduled Services</h2>
      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <div key={index} className="service-card">
              <div className="service-card-header">
                <div className="service-icon-box">
                  <Icon size={16} className="service-icon" />
                </div>
                {service.urgent && <span className="urgent-badge">URGENT</span>}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <button className="book-now-btn">
                <span>Book Now</span>
                <ArrowRight size={13} />
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}