import React, { useState } from 'react'
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  Calendar, 
  MessageSquare,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react'


// Mock database for detailed service information
const SERVICE_DETAILS = {
  'cosmetic-dentistry': {
    title: 'Cosmetic Dentistry',
    subtitle: 'SMILE DESIGN & VENEERS',
    heroTag: 'Micro-Invasive Porcelain Artistry',
    duration: '1 - 2 visits',
    recovery: 'Immediate',
    priceRange: '$1,200 - $2,500 per tooth',
    description:
      'Transform your smile with masterfully crafted porcelain veneers and composite artistry designed to enhance your natural facial symmetry and dental alignment.',
    overview:
      'Our cosmetic smile design process utilizes high-definition 3D intraoral scanning and AI spatial analysis to preview your smile before treatment begins. Every veneer is hand-finished by master ceramists for natural light reflection and seamless integration.',
    benefits: [
      'Digital 3D smile design preview prior to placement',
      'Ultra-thin porcelain options requiring minimal tooth prep',
      'Stain-resistant materials built for 15+ years of durability',
      'Custom color matching to complement skin undertones'
    ],
    process: [
      { step: '01', title: 'AI Smile Assessment & Consultation', desc: 'Digital optical scans and 3D facial mapping to design your ideal proportion.' },
      { step: '02', title: 'Micro-Prep & Trial Smile', desc: 'Minimal preparation with temporary trial veneers so you can test-drive your look.' },
      { step: '03', title: 'Final Ceramic Bonding', desc: 'Precision placement of custom porcelain veneers with high-strength clinical bonding.' }
    ],
    faqs: [
      { q: 'How long do porcelain veneers last?', a: 'With proper oral hygiene and routine check-ups, porcelain veneers typically last between 15 to 20 years.' },
      { q: 'Is the veneer procedure painful?', a: 'No. Local anesthesia is applied during prepping, and most patients experience zero downtime.' }
    ]
  },
  'botox-fillers': {
    title: 'Botox & Fillers',
    subtitle: 'COSMETIC CONSULTS & RESTORATION',
    heroTag: 'Precision Facial Aesthetics',
    duration: '30 - 45 mins',
    recovery: 'Zero downtime',
    priceRange: '$350 - $1,400',
    description:
      'Target wrinkles, fine lines, and structural volume loss with precise botox and hyaluronic acid dermal fillers administered by medical specialists.',
    overview:
      'We combine clinical dermatology principles with facial structural balance to deliver subtle, natural-looking youth restoration. Our injector specialists prioritize facial dynamics to avoid stiff or overfilled outcomes.',
    benefits: [
      'Immediate volume restoration and line smoothing',
      'FDA-approved premium formulations (Juvéderm, Botox, Restylane)',
      'Customized micro-dosing for soft, natural expressions',
      'Quick in-office procedure with no downtime'
    ],
    process: [
      { step: '01', title: 'Facial Muscle & Volume Mapping', desc: 'Evaluating muscle activity and volume distribution under targeted light.' },
      { step: '02', title: 'Precision Injection Treatment', desc: 'Comfortable micro-injections using ultra-fine needles or micro-cannulas.' },
      { step: '03', title: 'Post-Care Review', desc: 'Immediate cooling protocol and a 14-day follow-up check-in.' }
    ],
    faqs: [
      { q: 'How soon will I see results from Botox?', a: 'Botox results begin appearing in 3–5 days, with full smoothing visible at 10–14 days.' },
      { q: 'How long do dermal fillers last?', a: 'Depending on the product and area treated, fillers last between 9 to 18 months.' }
    ]
  },
  'teeth-whitening': {
    title: 'Teeth Whitening',
    subtitle: 'LASER MICRO-BLEACHING',
    heroTag: 'Clinical Grade Radiance',
    duration: '60 mins',
    recovery: 'Immediate',
    priceRange: '$450 - $650',
    description:
      'Unveil clinical radiance with custom state-of-the-art laser activation technology offering up to 8 shades of shade correction in a single visit.',
    overview:
      'Our laser micro-bleaching process penetrates stubborn enamel stains caused by coffee, wine, and aging without causing sharp nerve sensitivity. Includes custom home touch-up trays.',
    benefits: [
      'Up to 8 shades whiter in just 60 minutes',
      'Desensitizing gel barriers protect sensitive gums and enamel',
      'Includes custom-fitted maintenance trays for home touch-ups',
      'Long-lasting results with stain-repelling sealant'
    ],
    process: [
      { step: '01', title: 'Shade Matching & Isolation', desc: 'Recording baseline shade and applying protective barrier gel over gums.' },
      { step: '02', title: 'Laser-Activated Gel Cycles', desc: 'Three 15-minute gentle laser light cycles to break down deep enamel stains.' },
      { step: '03', title: 'Desensitizing & Enamel Polish', desc: 'Fluoride-rich remineralization treatment for maximum shine and comfort.' }
    ],
    faqs: [
      { q: 'Will laser whitening make my teeth sensitive?', a: 'Our formula uses built-in desensitizers, minimizing or eliminating post-whitening sensitivity.' },
      { q: 'How long do whitening results last?', a: 'Results typically last 12 to 24 months depending on dietary habits and maintenance.' }
    ]
  },
  'invisalign': {
    title: 'Invisalign',
    subtitle: 'SMARTTRACK ALIGNMENT',
    heroTag: 'Discreet Orthodontic Precision',
    duration: 'From 3 months',
    recovery: 'Continuous care',
    priceRange: '$3,200 - $5,800',
    description:
      'Discreet, comfortable, and digitally mapped clear aligners. Complete remote clinical monitoring with virtual AI check-ins.',
    overview:
      'Achieve a perfectly straight alignment using SmartTrack clear polymer trays tailored to your exact gumline. Monitor progress from home via our AI intake app with minimal in-clinic appointments required.',
    benefits: [
      'Virtually invisible clear aligners custom-contoured to your gumline',
      'Removable for easy dining, brushing, and flossing',
      'Up to 50% faster movement with SmartForce attachments',
      'Remote progress tracking via AI Care Portal'
    ],
    process: [
      { step: '01', title: '3D iTero Optical Scan', desc: 'Capturing thousands of 3D data points—no messy impressions needed.' },
      { step: '02', title: 'ClinCheck Outcome Simulator', desc: 'Reviewing a video animation of your teeth moving step-by-step into place.' },
      { step: '03', title: 'Aligner Delivery & AI Tracking', desc: 'Receiving your aligner series and checking in weekly via our mobile app.' }
    ],
    faqs: [
      { q: 'How many hours a day do I need to wear aligners?', a: 'Aligners should be worn for 20 to 22 hours per day for optimal progress.' },
      { q: 'Does dental insurance cover Invisalign?', a: 'Many orthodontic insurance plans cover up to $1,500 – $3,000 toward clear aligners.' }
    ]
  }
}

export default function ServiceDetail({ serviceId = 'cosmetic-dentistry', onBack, onOpenAIChat }) {
  // Fallback to cosmetic dentistry if invalid ID passed
  const service = SERVICE_DETAILS[serviceId] || SERVICE_DETAILS['cosmetic-dentistry']
  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="service-detail-container">
      {/* Top Navigation / Breadcrumb */}
      <div className="detail-nav">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back to Overview</span>
        </button>
        <span className="detail-tag">{service.heroTag}</span>
      </div>

      {/* Hero Header Block */}
      <div className="detail-hero">
        <div className="detail-hero-content">
          <span className="subtitle-badge">{service.subtitle}</span>
          <h1 className="detail-title">{service.title}</h1>
          <p className="detail-description">{service.description}</p>
        </div>

        {/* Quick Stats Card */}
        <div className="detail-stats-card">
          <div className="stat-row">
            <Clock size={16} className="stat-icon" />
            <div>
              <span className="stat-label">Duration</span>
              <strong className="stat-value">{service.duration}</strong>
            </div>
          </div>
          <div className="stat-row">
            <ShieldCheck size={16} className="stat-icon" />
            <div>
              <span className="stat-label">Recovery</span>
              <strong className="stat-value">{service.recovery}</strong>
            </div>
          </div>
          <div className="stat-row">
            <Sparkles size={16} className="stat-icon" />
            <div>
              <span className="stat-label">Est. Investment</span>
              <strong className="stat-value">{service.priceRange}</strong>
            </div>
          </div>
          <button className="book-consult-btn" onClick={onOpenAIChat}>
            <Calendar size={15} />
            <span>Book AI Consult</span>
          </button>
        </div>
      </div>

      {/* Overview & Key Benefits */}
      <section className="detail-section">
        <h2 className="section-heading">Clinical Overview</h2>
        <p className="overview-paragraph">{service.overview}</p>

        <h3 className="subheading">Key Key Advantages</h3>
        <div className="benefits-grid">
          {service.benefits.map((benefit, i) => (
            <div key={i} className="benefit-item">
              <CheckCircle2 size={16} className="check-icon" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Step-by-Step Treatment Journey */}
      <section className="detail-section">
        <h2 className="section-heading">Treatment Journey</h2>
        <div className="process-timeline">
          {service.process.map((p, idx) => (
            <div key={idx} className="process-card">
              <span className="step-number">{p.step}</span>
              <h4 className="step-title">{p.title}</h4>
              <p className="step-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="detail-section">
        <h2 className="section-heading">Frequently Asked Questions</h2>
        <div className="faq-list">
          {service.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`} onClick={() => toggleFaq(idx)}>
                <div className="faq-question">
                  <span className="faq-q-text">{faq.q}</span>
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
                {isOpen && <p className="faq-answer">{faq.a}</p>}
              </div>
            )
          })}
        </div>
      </section>

      {/* Bottom CTA Card */}
      <div className="cta-banner">
        <div>
          <h3>Ready to design your personalized treatment plan?</h3>
          <p>Chat with Clara, our AI assistant, to check insurance coverage and hold a slot.</p>
        </div>
        <button className="cta-action-btn" onClick={onOpenAIChat}>
          <MessageSquare size={16} />
          <span>Start AI Pre-Screening</span>
        </button>
      </div>
    </div>
  )
}