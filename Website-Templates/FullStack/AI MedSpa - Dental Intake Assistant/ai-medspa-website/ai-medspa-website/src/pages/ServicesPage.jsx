import React, { useState } from 'react'
import { Sparkles, ArrowRight, Shield, Clock, Award, CheckCircle2 } from 'lucide-react'
import Footer from '../components/Footer'
import AIChatAssistantDrawer from '../components/AIChatAssistantDrawer'


const SERVICES_DATA = [
  {
    id: 'cosmetic-dentistry',
    badge: 'SMILE DESIGN & VENEERS',
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with masterfully crafted porcelain veneers and composite artistry designed to enhance your natural facial symmetry.',
    price: 'From $1,200',
    time: '1 - 2 visits',
    features: ['3D Optical Smile Mapping', 'Minimal prep options', '15+ year ceramic durability']
  },
  {
    id: 'botox-fillers',
    badge: 'COSMETIC CONSULTS & RESTORATION',
    title: 'Botox & Fillers',
    description: 'Target fine lines and structural volume loss with precise hyaluronic acid dermal fillers and targeted micro-botox.',
    price: 'From $350',
    time: '30 - 45 mins',
    features: ['Natural expression preserving', 'FDA-approved formulations', 'Zero downtime']
  },
  {
    id: 'teeth-whitening',
    badge: 'LASER MICRO-BLEACHING',
    title: 'Teeth Whitening',
    description: 'Unveil clinical radiance with state-of-the-art laser activation technology offering up to 8 shades of shade correction.',
    price: 'From $450',
    time: '60 mins',
    features: ['Desensitizing barrier gel', 'Up to 8 shades whiter', 'Home touch-up kit included']
  },
  {
    id: 'invisalign',
    badge: 'SMARTTRACK ALIGNMENT',
    title: 'Invisalign',
    description: 'Discreet, comfortable, and digitally mapped clear aligners. Complete remote clinical monitoring with virtual check-ins.',
    price: 'From $3,200',
    time: '3 - 12 months',
    features: ['Virtually invisible aligners', 'iTero 3D digital scans', 'AI Care Portal monitoring']
  }
]

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null)

  return (
    <div className="page-wrapper">
   

      <main className="page-main">
        {/* Page Header */}
        <section className="page-hero">
          <span className="section-badge">SIGNATURE TREATMENTS</span>
          <h1 className="page-title">Luxury aesthetic & clinical restoration</h1>
          <p className="page-subtitle">
            Explore our high-precision cosmetic dentistry and facial aesthetic procedures, guided by AI intake and micro-invasive technology.
          </p>
        </section>

        {/* Services Grid */}
        <section className="services-grid-container">
          <div className="services-list-grid">
            {SERVICES_DATA.map((service) => (
              <div key={service.id} className="service-full-card">
                <div className="card-top">
                  <span className="card-badge">{service.badge}</span>
                  <div className="card-meta">
                    <span className="meta-pill"><Clock size={12} /> {service.time}</span>
                    <span className="meta-pill price">{service.price}</span>
                  </div>
                </div>

                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.description}</p>

                <div className="card-features">
                  {service.features.map((feat, i) => (
                    <div key={i} className="feature-item">
                      <CheckCircle2 size={14} className="check-icon" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button className="service-action-btn">
                  <span>Learn details & pricing</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <AIChatAssistantDrawer />
    </div>
  )
}