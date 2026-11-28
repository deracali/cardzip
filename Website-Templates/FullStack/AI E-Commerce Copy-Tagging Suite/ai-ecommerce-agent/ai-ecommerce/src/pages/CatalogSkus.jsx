import React, { useState } from 'react'
import {
  Search,
  Filter,
  Plus,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  MoreVertical,
  Layers
} from 'lucide-react'

const mockCatalog = [
  {
    id: '1',
    title: 'Vintage Denim Jacket',
    sku: 'SKU-4821',
    stock: 124,
    status: 'AI Tagged',
    seoScore: 94,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=150&auto=format&fit=crop&q=80',
    synced: true,
  },
  {
    id: '2',
    title: 'Graphic Logo Hoodie',
    sku: 'SKU-8824',
    stock: 86,
    status: 'AI Tagged',
    seoScore: 88,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=150&auto=format&fit=crop&q=80',
    synced: true,
  },
  {
    id: '3',
    title: 'Retro Corduroy Cap',
    sku: 'SKU-1102',
    stock: 45,
    status: 'Needs Alt-Text',
    seoScore: 62,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=150&auto=format&fit=crop&q=80',
    synced: false,
  },
  {
    id: '4',
    title: 'Cargo Work Pants',
    sku: 'SKU-7751',
    stock: 210,
    status: 'AI Tagged',
    seoScore: 91,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=150&auto=format&fit=crop&q=80',
    synced: true,
  },
  {
    id: '5',
    title: 'Oversized Cotton Tee',
    sku: 'SKU-3091',
    stock: 0,
    status: 'Low SEO Score',
    seoScore: 45,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=150&auto=format&fit=crop&q=80',
    synced: false,
  },
]

export default function CatalogAndSkusPage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="catalog-container">
      {/* Page Header */}
      <div className="catalog-header">
        <div>
          <h1 className="page-title">Catalog & SKUs</h1>
          <p className="page-subtitle">Manage, tag, and optimize your store listings for Shopify</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Sparkles size={16} />
            <span>Bulk AI Optimize</span>
          </button>
          <button className="btn-primary">
            <Plus size={16} />
            <span>Add SKU</span>
          </button>
        </div>
      </div>

      {/* Control Toolbar */}
      <div className="catalog-toolbar">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search SKUs, product titles, tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="toolbar-actions">
          <button className="tool-btn">
            <Filter size={14} />
            <span>Filter</span>
            <ChevronDown size={14} />
          </button>
          <button className="tool-btn">
            <SlidersHorizontal size={14} />
            <span>Sort: SEO Score</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Main Catalog Data Table */}
      <div className="table-card">
        <table className="catalog-table">
          <thead>
            <tr>
              <th><input type="checkbox" className="custom-checkbox" /></th>
              <th>Product</th>
              <th>SKU</th>
              <th>Stock</th>
              <th>AI Status</th>
              <th>SEO Score</th>
              <th>Sync State</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockCatalog.map((item) => (
              <tr key={item.id}>
                <td><input type="checkbox" className="custom-checkbox" /></td>
                <td>
                  <div className="product-info">
                    <img src={item.image} alt={item.title} className="product-thumb" />
                    <span className="product-name">{item.title}</span>
                  </div>
                </td>
                <td className="sku-code">{item.sku}</td>
                <td>
                  <span className={item.stock === 0 ? 'stock-badge out' : 'stock-badge in'}>
                    {item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}
                  </span>
                </td>
                <td>
                  <span className={`status-pill ${
                    item.status === 'AI Tagged' ? 'status-tagged' :
                    item.status === 'Needs Alt-Text' ? 'status-warning' : 'status-danger'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <span className="score-badge" style={{
                    color: item.seoScore >= 80 ? '#10b981' : item.seoScore >= 60 ? '#f59e0b' : '#ef4444'
                  }}>
                    {item.seoScore}/100
                  </span>
                </td>
                <td>
                  {item.synced ? (
                    <span className="sync-badge synced">
                      <CheckCircle2 size={13} /> Synced
                    </span>
                  ) : (
                    <span className="sync-badge pending">
                      <AlertTriangle size={13} /> Pending
                    </span>
                  )}
                </td>
                <td className="text-right">
                  <div className="action-cell">
                    <button className="icon-action-btn" title="Re-run AI">
                      <RefreshCw size={14} />
                    </button>
                    <button className="icon-action-btn" title="More options">
                      <MoreVertical size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}