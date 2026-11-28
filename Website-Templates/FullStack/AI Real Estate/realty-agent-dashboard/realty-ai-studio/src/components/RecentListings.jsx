import React from 'react'

const listings = [
  {
    id: 1,
    address: '742 Evergreen...',
    status: 'Published',
    price: '$1,250,000',
    views: '1,420',
    dls: '84',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    address: '1847 Oceanvi...',
    status: 'Generated',
    price: '$3,400,000',
    views: '920',
    dls: '32',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 3,
    address: '505 Park Avenue,...',
    status: 'Draft',
    price: '$875,000',
    views: '0',
    dls: '0',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=300&q=80',
  },
]

export default function RecentListings() {
  return (
    <section className="listings-section">
      <div className="section-header">
        <h3>Recent Property Listings</h3>
        <div className="view-toggle">
          <button type="button" className="toggle-btn" aria-label="Grid View">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </button>
          <button type="button" className="toggle-btn active" aria-label="List View">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <div className="listings-list">
        {listings.map((item) => (
          <div key={item.id} className="listing-card">
            <div
              className="listing-thumb"
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <div className="listing-details">
              <div className="address-header">
                <h4 className="listing-address">{item.address}</h4>
                <span className={`status-tag ${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </div>

              <div className="listing-metrics">
                <span className="price">{item.price}</span>
                <span className="dot">•</span>
                <span className="metric">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  {item.views} views
                </span>
                <span className="dot">•</span>
                <span className="metric">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {item.dls} DLs
                </span>
              </div>
            </div>

            <div className="listing-actions">
              <button className="btn-primary-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                View AI Kit
              </button>
              <button className="btn-secondary-sm">Copy Captions</button>
              <button className="btn-secondary-sm">Download PDF</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}