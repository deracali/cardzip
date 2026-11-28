import React from 'react';
import { RefreshCw } from 'lucide-react';


export default function VectorDBHealthCard() {
  const handleReindex = () => {
    // Action for re-indexing cluster
  };

  return (
    <div className="vdb-card">
      {/* Header Title */}
      <h3 className="vdb-title">Vector DB Health</h3>

      {/* Main Metric Row */}
      <div className="vdb-metric-row">
        <div className="vdb-main-stat">
          <span className="vdb-percentage">99.9%</span>
          <span className="vdb-subtext">Embedding Success Rate</span>
        </div>

        <button className="vdb-reindex-btn" onClick={handleReindex}>
          <RefreshCw size={13} className="vdb-btn-icon" />
          <span>Force Re-index</span>
        </button>
      </div>

      {/* Metrics Row Grid */}
      <div className="vdb-stats-grid">
        <div className="vdb-stat-item">
          <span className="vdb-stat-value">1.2s avg</span>
          <span className="vdb-stat-label">embed time</span>
        </div>
        <div className="vdb-stat-item">
          <span className="vdb-stat-value">847K</span>
          <span className="vdb-stat-label">total vectors</span>
        </div>
        <div className="vdb-stat-item">
          <span className="vdb-stat-value">12ms</span>
          <span className="vdb-stat-label">query p95</span>
        </div>
      </div>

      {/* Cluster Status Indicators */}
      <div className="vdb-clusters-row">
        <div className="vdb-cluster-item">
          <span className="vdb-status-dot"></span>
          <span className="vdb-cluster-name">Pinecone Cluster</span>
        </div>
        <div className="vdb-cluster-item">
          <span className="vdb-status-dot"></span>
          <span className="vdb-cluster-name">Weaviate Cluster</span>
        </div>
      </div>
    </div>
  );
}