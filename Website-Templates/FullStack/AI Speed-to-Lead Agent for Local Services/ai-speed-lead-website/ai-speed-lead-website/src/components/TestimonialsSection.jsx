import React from 'react'
import { Star } from 'lucide-react'


const reviews = [
  {
    quote:
      '"Absolutely mind-blowing speed. The AC quit at 9 PM on a Tuesday. I messaged the AI, and Mike was here with the exact part in 25 minutes."',
    author: 'Sarah Jenkins',
    tag: 'AC Diagnostic & Repair',
  },
  {
    quote:
      '"A burst pipe under our kitchen sink could have ruined our home. Max dispatched a technician instantly. Exceptional crisis response."',
    author: 'David Vance',
    tag: 'Emergency Leak Repair',
  },
  {
    quote:
      '"No more waiting on hold. The AI answered instantly, let me upload a photo of the furnace, quoted me, and locked in the appointment."',
    author: 'Marcus Brody',
    tag: 'Heater Tuneup',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="section-container">
      <h2 className="section-title">What Our Customers Say</h2>
      <div className="reviews-grid">
        {reviews.map((item, index) => (
          <div key={index} className="review-card">
            <div className="stars-row">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="star-icon" />
              ))}
            </div>
            <p className="review-quote">{item.quote}</p>
            <div className="review-author">{item.author}</div>
            <div className="review-tag">{item.tag}</div>
          </div>
        ))}
      </div>
    </section>
  )
}