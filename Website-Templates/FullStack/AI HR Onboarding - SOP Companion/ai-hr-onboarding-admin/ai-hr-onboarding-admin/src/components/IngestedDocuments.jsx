import React, { useState } from 'react'


const initialDocuments = [
  {
    id: 1,
    name: 'Eng_Onboarding_...',
    type: 'pdf',
    source: 'PDF',
    department: 'Engineering',
    deptColor: 'blue',
    lastSynced: '2 min ago',
    status: 'Indexed',
    statusType: 'green',
  },
  {
    id: 2,
    name: 'Sales_Commissio...',
    type: 'doc',
    source: 'Doc',
    department: 'Sales',
    deptColor: 'orange',
    lastSynced: '18 min ago',
    status: 'Indexed',
    statusType: 'green',
  },
  {
    id: 3,
    name: 'Loom — Benefits ...',
    type: 'video',
    source: 'Loom',
    department: 'HR',
    deptColor: 'pink',
    lastSynced: '42 min ago',
    status: 'Indexed',
    statusType: 'green',
  },
  {
    id: 4,
    name: 'API_Migration_Ru...',
    type: 'pdf',
    source: 'PDF',
    department: 'Engineering',
    deptColor: 'blue',
    lastSynced: '1 hr ago',
    status: 'Failed',
    statusType: 'red',
  },
  {
    id: 5,
    name: 'Loom — SDR Col...',
    type: 'video',
    source: 'Loom',
    department: 'Sales',
    deptColor: 'orange',
    lastSynced: '3 hrs ago',
    status: 'Indexed',
    statusType: 'green',
  },
  {
    id: 6,
    name: 'HR_Leave_Policy_...',
    type: 'doc',
    source: 'Doc',
    department: 'HR',
    deptColor: 'pink',
    lastSynced: '5 hrs ago',
    status: 'Pending',
    statusType: 'amber',
  },
]

export default function IngestedDocuments() {
  const [searchTerm, setSearchTerm] = useState('')

  const renderFileIcon = (type) => {
    switch (type) {
      case 'video':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 7l-7 5 7 5V7z" />
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
          </svg>
        )
      case 'doc':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="2" width="16" height="20" rx="2" />
            <line x1="8" y1="6" x2="16" y2="6" />
            <line x1="8" y1="10" x2="16" y2="10" />
            <line x1="8" y1="14" x2="12" y2="14" />
          </svg>
        )
      default: // pdf
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
        )
    }
  }

  const filteredDocs = initialDocuments.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="ingested-documents-container">
      {/* Header Bar */}
      <div className="table-header">
        <div className="title-section">
          <h2>Ingested Documents</h2>
          <p className="summary-text">
            138 indexed • 3 pending • 1 failed
          </p>
        </div>

        <div className="header-controls">
          {/* Search Box */}
          <div className="search-input-wrapper">
            <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filter Button */}
          <button className="filter-btn">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Documents Table */}
      <div className="table-wrapper">
        <table className="documents-table">
          <thead>
            <tr>
              <th>File Name</th>
              <th>Source</th>
              <th>Department</th>
              <th>Last Synced</th>
              <th>Vector Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDocs.map((doc) => (
              <tr key={doc.id}>
                {/* File Name */}
                <td className="file-name-cell">
                  <div className="file-icon-box">
                    {renderFileIcon(doc.type)}
                  </div>
                  <span className="file-title">{doc.name}</span>
                </td>

                {/* Source */}
                <td className="source-cell">{doc.source}</td>

                {/* Department */}
                <td>
                  <span className={`dept-badge dept-${doc.deptColor}`}>
                    {doc.department}
                  </span>
                </td>

                {/* Last Synced */}
                <td className="time-cell">{doc.lastSynced}</td>

                {/* Vector Status */}
                <td>
                  <span className={`status-badge status-${doc.statusType}`}>
                    {doc.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="actions-cell">
                  <button className="action-icon-btn" aria-label="Refresh">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21.5 2v6h-6" />
                      <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                    </svg>
                  </button>
                  <button className="action-icon-btn" aria-label="More options">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="19" cy="12" r="1" />
                      <circle cx="5" cy="12" r="1" />
                    </svg>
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