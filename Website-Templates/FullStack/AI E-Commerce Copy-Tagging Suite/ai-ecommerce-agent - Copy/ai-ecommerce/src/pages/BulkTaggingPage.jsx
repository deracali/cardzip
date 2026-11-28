import React, { useState } from 'react'
import {
  Tag,
  Sparkles,
  Search,
  Filter,
  CheckCircle,
  Plus,
  Trash2,
  Play,
  Layers
} from 'lucide-react'

const mockItems = [
  {
    id: '1',
    title: 'Vintage Denim Jacket',
    sku: 'SKU-4821',
    existingTags: ['Jacket', 'Denim', 'Washed Blue'],
    suggestedTags: ['Streetwear', 'Outerwear', '90s Vintage', 'Cotton'],
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'Graphic Logo Hoodie',
    sku: 'SKU-8824',
    existingTags: ['Hoodie', 'Black'],
    suggestedTags: ['Streetwear', 'Fleece', 'Oversized', 'Casual'],
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'Retro Corduroy Cap',
    sku: 'SKU-1102',
    existingTags: ['Headwear', 'Cap'],
    suggestedTags: ['Corduroy', 'Brown', 'Retro', 'Accessories'],
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=150&auto=format&fit=crop&q=80',
  },
]

export default function BulkTaggingPage() {
  const [selectedTag, setSelectedTag] = useState('')
  const [batchTag, setBatchTag] = useState('')

  return (
    <div className="tagging-container">
      {/* Page Header */}
      <div className="tagging-header">
        <div>
          <h1 className="page-title">Bulk Tagging</h1>
          <p className="page-subtitle">Auto-generate AI tags or batch apply custom taxonomy across catalog items</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Sparkles size={16} />
            <span>AI Auto-Tag All</span>
          </button>
          <button className="btn-primary">
            <CheckCircle size={16} />
            <span>Apply to Selected</span>
          </button>
        </div>
      </div>

      {/* Bulk Action Controls */}
      <div className="action-card">
        <div className="batch-input-group">
          <Tag size={16} className="input-icon" />
          <input
            type="text"
            placeholder="Add custom tag (e.g. Summer Collection 2026)..."
            value={batchTag}
            onChange={(e) => setBatchTag(e.target.value)}
            className="batch-input"
          />
          <button className="btn-add-tag">
            <Plus size={14} />
            <span>Add to Batch</span>
          </button>
        </div>
        <span className="selection-count">3 SKUs Selected</span>
      </div>

      {/* Catalog Items List with Tag Management */}
      <div className="items-list">
        {mockItems.map((item) => (
          <div key={item.id} className="item-card">
            <div className="item-left">
              <input type="checkbox" defaultChecked className="custom-checkbox" />
              <img src={item.image} alt={item.title} className="item-thumb" />
              <div className="item-meta">
                <span className="item-title">{item.title}</span>
                <span className="item-sku">{item.sku}</span>
              </div>
            </div>

            <div className="item-center">
              <div className="tags-section">
                <span className="tags-label">Current Tags:</span>
                <div className="tags-row">
                  {item.existingTags.map((tag) => (
                    <span key={tag} className="tag-chip active">
                      {tag}
                      <button className="tag-remove">&times;</button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="tags-section">
                <span className="tags-label">AI Suggested:</span>
                <div className="tags-row">
                  {item.suggestedTags.map((tag) => (
                    <button key={tag} className="tag-chip suggested">
                      <Plus size={10} />
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}