import React from 'react'


const sources = [
  {
    id: 'gdrive',
    title: 'Google Drive',
    stats: '68 files • 2.4 GB',
    statusText: 'Syncing... 82%',
    statusType: 'purple',
    actionText: 'Sync Now',
    actionVariant: 'primary-purple',
    isHighlighted: true,
    // Drive Icon
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: 'pdf',
    title: 'PDF Batch Upload',
    stats: '41 files • 890 MB',
    statusText: 'Last sync 18 min ago',
    statusType: 'green',
    actionText: 'Upload Batch',
    actionVariant: 'outline',
    isHighlighted: false,
    // File/PDF Icon
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
  },
  {
    id: 'loom',
    title: 'Loom Workspace',
    stats: '33 videos • transcribed',
    statusText: '1 failed transcript',
    statusType: 'pink',
    actionText: 'Sync Now',
    actionVariant: 'outline',
    isHighlighted: false,
    // Video Icon
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 7l-7 5 7 5V7z" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
]

export default function IngestionHub() {
  return (
    <div className="ingestion-hub">
      {/* Header Bar */}
      <div className="ingestion-header">
        <div className="ingestion-title-group">
          <h2>Ingestion Hub</h2>
          <p className="ingestion-sub">
            3 sources connected • auto-sync every 15 min
          </p>
        </div>
        <div className="ingestion-header-actions">
          <span className="live-sync-pill">
            <span className="pill-dot" />
            Live sync
          </span>
          <button className="manage-btn">Manage</button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="sources-grid">
        {sources.map((source) => (
          <div
            key={source.id}
            className={`source-card ${source.isHighlighted ? 'highlighted' : ''}`}
          >
            {/* Top row: Icon + Status */}
            <div className="card-top">
              <div className="source-icon-box">{source.icon}</div>
              <span className={`status-badge status-${source.statusType}`}>
                <span className="badge-dot" />
                {source.statusText}
              </span>
            </div>

            {/* Middle row: Info */}
            <div className="card-body">
              <h3 className="source-name">{source.title}</h3>
              <p className="source-stats">{source.stats}</p>
            </div>

            {/* Bottom row: Actions */}
            <div className="card-actions">
              <button className={`action-btn ${source.actionVariant}`}>
                {source.actionText}
              </button>
              <button className="settings-btn" aria-label="Settings">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="21" x2="4" y2="14" />
                  <line x1="4" y1="10" x2="4" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12" y2="3" />
                  <line x1="20" y1="21" x2="20" y2="16" />
                  <line x1="20" y1="12" x2="20" y2="3" />
                  <line x1="1" y1="14" x2="7" y2="14" />
                  <line x1="9" y1="8" x2="15" y2="8" />
                  <line x1="17" y1="16" x2="23" y2="16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Active Sync Progress Banner */}
      <div className="sync-banner">
        <div className="sync-banner-left">
          <svg className="spinner-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="2" x2="12" y2="6" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
            <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
            <line x1="2" y1="12" x2="6" y2="12" />
            <line x1="18" y1="12" x2="22" y2="12" />
            <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
            <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
          </svg>
          <span className="sync-text">
            Syncing Google Drive — <span className="folder-name">Q3 enablement folder</span>
          </span>
        </div>

        <div className="sync-banner-right">
          <span className="progress-details">82% • 14/22 files</span>
          <button className="pause-btn">Pause</button>
        </div>

        {/* Progress Bar Track & Fill */}
        <div className="progress-track">
          <div className="progress-fill" style={{ width: '82%' }} />
        </div>
      </div>
    </div>
  )
}