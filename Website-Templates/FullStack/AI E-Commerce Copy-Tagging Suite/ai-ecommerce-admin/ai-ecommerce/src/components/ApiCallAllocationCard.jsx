import React from 'react';

const stores = [
  {
    name: 'LuxeApparel.co',
    percentage: 72,
    color: '#f59e0b', // Amber/Orange
  },
  {
    name: 'NordicDesign.store',
    percentage: 45,
    color: '#10b981', // Emerald/Green
  },
  {
    name: 'SoleStep-Footwear',
    percentage: 88,
    color: '#ef4444', // Red
  },
  {
    name: 'GlowAura-Beauty',
    percentage: 23,
    color: '#10b981', // Emerald/Green
  },
];

export default function ApiCallAllocationCard() {
  return (
    <div className="allocation-card">
      {/* Header Section */}
      <div className="allocation-header">
        <h3 className="allocation-title">Shopify API Call Allocation</h3>
        <p className="allocation-subtitle">Store allocation consumption states</p>
      </div>

      {/* Progress Bars List */}
      <div className="allocation-list">
        {stores.map((store, index) => (
          <div key={index} className="allocation-item">
            <div className="item-meta">
              <span className="store-name">{store.name}</span>
              <span className="percentage-value" style={{ color: store.color }}>
                {store.percentage}%
              </span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${store.percentage}%`,
                  backgroundColor: store.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}