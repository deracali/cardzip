import React from 'react'
import { Star, ShieldCheck, Quote } from 'lucide-react'
import Footer from '../components/Footer'
import AIChatAssistantDrawer from '../components/AIChatAssistantDrawer'


const ALL_REVIEWS = [
  {
    id: 1,
    name: 'Sophia M.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Invisalign & Laser Whitening',
    comment:
      'The AI intake mapped out my entire alignment plan before I even stepped foot in the clinic. The results exceeded my expectations!',
    date: '2 weeks ago'
  },
  {
    id: 2,
    name: 'David R.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Botox & Facial Symmetry',
    comment:
      'Incredible micro-invasive precision. Zero downtime and the team in Beverly Hills treated me like royalty.',
    date: '1 month ago'
  },
  {
    id: 3,
    name: 'Elena K.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Porcelain Veneers',
    comment:
      'A true luxury experience. The digital 3D previews were spot on and my smile design looks totally natural.',
    date: '1 month ago'
  },
  {
    id: 4,
    name: 'Marcus L.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Teeth Whitening',
    comment:
      'Zero sensitivity during the laser whitening cycle! I got 7 shades brighter in under an hour.',
    date: '2 months ago'
  },
  {
    id: 5,
    name: 'Jessica T.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Cosmetic Dentistry',
    comment:
      'The entire team made the process effortless. The instant AI triage gave me accurate pricing upfront.',
    date: '3 months ago'
  },
  {
    id: 6,
    name: 'Brandon H.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Invisalign',
    comment:
      'Remote weekly check-ins via the AI app saved me so many trips to the clinic. Highly recommend!',
    date: '3 months ago'
  }
]

export default function ReviewsPage() {
  return (
    <div className="page-wrapper">
  

      <main className="page-main">
        {/* Hero */}
        <section className="page-hero">
          <span className="section-badge">PATIENT EXPERIENCES</span>
          <h1 className="page-title">Trusted by over 4,500+ verified patients</h1>
          <div className="overall-rating-card">
            <span className="big-score">4.9</span>
            <div>
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="star-filled" />
                ))}
              </div>
              <p className="rating-desc">Based on verified Google & Healthgrades reviews</p>
            </div>
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="reviews-page-grid-container">
          <div className="reviews-full-grid">
            {ALL_REVIEWS.map((rev) => (
              <div key={rev.id} className="full-review-card">
                <Quote size={20} className="card-quote" />
                <div className="stars-row mb-12">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={13} className="star-filled" />
                  ))}
                </div>
                <p className="review-body">"{rev.comment}"</p>
                <div className="review-footer">
                  <div>
                    <h4 className="rev-name">{rev.name}</h4>
                    <span className="rev-proc">{rev.procedure}</span>
                  </div>
                  <div className="rev-badge">
                    <ShieldCheck size={12} />
                    <span>{rev.tag}</span>
                  </div>
                </div>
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