import React, { useState } from 'react'
import {
  Search,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  X,
  Sliders,
  Database,
  ArrowRight,
} from 'lucide-react'


const initialConnectors = [
  {
    id: 'gdrive',
    name: 'Google Drive',
    category: 'Cloud Storage',
    description: 'Sync docs, slides, and shared team folders automatically.',
    icon: 'https://cdn-icons-png.flaticon.com/512/2965/2965327.png',
    status: 'connected',
    lastSync: '18 mins ago',
    fileTypes: ['PDF', 'DOCX', 'SLIDES'],
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Knowledge Base',
    description: 'Import wikis, SOP databases, and company engineering docs.',
    icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968885.png',
    status: 'connected',
    lastSync: '1 hour ago',
    fileTypes: ['Pages', 'Databases'],
  },
  {
    id: 'loom',
    name: 'Loom',
    category: 'Video & Audio',
    description: 'Transcribe screen recordings, onboarding videos, and demos.',
    icon: 'https://cdn.iconscout.com/icon/free/png-256/free-loom-logo-icon-download-in-svg-png-gif-file-formats--social-media-technology-company-brand-vol-4-pack-logos-icons-3030043.png',
    status: 'connected',
    lastSync: '42 mins ago',
    fileTypes: ['Transcripts', 'MP4'],
  },
  {
    id: 'slack',
    name: 'Slack Workspace',
    category: 'Communication',
    description: 'Index public announcement channels and Q&A threads.',
    icon: 'https://cdn-icons-png.flaticon.com/512/3800/3800024.png',
    status: 'disconnected',
    lastSync: 'Never',
    fileTypes: ['Messages', 'Threads'],
  },
  {
    id: 'confluence',
    name: 'Confluence',
    category: 'Knowledge Base',
    description: 'Sync technical spaces, product requirements, and architecture.',
    icon: 'https://cdn.iconscout.com/icon/free/png-256/free-confluence-logo-icon-download-in-svg-png-gif-file-formats--technology-social-media-company-brand-vol-2-pack-logos-icons-3029906.png',
    status: 'disconnected',
    lastSync: 'Never',
    fileTypes: ['Spaces', 'Articles'],
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    category: 'Cloud Storage',
    description: 'Ingest company PDFs, handbook revisions, and contracts.',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174845.png',
    status: 'disconnected',
    lastSync: 'Never',
    fileTypes: ['PDF', 'Zip', 'Docs'],
  },
  {
    id: 'github',
    name: 'GitHub Repos',
    category: 'Code & Docs',
    description: 'Index Markdown readmes, developer SOPs, and API docs.',
    icon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
    status: 'disconnected',
    lastSync: 'Never',
    fileTypes: ['Markdown', 'Code'],
  },
  {
    id: 'intercom',
    name: 'Intercom Help Desk',
    category: 'Customer Support',
    description: 'Pull public support articles and help center FAQs into context.',
    icon: 'https://cdn.iconscout.com/icon/free/png-256/free-intercom-logo-icon-download-in-svg-png-gif-file-formats--technology-social-media-company-brand-vol-4-pack-logos-icons-3030022.png',
    status: 'disconnected',
    lastSync: 'Never',
    fileTypes: ['Articles', 'FAQs'],
  },
]

const categories = ['All', 'Cloud Storage', 'Knowledge Base', 'Video & Audio', 'Communication', 'Code & Docs']

export default function AddConnector() {
  const [connectors, setConnectors] = useState(initialConnectors)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeModal, setActiveModal] = useState(null)
  const [syncInterval, setSyncInterval] = useState('15min')
  const [isConnecting, setIsConnecting] = useState(false)

  const filteredConnectors = connectors.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleOpenConnectModal = (connector) => {
    setActiveModal(connector)
  }

  const handleCloseModal = () => {
    setActiveModal(null)
    setIsConnecting(false)
  }

  const handleConfirmConnect = () => {
    setIsConnecting(true)
    setTimeout(() => {
      setConnectors((prev) =>
        prev.map((c) =>
          c.id === activeModal.id
            ? { ...c, status: 'connected', lastSync: 'Just now' }
            : c
        )
      )
      setIsConnecting(false)
      handleCloseModal()
    }, 1200)
  }

  const handleDisconnect = (id) => {
    setConnectors((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: 'disconnected', lastSync: 'Never' }
          : c
      )
    )
  }

  return (
    <div className="add-connector-page">
      {/* Top Header */}
      <div className="connector-page-header">
        <div>
          <h1 className="connector-title">Connected Data Sources</h1>
          <p className="connector-subtitle">
            Integrate your company tools to automatically ingest documents, SOPs, and video transcripts into the AI Knowledge Base.
          </p>
        </div>
        <div className="active-count-badge">
          <Database size={14} />
          <span>{connectors.filter((c) => c.status === 'connected').length} Active Connectors</span>
        </div>
      </div>

      {/* Controls Bar: Search & Category Pills */}
      <div className="connector-controls-bar">
        <div className="connector-search-box">
          <Search size={14} className="search-icon" />
          <input
            type="text"
            placeholder="Search connectors (Drive, Notion, Loom...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="category-filter-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Connectors */}
      <div className="connectors-grid">
        {filteredConnectors.map((connector) => {
          const isConnected = connector.status === 'connected'

          return (
            <div key={connector.id} className={`connector-card ${isConnected ? 'connected' : ''}`}>
              <div className="card-top-row">
                <div className="icon-wrapper">
                  <img src={connector.icon} alt={connector.name} className="connector-icon-img" />
                </div>

                <span className={`status-tag ${connector.status}`}>
                  {isConnected ? (
                    <>
                      <CheckCircle2 size={12} /> Connected
                    </>
                  ) : (
                    'Not Connected'
                  )}
                </span>
              </div>

              <div className="card-body">
                <h3 className="connector-name">{connector.name}</h3>
                <span className="category-badge">{connector.category}</span>
                <p className="connector-desc">{connector.description}</p>
              </div>

              {/* Supported File Types Tags */}
              <div className="file-types-list">
                {connector.fileTypes.map((type) => (
                  <span key={type} className="file-type-pill">{type}</span>
                ))}
              </div>

              {/* Card Footer Actions */}
              <div className="card-footer">
                {isConnected ? (
                  <>
                    <div className="sync-info">
                      <RefreshCw size={12} className="sync-spin-icon" />
                      <span>Last sync: {connector.lastSync}</span>
                    </div>
                    <button
                      className="disconnect-btn"
                      onClick={() => handleDisconnect(connector.id)}
                    >
                      Disconnect
                    </button>
                  </>
                ) : (
                  <button
                    className="connect-btn"
                    onClick={() => handleOpenConnectModal(connector)}
                  >
                    <span>Connect source</span>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Connection Modal */}
      {activeModal && (
        <div className="modal-backdrop">
          <div className="connector-modal">
            <button className="modal-close-btn" onClick={handleCloseModal}>
              <X size={16} />
            </button>

            <div className="modal-header">
              <img src={activeModal.icon} alt={activeModal.name} className="modal-icon-img" />
              <div>
                <h2>Connect {activeModal.name}</h2>
                <p>Grant permission to ingest documents into the Knowledge Vector Index</p>
              </div>
            </div>

            <div className="modal-body">
              <div className="input-group">
                <label>Auto-Sync Interval</label>
                <select
                  value={syncInterval}
                  onChange={(e) => setSyncInterval(e.target.value)}
                  className="modal-select"
                >
                  <option value="15min">Every 15 minutes (Recommended)</option>
                  <option value="1hr">Every hour</option>

                  <option value="daily">Once a day</option>
                  <option value="manual">Manual sync only</option>
                </select>
              </div>

              <div className="permission-box">
                <div className="permission-title">
                  <Sliders size={14} /> Permissions & Data Scope
                </div>
                <ul>
                  <li>Read-only access to documents and file content</li>
                  <li>Automatic background indexing for vector search</li>
                  <li>SSL / TLS 256-bit OAuth2 authentication security</li>
                </ul>
              </div>
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={handleCloseModal}>
                Cancel
              </button>
              <button
                className="confirm-connect-btn"
                onClick={handleConfirmConnect}
                disabled={isConnecting}
              >
                {isConnecting ? (
                  <>
                    <RefreshCw size={14} className="spinning" /> Authenticating...
                  </>
                ) : (
                  <>
                    <span>Authenticate & Connect</span>
                    <ExternalLink size={14} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}