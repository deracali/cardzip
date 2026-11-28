import React, { useState } from 'react'
import { 
  Plus, 
  Sparkles, 
  CheckSquare, 
  Camera, 
  ChevronDown 
} from 'lucide-react'

export default function ProductOptimizationCard() {
  const [activeTab, setActiveTab] = useState('SEO Copy')

  const tags = ['Washed Blue', 'Cotton Denim', 'Relaxed Fit', 'Brass Buttons']
  const keywords = ['#vintage', '#denim', '#jacket', '#retro']

  return (
    <div className="product-card-wrapper">
      {/* Top Action Bar */}
      <div className="top-action-bar">
        <button className="btn-action btn-upload">
          <Plus size={14} />
          <span>Upload Images</span>
        </button>
        <button className="btn-action btn-ai">
          <Sparkles size={14} />
          <span>Run Vision AI</span>
        </button>
        <button className="btn-action btn-bulk">
          <CheckSquare size={14} />
          <span>Apply Bulk SEO</span>
        </button>
      </div>

      {/* Main Content Card */}
      <div className="main-card">
        {/* Product Header */}
        <div className="card-header">
          <div className="product-info">
            <img 
              src="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=150&auto=format&fit=crop&q=80" 
              alt="Vintage Denim Jacket" 
              className="product-img"
            />
            <div className="product-details">
              <h3 className="product-title">Vintage Denim Jacket</h3>
              <p className="product-meta">
                SKU: SKU-4821 <span className="meta-dot">•</span> <span className="stock-text">124 in stock</span>
              </p>
            </div>
          </div>
          <div className="badge-group">
            <span className="badge badge-purple">AI Tagged</span>
            <span className="badge badge-dark">Shopify Active</span>
          </div>
        </div>

        {/* Vision AI Scan Banner */}
        <div className="vision-banner">
          <div className="vision-icon-container">
            <div className="vision-icon-circle">
              <Camera size={16} />
            </div>
            <span className="vision-label">Vision Scanner</span>
          </div>
          <div className="vision-content">
            <p className="vision-text">Vision AI scan detected the following structured traits:</p>
            <div className="trait-tags">
              {tags.map((tag, i) => (
                <span key={i} className="trait-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="tabs-nav">
          {['SEO Copy', 'Alt-Text', 'Ad Copy'].map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Controls Row */}
        <div className="controls-row">
          <div className="tone-selector">
            <span className="control-label">Tone:</span>
            <button className="select-dropdown">
              <span>Streetwear</span>
              <ChevronDown size={14} />
            </button>
          </div>
          <div className="seo-score-badge">
            SEO Score: 94/100
          </div>
        </div>

        {/* Target Keywords */}
        <div className="keywords-row">
          <span className="control-label">Target Keywords:</span>
          <div className="keywords-list">
            {keywords.map((kw, i) => (
              <span key={i} className="keyword-chip">{kw}</span>
            ))}
          </div>
        </div>

        {/* Description Output Box */}
        <div className="description-box">
          <p>
            Classic streetwear essential. This vintage denim jacket is cut from heavy-duty raw cotton denim with a perfectly faded washed blue patina. Features a relaxed fit boxy silhouette, authentic brass buttons, and robust dual chest pockets. Elevate your everyday layers with this curated 90s-inspired wardrobe staple. Built to last and wear with character.
          </p>
        </div>
      </div>
    </div>
  )
}