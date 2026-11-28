import React, { useState } from 'react'
import {
  Search,
  FileText,
  Filter,
  RefreshCw,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  MoreVertical,
  ExternalLink,
  UploadCloud,
  FileCode,
  HardDrive,
  Video,
  X,
  Layers,
  Sliders,
} from 'lucide-react'



const initialDocuments = [
  {
    id: 'doc-1',
    name: 'Eng_Onboarding_SOP_v2.pdf',
    source: 'Google Drive',
    sourceIcon: 'gdrive',
    department: 'Engineering',
    category: 'SOP',
    fileSize: '4.2 MB',
    chunks: 142,
    lastSynced: '2 mins ago',
    status: 'indexed',
    author: 'Alex Rivera',
  },
  {
    id: 'doc-2',
    name: 'Sales_Commission_Structure_2026.docx',
    source: 'Notion',
    sourceIcon: 'notion',
    department: 'Sales',
    category: 'Policy',
    fileSize: '1.8 MB',
    chunks: 48,
    lastSynced: '18 mins ago',
    status: 'indexed',
    author: 'Sarah Jenkins',
  },
  {
    id: 'doc-3',
    name: 'Loom — Benefits & Paternity Leave Overview.mp4',
    source: 'Loom',
    sourceIcon: 'loom',
    department: 'HR',
    category: 'Video Transcript',
    fileSize: '128 MB',
    chunks: 96,
    lastSynced: '42 mins ago',
    status: 'indexed',
    author: 'Marcus Vance',
  },
  {
    id: 'doc-4',
    name: 'API_Migration_Guide_v3.pdf',
    source: 'Google Drive',
    sourceIcon: 'gdrive',
    department: 'Engineering',
    category: 'Technical',
    fileSize: '8.4 MB',
    chunks: 0,
    lastSynced: '1 hr ago',
    status: 'failed',
    author: 'Elena Rostova',
  },
  {
    id: 'doc-5',
    name: 'Loom — SDR Cold Calling Script Walkthrough.mp4',
    source: 'Loom',
    sourceIcon: 'loom',
    department: 'Sales',
    category: 'Video Transcript',
    fileSize: '210 MB',
    chunks: 112,
    lastSynced: '3 hrs ago',
    status: 'indexed',
    author: 'Marcus Vance',
  },
  {
    id: 'doc-6',
    name: 'HR_Leave_Policy_2026_Draft.docx',
    source: 'Dropbox',
    sourceIcon: 'dropbox',
    department: 'HR',
    category: 'Draft Policy',
    fileSize: '950 KB',
    chunks: 0,
    lastSynced: '5 hrs ago',
    status: 'pending',
    author: 'Sarah Jenkins',
  },
  {
    id: 'doc-7',
    name: 'SOC2_Security_Compliance_Report.pdf',
    source: 'Confluence',
    sourceIcon: 'confluence',
    department: 'Legal & InfoSec',
    category: 'Compliance',
    fileSize: '12.1 MB',
    chunks: 320,
    lastSynced: '1 day ago',
    status: 'indexed',
    author: 'David Chen',
  },
]

export default function DocumentManager() {
  const [documents, setDocuments] = useState(initialDocuments)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [selectedDocs, setSelectedDocs] = useState([])
  const [activeDocModal, setActiveDocModal] = useState(null)
  const [isReindexing, setIsReindexing] = useState(false)

  // Filtered list based on search and filters
  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDept = selectedDepartment === 'All' || doc.department === selectedDepartment
    const matchesStatus = selectedStatus === 'All' || doc.status === selectedStatus
    return matchesSearch && matchesDept && matchesStatus
  })

  // Checkbox Selection
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedDocs(filteredDocs.map((d) => d.id))
    } else {
      setSelectedDocs([])
    }
  }

  const handleSelectDoc = (id) => {
    setSelectedDocs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // Actions
  const handleReindexSingle = (id) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, status: 'syncing', lastSynced: 'Just now' } : doc
      )
    )

    setTimeout(() => {
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === id
            ? { ...doc, status: 'indexed', chunks: doc.chunks || 64, lastSynced: 'Just now' }
            : doc
        )
      )
    }, 1500)
  }

  const handleDeleteDoc = (id) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
    setSelectedDocs((prev) => prev.filter((item) => item !== id))
  }

  const handleBatchDelete = () => {
    setDocuments((prev) => prev.filter((doc) => !selectedDocs.includes(doc.id)))
    setSelectedDocs([])
  }

  const handleBatchReindex = () => {
    setIsReindexing(true)
    setDocuments((prev) =>
      prev.map((doc) =>
        selectedDocs.includes(doc.id) ? { ...doc, status: 'syncing' } : doc
      )
    )

    setTimeout(() => {
      setDocuments((prev) =>
        prev.map((doc) =>
          selectedDocs.includes(doc.id)
            ? { ...doc, status: 'indexed', chunks: doc.chunks || 88, lastSynced: 'Just now' }
            : doc
        )
      )
      setIsReindexing(false)
      setSelectedDocs([])
    }, 2000)
  }

  return (
    <div className="doc-manager-page">
      {/* Top Header */}
      <div className="doc-page-header">
        <div>
          <h1 className="doc-title">Document & Knowledge Index</h1>
          <p className="doc-subtitle">
            Manage ingested company files, monitor vector embedding status, and configure index access controls.
          </p>
        </div>
        <button className="upload-doc-btn">
          <UploadCloud size={16} />
          <span>Manual Upload</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="doc-stats-grid">
        <div className="doc-stat-card">
          <div className="stat-icon-box stat-purple">
            <FileText size={18} />
          </div>
          <div>
            <div className="stat-value">{documents.length} Files</div>
            <div className="stat-label">Total Knowledge Sources</div>
          </div>
        </div>

        <div className="doc-stat-card">
          <div className="stat-icon-box stat-emerald">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <div className="stat-value">
              {documents.filter((d) => d.status === 'indexed').length} Indexed
            </div>
            <div className="stat-label">Active Vector Status</div>
          </div>
        </div>

        <div className="doc-stat-card">
          <div className="stat-icon-box stat-amber">
            <Clock size={18} />
          </div>
          <div>
            <div className="stat-value">
              {documents.filter((d) => d.status === 'pending' || d.status === 'syncing').length} Syncing
            </div>
            <div className="stat-label">In Processing Queue</div>
          </div>
        </div>

        <div className="doc-stat-card">
          <div className="stat-icon-box stat-red">
            <AlertTriangle size={18} />
          </div>
          <div>
            <div className="stat-value">
              {documents.filter((d) => d.status === 'failed').length} Parsing Failed
            </div>
            <div className="stat-label">Action Required</div>
          </div>
        </div>
      </div>

      {/* Controls & Filter Bar */}
      <div className="doc-controls-bar">
        <div className="left-controls">
          <div className="doc-search-box">
            <Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Search documents by name, author, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Department Filter */}
          <div className="filter-select-wrapper">
            <Filter size={14} className="filter-icon" />
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
              <option value="Legal & InfoSec">Legal & InfoSec</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="filter-select-wrapper">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All Statuses</option>
              <option value="indexed">Indexed</option>
              <option value="pending">Pending</option>
              <option value="syncing">Syncing</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        {/* Batch Action Toolbar */}
        {selectedDocs.length > 0 && (
          <div className="batch-actions-bar">
            <span className="batch-count">{selectedDocs.length} selected</span>
            <button
              className="batch-btn batch-reindex"
              onClick={handleBatchReindex}
              disabled={isReindexing}
            >
              <RefreshCw size={12} className={isReindexing ? 'spinning' : ''} />
              Re-index
            </button>
            <button className="batch-btn batch-delete" onClick={handleBatchDelete}>
              <Trash2 size={12} />
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Documents Table */}
      <div className="doc-table-card">
        <table className="doc-table">
          <thead>
            <tr>
              <th style={{ width: '40px' }}>
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={
                    selectedDocs.length === filteredDocs.length && filteredDocs.length > 0
                  }
                />
              </th>
              <th>Document Name</th>
              <th>Source</th>
              <th>Department</th>
              <th>Vector Chunks</th>
              <th>Last Synced</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDocs.map((doc) => {
              const isSelected = selectedDocs.includes(doc.id)

              return (
                <tr key={doc.id} className={isSelected ? 'row-selected' : ''}>
                  <td>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleSelectDoc(doc.id)}
                    />
                  </td>

                  {/* Doc Name & Category */}
                  <td>
                    <div className="doc-title-cell">
                      <FileCode size={16} className="doc-file-icon" />
                      <div>
                        <div className="doc-name">{doc.name}</div>
                        <div className="doc-sub">
                          {doc.category} • {doc.fileSize} • {doc.author}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Source */}
                  <td>
                    <span className="source-badge">
                      {doc.sourceIcon === 'gdrive' && <HardDrive size={12} />}
                      {doc.sourceIcon === 'loom' && <Video size={12} />}
                      {doc.sourceIcon === 'notion' && <Layers size={12} />}
                      {doc.sourceIcon === 'dropbox' && <HardDrive size={12} />}
                      {doc.sourceIcon === 'confluence' && <Layers size={12} />}
                      {doc.source}
                    </span>
                  </td>

                  {/* Department */}
                  <td>
                    <span className="dept-tag">{doc.department}</span>
                  </td>

                  {/* Chunks */}
                  <td>
                    <span className="chunks-text">
                      {doc.chunks > 0 ? `${doc.chunks} vectors` : '—'}
                    </span>
                  </td>

                  {/* Last Synced */}
                  <td>
                    <span className="time-text">{doc.lastSynced}</span>
                  </td>

                  {/* Status Badge */}
                  <td>
                    <span className={`status-pill status-${doc.status}`}>
                      {doc.status === 'indexed' && <CheckCircle2 size={12} />}
                      {doc.status === 'syncing' && <RefreshCw size={12} className="spinning" />}
                      {doc.status === 'pending' && <Clock size={12} />}
                      {doc.status === 'failed' && <AlertTriangle size={12} />}
                      {doc.status}
                    </span>
                  </td>

                  {/* Row Actions */}
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-action-btn"
                        title="Re-index Document"
                        onClick={() => handleReindexSingle(doc.id)}
                      >
                        <RefreshCw size={14} />
                      </button>
                      <button
                        className="icon-action-btn"
                        title="View Details"
                        onClick={() => setActiveDocModal(doc)}
                      >
                        <Sliders size={14} />
                      </button>
                      <button
                        className="icon-action-btn delete-action"
                        title="Delete Document"
                        onClick={() => handleDeleteDoc(doc.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        {filteredDocs.length === 0 && (
          <div className="empty-docs-state">
            <Search size={28} />
            <p>No documents found matching your search or filters.</p>
          </div>
        )}
      </div>

      {/* Document Detail Modal */}
      {activeDocModal && (
        <div className="modal-backdrop">
          <div className="doc-modal">
            <button className="modal-close-btn" onClick={() => setActiveDocModal(null)}>
              <X size={16} />
            </button>

            <div className="modal-header">
              <FileCode size={24} className="modal-doc-icon" />
              <div>
                <h2>{activeDocModal.name}</h2>
                <p>Vector Embedding & Source Metadata</p>
              </div>
            </div>

            <div className="modal-body-grid">
              <div className="modal-info-tile">
                <span className="tile-label">Source Connector</span>
                <span className="tile-value">{activeDocModal.source}</span>
              </div>
              <div className="modal-info-tile">
                <span className="tile-label">Department</span>
                <span className="tile-value">{activeDocModal.department}</span>
              </div>
              <div className="modal-info-tile">
                <span className="tile-label">File Size</span>
                <span className="tile-value">{activeDocModal.fileSize}</span>
              </div>
              <div className="modal-info-tile">
                <span className="tile-label">Vector Chunks</span>
                <span className="tile-value">{activeDocModal.chunks} chunks</span>
              </div>
            </div>

            <div className="chunk-preview-box">
              <div className="chunk-box-header">
                <Layers size={14} /> Vector Index Sample (Chunk #1)
              </div>
              <p className="chunk-sample-text">
                "..."{activeDocModal.name.split('.')[0]} defines company SOP guidelines. All engineers must conduct code reviews prior to staging deployment..."
              </p>
            </div>

            <div className="modal-footer">
              <button
                className="modal-secondary-btn"
                onClick={() => setActiveDocModal(null)}
              >
                Close
              </button>
              <button
                className="modal-primary-btn"
                onClick={() => {
                  handleReindexSingle(activeDocModal.id)
                  setActiveDocModal(null)
                }}
              >
                <RefreshCw size={14} /> Re-Sync & Re-Embed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}