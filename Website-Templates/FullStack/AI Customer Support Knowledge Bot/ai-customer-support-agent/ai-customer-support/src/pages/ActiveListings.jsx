import React, { useState } from 'react'

const initialListings = [
  {
    id: 1,
    address: '742 Evergreen Terrace',
    city: 'Springfield, OR',
    price: '$1,250,000',
    type: 'Single Family',
    status: 'Published',
    views: '1,420',
    downloads: '84',
    beds: 4,
    baths: 3,
    sqft: '2,850',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    address: '1847 Oceanview Drive',
    city: 'Malibu, CA',
    price: '$3,400,000',
    type: 'Luxury Villa',
    status: 'Generated',
    views: '920',
    downloads: '32',
    beds: 5,
    baths: 5,
    sqft: '4,200',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    address: '505 Park Avenue, Apt 4B',
    city: 'New York, NY',
    price: '$875,000',
    type: 'Condo',
    status: 'Draft',
    views: '0',
    downloads: '0',
    beds: 2,
    baths: 2,
    sqft: '1,100',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    address: '1204 Pinecrest Lane',
    city: 'Austin, TX',
    price: '$1,150,000',
    type: 'Single Family',
    status: 'Published',
    views: '2,110',
    downloads: '112',
    beds: 4,
    baths: 3.5,
    sqft: '3,100',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  },
]

export default function ActiveListings() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredListings = initialListings.filter((listing) => {
    const matchesSearch =
      listing.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.city.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'All' || listing.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="active-listings-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Active Property Listings</h1>
          <p className="page-subtitle">Manage, edit, and generate AI marketing materials for your properties.</p>
        </div>
    
      </div>

      {/* Control Bar: Filters & Search */}
      <div className="controls-bar">
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search address or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-pills">
          {['All', 'Published', 'Generated', 'Draft'].map((status) => (
            <button
              key={status}
              className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Listings */}
      <div className="listings-grid">
        {filteredListings.map((listing) => (
          <div key={listing.id} className="property-card">
            <div className="card-media">
              <img src={listing.image} alt={listing.address} />
              <span className={`status-tag ${listing.status.toLowerCase()}`}>
                {listing.status}
              </span>
              <span className="type-tag">{listing.type}</span>
            </div>

            <div className="card-body">
              <div className="price-row">
                <span className="property-price">{listing.price}</span>
                <div className="card-metrics">
                  <span>👁️ {listing.views}</span>
                  <span>📥 {listing.downloads}</span>
                </div>
              </div>

              <h3 className="property-address">{listing.address}</h3>
              <p className="property-city">{listing.city}</p>

              <div className="property-specs">
                <span><strong>{listing.beds}</strong> Beds</span>
                <span className="dot">•</span>
                <span><strong>{listing.baths}</strong> Baths</span>
                <span className="dot">•</span>
                <span><strong>{listing.sqft}</strong> SqFt</span>
              </div>
            </div>

            <div className="card-footer">
              <button className="btn-primary-sm">✨ Open AI Studio</button>
              <button className="btn-secondary-sm">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}