import React, { useState } from 'react'

const initialExportHistory = [
  {
    id: 'EXP-2026-089',
    title: 'Enterprise Cloud Migration RFP Response',
    format: 'PDF',
    exportedBy: 'Alex Chen',
    exportedAt: '2026-09-04 14:32',
    fileSize: '4.2 MB',
    status: 'Completed',
    downloadCount: 3,
  },
  {
    id: 'EXP-2026-088',
    title: 'Q3 Vendor Security Assessment Compliance Pack',
    format: 'DOCX',
    exportedBy: 'Sarah Jenkins',
    exportedAt: '2026-09-03 09:15',
    fileSize: '1.8 MB',
    status: 'Completed',
    downloadCount: 1,
  },
  {
    id: 'EXP-2026-087',
    title: 'SOC 2 Type II Audit Mapping & Clauses Summary',
    format: 'XLSX',
    exportedBy: 'Marcus Brody',
    exportedAt: '2026-09-01 16:45',
    fileSize: '890 KB',
    status: 'Completed',
    downloadCount: 5,
  },
  {
    id: 'EXP-2026-086',
    title: 'Master Service Agreement Addendum Draft',
    format: 'DOCX',
    exportedBy: 'Alex Chen',
    exportedAt: '2026-08-28 11:20',
    fileSize: '650 KB',
    status: 'Archived',
    downloadCount: 0,
  },
  {
    id: 'EXP-2026-085',
    title: 'GDPR Data Governance & Processing Records',
    format: 'PDF',
    exportedBy: 'Sarah Jenkins',
    exportedAt: '2026-08-25 10:05',
    fileSize: '3.1 MB',
    status: 'Completed',
    downloadCount: 2,
  },
]

export default function ExportHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFormat, setSelectedFormat] = useState('All')
  const [history, setHistory] = useState(initialExportHistory)

  const formats = ['All', 'PDF', 'DOCX', 'XLSX']

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.exportedBy.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFormat =
      selectedFormat === 'All' || item.format === selectedFormat

    return matchesSearch && matchesFormat
  })

  return (
    <div className="export-history-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Export History</h1>
          <p className="page-subtitle">
            Track, audit, and re-download previously generated RFP responses and compliance reports
          </p>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="history-stats-grid">
        <div className="stat-card">
          <span className="stat-label">TOTAL EXPORTS</span>
          <span className="stat-value">89</span>
          <span className="stat-subtext">This calendar year</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">STORAGE GENERATED</span>
          <span className="stat-value">24.8 GB</span>
          <span className="stat-subtext">Across all formats</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">MOST POPULAR FORMAT</span>
          <span className="stat-value">PDF (64%)</span>
          <span className="stat-subtext">Followed by DOCX (28%)</span>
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
            placeholder="Search by title, ID, or user..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="format-pills">
          {formats.map((fmt) => (
            <button
              key={fmt}
              className={`pill-btn ${selectedFormat === fmt ? 'active' : ''}`}
              onClick={() => setSelectedFormat(fmt)}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* History Table */}
      <div className="history-table-card">
        <table className="history-table">
          <thead>
            <tr>
              <th>EXPORT RECORD</th>
              <th>FORMAT</th>
              <th>FILE SIZE</th>
              <th>EXPORTED BY</th>
              <th>DATE & TIME</th>
              <th>STATUS</th>
              <th className="text-right">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="record-info">
                    <span className="record-id">{item.id}</span>
                    <span className="record-title">{item.title}</span>
                  </div>
                </td>
                <td>
                  <span className={`format-badge format-${item.format.toLowerCase()}`}>
                    {item.format}
                  </span>
                </td>
                <td>
                  <span className="meta-text">{item.fileSize}</span>
                </td>
                <td>
                  <span className="user-name">{item.exportedBy}</span>
                </td>
                <td>
                  <span className="meta-text">{item.exportedAt}</span>
                </td>
                <td>
                  <span className={`status-tag status-${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
                <td className="text-right">
                  <button className="btn-download-file">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredHistory.length === 0 && (
          <div className="empty-state">
            <p>No export logs match your filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}