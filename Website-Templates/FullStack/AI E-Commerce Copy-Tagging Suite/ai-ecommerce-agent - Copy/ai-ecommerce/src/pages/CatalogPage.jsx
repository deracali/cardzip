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
} from 'lucide-react'

const mockProducts = [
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

export default function CatalogStoreView() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="store-view-container">
      {/* Top Header & Actions */}
      <div className="store-header">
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
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Control Bar: Search & Filters */}
      <div className="controls-bar">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search SKUs, titles, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <button className="filter-btn">
            <Filter size={15} />
            <span>Status: All</span>
            <ChevronDown size={14} />
          </button>
          <button className="filter-btn">
            <SlidersHorizontal size={15} />
            <span>Sort: SEO Score</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="table-card">
        <table className="catalog-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Inventory</th>
              <th>Optimization Status</th>
              <th>SEO Score</th>
              <th>Shopify Sync</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockProducts.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className="product-cell">
                    <img src={product.image} alt={product.title} className="product-img" />
                    <span className="product-title">{product.title}</span>
                  </div>
                </td>
                <td className="sku-cell">{product.sku}</td>
                <td>
                  <span className={product.stock === 0 ? 'stock-zero' : 'stock-ok'}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </td>
                <td>
                  <span
                    className={`status-pill ${
                      product.status === 'AI Tagged'
                        ? 'status-success'
                        : product.status === 'Needs Alt-Text'
                        ? 'status-warning'
                        : 'status-danger'
                    }`}
                  >
                    {product.status}
                  </span>
                </td>
                <td>
                  <div className="score-cell">
                    <span
                      className="score-number"
                      style={{
                        color:
                          product.seoScore >= 80
                            ? '#10b981'
                            : product.seoScore >= 60
                            ? '#f59e0b'
                            : '#ef4444',
                      }}
                    >
                      {product.seoScore}/100
                    </span>
                  </div>
                </td>
                <td>
                  {product.synced ? (
                    <span className="sync-status synced">
                      <CheckCircle2 size={14} /> Synced
                    </span>
                  ) : (
                    <span className="sync-status unsynced">
                      <AlertTriangle size={14} /> Pending
                    </span>
                  )}
                </td>
                <td className="text-right">
                  <button className="icon-btn" title="Run AI Scan">
                    <RefreshCw size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}