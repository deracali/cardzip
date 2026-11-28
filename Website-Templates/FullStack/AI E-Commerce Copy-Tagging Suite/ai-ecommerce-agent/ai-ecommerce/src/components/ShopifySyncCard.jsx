import React from 'react'
import { RefreshCw } from 'lucide-react'

const queueItems = [
  {
    id: '1',
    title: 'Vintage Denim Jacket',
    sku: 'SKU-4821',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=150&auto=format&fit=crop&q=80',
    status: 'Ready',
  },
  {
    id: '2',
    title: 'Graphic Logo Hoodie',
    sku: 'SKU-8824',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=150&auto=format&fit=crop&q=80',
    status: 'Ready',
  },
  {
    id: '3',
    title: 'Retro Corduroy Cap',
    sku: 'SKU-1102',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=150&auto=format&fit=crop&q=80',
    status: 'Ready',
  },
  {
    id: '4',
    title: 'Cargo Work Pants',
    sku: 'SKU-7751',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=150&auto=format&fit=crop&q=80',
    status: 'Ready',
  },
]

export default function SyncQueueCard() {
  return (
    <div className="sync-queue-card">
      {/* Header */}
      <div className="sync-header">
        <div className="sync-title-group">
          <h3 className="sync-title">Sync Queue</h3>
          <span className="live-dot" />
        </div>
        <span className="sync-count">82 updates pending</span>
      </div>

      {/* Queue List */}
      <div className="sync-list">
        {queueItems.map((item) => (
          <div key={item.id} className="sync-item">
            <div className="item-info">
              <img src={item.image} alt={item.title} className="item-img" />
              <div className="item-details">
                <h4 className="item-title">{item.title}</h4>
                <span className="item-sku">{item.sku}</span>
              </div>
            </div>
            <span className="status-badge">{item.status}</span>
          </div>
        ))}
      </div>

      {/* Action Button */}
      <button className="sync-btn">
        <RefreshCw size={16} />
        <span>Sync 82 SKUs to Shopify</span>
      </button>
    </div>
  )
}