import React from 'react'

const files = [
  {
    name: 'NDA_Standard_2024.docx',
    size: '142 KB',
    time: '10m ago',
  },
  {
    name: 'Security_Overview_ISO.pdf',
    size: '2.4 MB',
    time: '1h ago',
  },
  {
    name: 'Master_Service_Agreement_Draft.docx',
    size: '410 KB',
    time: 'Yesterday',
  },
]

export default function KnowledgeVault() {
  return (
    <div className="vault-card">
      <h3 className="vault-title">Knowledge Vault</h3>

      {/* Drag and Drop Zone */}
      <div className="upload-dropzone">
        <div className="cloud-icon">
          <svg
            width="28"
            height="28"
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
        <p className="dropzone-text">Drag & drop files here</p>
        <span className="dropzone-subtext">Supports .pdf, .docx, .xlsx</span>
      </div>

      {/* Recently Added Section */}
      <div className="recent-section">
        <h4 className="section-subtitle">RECENTLY ADDED</h4>

        <ul className="file-list">
          {files.map((file, idx) => (
            <li key={idx} className="file-item">
              <div className="file-icon">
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
              </div>

              <div className="file-info">
                <span className="file-name">{file.name}</span>
                <span className="file-meta">
                  {file.size} • {file.time}
                </span>
              </div>

              <button className="btn-delete" aria-label="Delete file">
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
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}