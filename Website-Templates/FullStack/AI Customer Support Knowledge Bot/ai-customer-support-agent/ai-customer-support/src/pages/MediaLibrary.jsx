import React, { useState } from 'react'

const initialMediaItems = [
  {
    id: 1,
    title: '742 Evergreen - Exterior Dusk',
    property: '742 Evergreen Terrace',
    category: 'Photos',
    size: '4.2 MB',
    type: 'JPG',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: '1847 Oceanview - Infinity Pool',
    property: '1847 Oceanview Drive',
    category: 'Photos',
    size: '6.8 MB',
    type: 'PNG',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Park Avenue Flyer PDF',
    property: '505 Park Avenue',
    category: 'Documents',
    size: '1.1 MB',
    type: 'PDF',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    title: '1204 Pinecrest - Walkthrough Video',
    property: '1204 Pinecrest Lane',
    category: 'Videos',
    size: '45.0 MB',
    type: 'MP4',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    title: 'Virtual Tour Narration Audio',
    property: '1847 Oceanview Drive',
    category: 'Audio',
    size: '12.4 MB',
    type: 'MP3',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    title: '742 Evergreen - Kitchen Aerial',
    property: '742 Evergreen Terrace',
    category: 'Photos',
    size: '3.9 MB',
    type: 'JPG',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=600&q=80',
  },
]

export default function MediaLibrary() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredMedia = initialMediaItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.property.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="media-library-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Media Library</h1>
          <p className="page-subtitle">
            Upload, organize, and access high-res photos, videos, and generated PDFs.
          </p>
        </div>
        <button className="btn-sparkle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          Upload Assets
        </button>
      </div>

      {/* Control Bar */}
      <div className="controls-bar">
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search asset or property..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-pills">
          {['All', 'Photos', 'Videos', 'Documents', 'Audio'].map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dropzone Area */}
      <div className="upload-dropzone">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <p>
          Drag and drop listing media files here, or <span>browse files</span>
        </p>
        <small>Supports PNG, JPG, MP4, MP3, and PDF up to 50MB</small>
      </div>

      {/* Media Items Grid */}
      <div className="media-grid">
        {filteredMedia.map((item) => (
          <div key={item.id} className="media-card">
            <div
              className="media-preview"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <span className="file-type-badge">{item.type}</span>
              <div className="hover-overlay">
                <button className="btn-icon">👁️</button>
                <button className="btn-icon">📥</button>
              </div>
            </div>

            <div className="media-info">
              <h4 className="media-title">{item.title}</h4>
              <p className="media-property">{item.property}</p>
              <div className="media-meta">
                <span>{item.category}</span>
                <span className="dot">•</span>
                <span>{item.size}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}