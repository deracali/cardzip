import React, { useState } from 'react'
import {
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowUpRight,
  Filter,
  Search,
  ChevronDown,
  Layers
} from 'lucide-react'

const mockQueue = [
  {
    id: '1',
    title: 'Vintage Denim Jacket',
    sku: 'SKU-4821',
    status: 'Ready',
    changes: 'Updated Tags & SEO Description',
    updatedAt: '10 mins ago',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'Graphic Logo Hoodie',
    sku: 'SKU-8824',
    status: 'Ready',
    changes: 'New Alt-Text Applied',
    updatedAt: '34 mins ago',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'Retro Corduroy Cap',
    sku: 'SKU-1102',
    status: 'Pending',
    changes: 'Missing Alt-Text Warning',
    updatedAt: '1 hr ago',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: '4',
    title: 'Cargo Work Pants',
    sku: 'SKU-7751',
    status: 'Ready',
    changes: 'Updated Tone to Streetwear',
    updatedAt: '2 hrs ago',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=150&auto=format&fit=crop&q=80',
  },
]

export default function SyncQueuePage() {
  const [isSyncing, setIsSyncing] = useState(false)

  const handleSync = () => {
    setIsSyncing(true)
    setTimeout(() => setIsSyncing(false), 2000)
  }

  return (
    <div className="queue-container">
      {/* Header */}
      <div className="queue-header">
        <div>
          <h1 className="page-title">Sync Queue</h1>
          <p className="page-subtitle">Review and push pending AI metadata updates directly to Shopify</p>
        </div>
        <button className="btn-sync-main" onClick={handleSync} disabled={isSyncing}>
          <RefreshCw size={16} className={isSyncing ? 'spin' : ''} />
          <span>{isSyncing ? 'Syncing to Shopify...' : 'Sync 82 SKUs to Shopify'}</span>
        </button>
      </div>

      {/* Metrics Banner */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon ready"><CheckCircle2 size={18} /></div>
          <div className="metric-info">
            <span className="metric-value">82</span>
            <span className="metric-label">Ready to Sync</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon pending"><Clock size={18} /></div>
          <div className="metric-info">
            <span className="metric-value">12</span>
            <span className="metric-label">Draft Changes</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon warning"><AlertCircle size={18} /></div>
          <div className="metric-info">
            <span className="metric-value">3</span>
            <span className="metric-label">Sync Conflicts</span>
          </div>
        </div>
      </div>

      {/* Queue Controls */}
      <div className="controls-row">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Filter queue by SKU or title..." className="search-input" />
        </div>
        <div className="filter-group">
          <button className="filter-btn">
            <Filter size={14} />
            <span>Status: All</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Queue List Table */}
      <div className="table-card">
        <table className="queue-table">
          <thead>
            <tr>
              <th><input type="checkbox" className="custom-checkbox" defaultChecked /></th>
              <th>Product Details</th>
              <th>Pending Changes</th>
              <th>Last Modified</th>
              <th>Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockQueue.map((item) => (
              <tr key={item.id}>
                <td><input type="checkbox" className="custom-checkbox" defaultChecked /></td>
                <td>
                  <div className="product-cell">
                    <img src={item.image} alt={item.title} className="product-thumb" />
                    <div>
                      <span className="product-title">{item.title}</span>
                      <span className="product-sku">{item.sku}</span>
                    </div>
                  </div>
                </td>
                <td className="changes-cell">{item.changes}</td>
                <td className="time-cell">{item.updatedAt}</td>
                <td>
                  <span className={`status-pill ${item.status === 'Ready' ? 'ready' : 'pending'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="text-right">
                  <button className="btn-link">
                    <span>Inspect</span>
                    <ArrowUpRight size={14} />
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