import React from 'react'
import { Star, ShieldCheck, Quote } from 'lucide-react'


const REVIEWS_DATA = [
  {
    id: 1,
    name: 'Sophia M.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Invisalign & Laser Whitening',
    comment:
      'The AI intake mapped out my entire alignment plan before I even stepped foot in the clinic. The results exceeded my expectations!',
  },
  {
    id: 2,
    name: 'David R.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Botox & Facial Symmetry',
    comment:
      'Incredible micro-invasive precision. Zero downtime and the team in Beverly Hills treated me like royalty.',
  },
  {
    id: 3,
    name: 'Elena K.',
    rating: 5,
    tag: 'Verified Patient',
    procedure: 'Porcelain Veneers',
    comment:
      'A true luxury experience. The digital 3D previews were spot on and my smile design looks totally natural.',
  },
]

export default function ReviewsSection() {
  return (
    <section id="reviews" className="reviews-container">
      <div className="reviews-header">
        <span className="section-badge">PATIENT EXPERIENCES</span>
        <h2 className="section-title">Trusted by over 4,500+ patient reviews</h2>
        <div className="rating-summary">
          <span className="rating-score">4.9</span>
          <div className="stars-row">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="star-filled" />
            ))}
          </div>
          <span className="rating-label">Across Google & Healthgrades</span>
        </div>
      </div>

      <div className="reviews-grid">
        {REVIEWS_DATA.map((review) => (
          <div key={review.id} className="review-card">
            <Quote size={24} className="quote-icon" />
            <div className="review-stars">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={14} className="star-filled" />
              ))}
            </div>
            <p className="review-text">"{review.comment}"</p>
            <div className="review-meta">
              <div>
                <h4 className="reviewer-name">{review.name}</h4>
                <span className="reviewer-procedure">{review.procedure}</span>
              </div>
              <div className="verified-pill">
                <ShieldCheck size={12} />
                <span>{review.tag}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}