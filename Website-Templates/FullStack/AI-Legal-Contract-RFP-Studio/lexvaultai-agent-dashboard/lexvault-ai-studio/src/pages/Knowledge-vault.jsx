import React, { useState } from 'react'

const initialFiles = [
  {
    id: 1,
    name: 'NDA_Standard_2024.docx',
    category: 'Legal Agreements',
    size: '142 KB',
    uploadedBy: 'Alex Chen',
    uploadedAt: '10m ago',
    clausesExtracted: 18,
    status: 'Indexed',
  },
  {
    id: 2,
    name: 'Security_Overview_ISO.pdf',
    category: 'Security & Compliance',
    size: '2.4 MB',
    uploadedBy: 'Sarah Jenkins',
    uploadedAt: '1h ago',
    clausesExtracted: 42,
    status: 'Indexed',
  },
  {
    id: 3,
    name: 'Master_Service_Agreement_Draft.docx',
    category: 'Contracts',
    size: '410 KB',
    uploadedBy: 'Marcus Brody',
    uploadedAt: 'Yesterday',
    clausesExtracted: 35,
    status: 'Indexed',
  },
  {
    id: 4,
    name: 'SOC2_TypeII_Audit_Report_2024.pdf',
    category: 'Audit Reports',
    size: '5.1 MB',
    uploadedBy: 'Alex Chen',
    uploadedAt: '3 days ago',
    clausesExtracted: 89,
    status: 'Indexed',
  },
  {
    id: 5,
    name: 'GDPR_Data_Processing_Addendum.pdf',
    category: 'Privacy & Data',
    size: '820 KB',
    uploadedBy: 'Sarah Jenkins',
    uploadedAt: '1 week ago',
    clausesExtracted: 27,
    status: 'Indexed',
  },
]

export default function KnowledgeVaultPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [filesList, setFilesList] = useState(initialFiles)

  const categories = [
    'All',
    'Legal Agreements',
    'Security & Compliance',
    'Contracts',
    'Audit Reports',
    'Privacy & Data',
  ]

  const filteredFiles = filesList.filter((file) => {
    const matchesSearch =
      file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      selectedCategory === 'All' || file.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const handleDelete = (id) => {
    setFilesList((prev) => prev.filter((file) => file.id !== id))
  }

  return (
    <div className="vault-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Knowledge Vault</h1>
          <p className="page-subtitle">
            Upload and manage reference documents, legal clauses, and audit logs
          </p>
        </div>
      </div>

      {/* Main Grid: Upload Dropzone & Stats */}
      <div className="vault-top-grid">
        <div className="upload-dropzone-large">
          <div className="cloud-icon">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
              <path d="M12 12v9" />
              <path d="m16 16-4-4-4 4" />
            </svg>
          </div>
          <p className="dropzone-title">Drag & drop compliance documents here</p>
          <p className="dropzone-subtext">
            Supports .pdf, .docx, .xlsx up to 50MB. Automatic clause extraction enabled.
          </p>
          <button className="btn-browse">Browse Files</button>
        </div>

        <div className="vault-summary-card">
          <h3 className="summary-title">Vault Index Status</h3>
          <div className="summary-stat">
            <span className="stat-label">Total Documents Indexed</span>
            <span className="stat-val">142</span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Extracted Clauses</span>
            <span className="stat-val">1,240</span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Storage Used</span>
            <span className="stat-val">1.2 GB / 10 GB</span>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="controls-bar">
        <div className="search-box">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#64748b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search documents or uploaders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Files Table */}
      <div className="vault-table-card">
        <table className="vault-table">
          <thead>
            <tr>
              <th>DOCUMENT NAME</th>
              <th>CATEGORY</th>
              <th>SIZE</th>
              <th>EXTRACTED CLAUSES</th>
              <th>UPLOADED BY</th>
              <th>STATUS</th>
              <th className="text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredFiles.map((file) => (
              <tr key={file.id}>
                <td>
                  <div className="doc-cell">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                    <span className="doc-name">{file.name}</span>
                  </div>
                </td>
                <td>
                  <span className="cat-badge">{file.category}</span>
                </td>
                <td>
                  <span className="doc-meta">{file.size}</span>
                </td>
                <td>
                  <span className="clauses-count">{file.clausesExtracted} clauses</span>
                </td>
                <td>
                  <div className="uploader-info">
                    <span className="uploader-name">{file.uploadedBy}</span>
                    <span className="doc-meta">{file.uploadedAt}</span>
                  </div>
                </td>
                <td>
                  <span className="status-indexed">Indexed</span>
                </td>
                <td className="text-right">
                  <button
                    className="btn-icon-delete"
                    onClick={() => handleDelete(file.id)}
                    aria-label="Delete document"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredFiles.length === 0 && (
          <div className="empty-state">
            <p>No documents found matching your filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}