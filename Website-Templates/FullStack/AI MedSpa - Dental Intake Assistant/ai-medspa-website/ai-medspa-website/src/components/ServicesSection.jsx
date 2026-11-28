import React from 'react'
import { Sparkles, Syringe, Smile, ArrowRight, MessageSquare, Zap } from 'lucide-react'


const SERVICES_DATA = [
  {
    id: 'cosmetic-dentistry',
    icon: Sparkles,
    duration: '1 - 2 visits',
    title: 'Cosmetic Dentistry',
    subtitle: 'SMILE DESIGN & VENEERS',
    description:
      'Transform your smile with masterfully crafted porcelain veneers and composite artistry designed to enhance your natural facial symmetry.',
    highlightColor: 'green',
  },
  {
    id: 'botox-fillers',
    icon: Syringe,
    duration: '30 - 45 mins',
    title: 'Botox & Fillers',
    subtitle: 'COSMETIC CONSULTS',
    description:
      'Our medical specialists target wrinkles, fine lines, and structural volume with precise botox and dermal fillers for natural restoration.',
    highlightColor: 'amber', // Featured card with amber border
  },
  {
    id: 'teeth-whitening',
    icon: Smile,
    duration: '60 mins',
    title: 'Teeth Whitening',
    subtitle: 'LASER MICRO-BLEACHING',
    description:
      'Unveil clinical radiance with custom state-of-the-art laser activation technology offering up to 8 shades of shade correction.',
    highlightColor: 'green',
  },
  {
    id: 'invisalign',
    icon: Sparkles,
    duration: 'From 3 months',
    title: 'Invisalign',
    subtitle: 'SMARTTRACK ALIGNMENT',
    description:
      'Discreet, comfortable, and digitally mapped clear aligners. Complete remote clinical monitoring with virtual AI check-ins.',
    highlightColor: 'green',
  },
]

export default function ServicesSection({ onSelectService, onOpenAIChat }) {
  return (
    <section className="services-container">
      {/* Header Section */}
      <div className="services-header">
        <span className="section-badge">SIGNATURE SOLUTIONS</span>
        <h2 className="section-title">Luxury aesthetic & clinical restoration</h2>
      </div>

      {/* Services Grid */}
      <div className="services-grid">
        {SERVICES_DATA.map((service) => {
          const IconComponent = service.icon
          const isAmber = service.highlightColor === 'amber'

          return (
            <div
              key={service.id}
              className={`service-card ${isAmber ? 'card-amber' : ''}`}
            >
              {/* Card Header: Icon + Duration Pill */}
              <div className="card-top">
                <div className={`icon-box ${isAmber ? 'icon-amber' : 'icon-green'}`}>
                  <IconComponent size={20} />
                </div>
                <div className="duration-pill">{service.duration}</div>
              </div>

              {/* Card Body */}
              <div className="card-content">
                <h3 className="service-title">{service.title}</h3>
                <span className={`service-subtitle ${isAmber ? 'sub-amber' : 'sub-green'}`}>
                  {service.subtitle}
                </span>
                <p className="service-description">{service.description}</p>
              </div>

              {/* Card Footer Link */}
              <button
                className="learn-more-btn"
                onClick={() => onSelectService && onSelectService(service.id)}
              >
                <span>Learn more</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )
        })}
      </div>

     
    </section>
  )
}