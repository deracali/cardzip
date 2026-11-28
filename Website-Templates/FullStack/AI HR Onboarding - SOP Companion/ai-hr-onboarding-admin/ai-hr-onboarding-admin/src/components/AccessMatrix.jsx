import React, { useState } from 'react'


const initialMatrixData = [
  {
    id: 'engineering',
    category: 'Engineering',
    access: { Eng: true, Sales: false, HR: false },
  },
  {
    id: 'sales',
    category: 'Sales Playbooks',
    access: { Eng: false, Sales: true, HR: false },
  },
  {
    id: 'hr',
    category: 'HR Policies',
    access: { Eng: true, Sales: true, HR: true },
  },
  {
    id: 'finance',
    category: 'Finance & Legal',
    access: { Eng: false, Sales: false, HR: true },
  },
]

export default function AccessMatrix() {
  const [matrix, setMatrix] = useState(initialMatrixData)

  const toggleAccess = (rowId, role) => {
    setMatrix((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? {
              ...row,
              access: {
                ...row.access,
                [role]: !row.access[role],
              },
            }
          : row
      )
    )
  }

  return (
    <div className="access-matrix-card">
      {/* Header */}
      <div className="matrix-header">
        <div className="title-group">
          <h2>Access Matrix</h2>
          <p className="subtitle">Visibility by role</p>
        </div>
        <div className="lock-icon-box" aria-label="Security policy enabled">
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
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
      </div>

      {/* Matrix Table */}
      <div className="matrix-content">
        {/* Table Column Headers */}
        <div className="matrix-column-headers">
          <span className="col-header empty-col"></span>
          <span className="col-header">Eng</span>
          <span className="col-header">Sales</span>
          <span className="col-header">HR</span>
        </div>

        {/* Rows */}
        <div className="matrix-rows">
          {matrix.map((row) => (
            <div key={row.id} className="matrix-row">
              <span className="row-title">{row.category}</span>
              <div className="toggles-group">
                {['Eng', 'Sales', 'HR'].map((role) => {
                  const isChecked = row.access[role]
                  return (
                    <button
                      key={role}
                      type="button"
                      role="switch"
                      aria-checked={isChecked}
                      className={`toggle-switch ${isChecked ? 'active' : ''}`}
                      onClick={() => toggleAccess(row.id, role)}
                    >
                      <span className="toggle-thumb" />
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Pill */}
      <div className="matrix-footer">
        <svg
          className="shield-icon"
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <span className="footer-text">
          SSO + SCIM enforced • 4 roles
        </span>
      </div>
    </div>
  )
}