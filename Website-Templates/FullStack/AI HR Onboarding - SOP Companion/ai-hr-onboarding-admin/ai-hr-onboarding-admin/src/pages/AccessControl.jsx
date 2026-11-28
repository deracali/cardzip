import React, { useState } from 'react'
import {
  Shield,
  Users,
  Lock,
  Plus,
  Search,
  Check,
  X,
  Sliders,
  Building,
  Key,
  ChevronRight,
  AlertCircle,
  UserPlus,
} from 'lucide-react'


const initialRoles = [
  {
    id: 'role-1',
    name: 'Knowledge Admin',
    usersCount: 3,
    description: 'Full administrative access to vector indexes, OAuth connectors, and security policies.',
    permissions: {
      manageConnectors: true,
      manageDocuments: true,
      viewAuditLogs: true,
      modifyRBAC: true,
      queryVectorEngine: true,
    },
  },
  {
    id: 'role-2',
    name: 'Department Lead',
    usersCount: 8,
    description: 'Can manage department-specific knowledge bases and resolve unanswered query gap alerts.',
    permissions: {
      manageConnectors: false,
      manageDocuments: true,
      viewAuditLogs: false,
      modifyRBAC: false,
      queryVectorEngine: true,
    },
  },
  {
    id: 'role-3',
    name: 'Standard Employee',
    usersCount: 142,
    description: 'Read-only access to query published knowledge bases within assigned department scope.',
    permissions: {
      manageConnectors: false,
      manageDocuments: false,
      viewAuditLogs: false,
      modifyRBAC: false,
      queryVectorEngine: true,
    },
  },
]

const initialMembers = [
  {
    id: 'mem-1',
    name: 'Samuel Calistus',
    email: 'samuel@company.com',
    department: 'Engineering',
    role: 'Knowledge Admin',
    status: 'Active',
  },
  {
    id: 'mem-2',
    name: 'Marcus Vance',
    email: 'marcus.vance@company.com',
    department: 'Human Resources',
    role: 'Department Lead',
    status: 'Active',
  },
  {
    id: 'mem-3',
    name: 'Sarah Jenkins',
    email: 'sarah.j@company.com',
    department: 'Sales',
    role: 'Department Lead',
    status: 'Active',
  },
  {
    id: 'mem-4',
    name: 'Alex Rivera',
    email: 'alex.rivera@company.com',
    department: 'Engineering',
    role: 'Standard Employee',
    status: 'Active',
  },
]

export default function AccessControl() {
  const [activeTab, setActiveTab] = useState('matrix')
  const [roles, setRoles] = useState(initialRoles)
  const [members, setMembers] = useState(initialMembers)
  const [searchQuery, setSearchQuery] = useState('')
  const [showInviteModal, setShowInviteModal] = useState(false)
  
  // New User Form State
  const [newEmail, setNewEmail] = useState('')
  const [newRole, setNewRole] = useState('Standard Employee')
  const [newDepartment, setNewDepartment] = useState('Engineering')

  const handleTogglePermission = (roleId, permKey) => {
    setRoles((prevRoles) =>
      prevRoles.map((role) => {
        if (role.id === roleId) {
          return {
            ...role,
            permissions: {
              ...role.permissions,
              [permKey]: !role.permissions[permKey],
            },
          }
        }
        return role
      })
    )
  }

  const handleInviteUser = (e) => {
    e.preventDefault()
    if (!newEmail) return

    const newMemberObj = {
      id: `mem-${Date.now()}`,
      name: newEmail.split('@')[0].replace('.', ' '),
      email: newEmail,
      department: newDepartment,
      role: newRole,
      status: 'Active',
    }

    setMembers([newMemberObj, ...members])
    setNewEmail('')
    setShowInviteModal(false)
  }

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.department.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="access-control-page">
      {/* Header */}
      <div className="access-header">
        <div>
          <h1 className="access-title">Access Control & Permissions</h1>
          <p className="access-subtitle">
            Configure Role-Based Access Control (RBAC), fine-tune document isolation policies, and manage user scope.
          </p>
        </div>

        <button className="invite-user-btn" onClick={() => setShowInviteModal(true)}>
          <UserPlus size={15} />
          <span>Invite Member</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="access-tabs-bar">
        <button
          className={`access-tab ${activeTab === 'matrix' ? 'active' : ''}`}
          onClick={() => setActiveTab('matrix')}
        >
          <Shield size={15} />
          <span>Permissions Matrix</span>
        </button>

        <button
          className={`access-tab ${activeTab === 'members' ? 'active' : ''}`}
          onClick={() => setActiveTab('members')}
        >
          <Users size={15} />
          <span>Team Members ({members.length})</span>
        </button>

        <button
          className={`access-tab ${activeTab === 'departments' ? 'active' : ''}`}
          onClick={() => setActiveTab('departments')}
        >
          <Building size={15} />
          <span>Vector Isolation Policies</span>
        </button>
      </div>

      {/* TAB 1: PERMISSIONS MATRIX */}
      {activeTab === 'matrix' && (
        <div className="matrix-container">
          <div className="matrix-table-card">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th style={{ width: '300px' }}>Permission Capability</th>
                  {roles.map((role) => (
                    <th key={role.id} style={{ textAlign: 'center' }}>
                      <div className="role-header-cell">
                        <span className="role-name-text">{role.name}</span>
                        <span className="role-user-count">{role.usersCount} Assigned</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="capability-cell">
                    <strong>Manage OAuth Connectors</strong>
                    <span>Connect Google Drive, Notion, Loom, or Slack integrations.</span>
                  </td>
                  {roles.map((role) => (
                    <td key={role.id} style={{ textAlign: 'center' }}>
                      <button
                        className={`perm-toggle-btn ${role.permissions.manageConnectors ? 'granted' : 'denied'}`}
                        onClick={() => handleTogglePermission(role.id, 'manageConnectors')}
                      >
                        {role.permissions.manageConnectors ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="capability-cell">
                    <strong>Document & Vector Management</strong>
                    <span>Upload, trigger re-indexing, or delete knowledge documents.</span>
                  </td>
                  {roles.map((role) => (
                    <td key={role.id} style={{ textAlign: 'center' }}>
                      <button
                        className={`perm-toggle-btn ${role.permissions.manageDocuments ? 'granted' : 'denied'}`}
                        onClick={() => handleTogglePermission(role.id, 'manageDocuments')}
                      >
                        {role.permissions.manageDocuments ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="capability-cell">
                    <strong>View Security Audit Logs</strong>
                    <span>Access system telemetry, vector search logs, and user activity.</span>
                  </td>
                  {roles.map((role) => (
                    <td key={role.id} style={{ textAlign: 'center' }}>
                      <button
                        className={`perm-toggle-btn ${role.permissions.viewAuditLogs ? 'granted' : 'denied'}`}
                        onClick={() => handleTogglePermission(role.id, 'viewAuditLogs')}
                      >
                        {role.permissions.viewAuditLogs ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="capability-cell">
                    <strong>Modify Platform RBAC</strong>
                    <span>Edit role permissions and manage global workspace settings.</span>
                  </td>
                  {roles.map((role) => (
                    <td key={role.id} style={{ textAlign: 'center' }}>
                      <button
                        className={`perm-toggle-btn ${role.permissions.modifyRBAC ? 'granted' : 'denied'}`}
                        onClick={() => handleTogglePermission(role.id, 'modifyRBAC')}
                      >
                        {role.permissions.modifyRBAC ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="capability-cell">
                    <strong>Query Vector Engine</strong>
                    <span>Perform natural language semantic searches against knowledge vector store.</span>
                  </td>
                  {roles.map((role) => (
                    <td key={role.id} style={{ textAlign: 'center' }}>
                      <button
                        className={`perm-toggle-btn ${role.permissions.queryVectorEngine ? 'granted' : 'denied'}`}
                        onClick={() => handleTogglePermission(role.id, 'queryVectorEngine')}
                      >
                        {role.permissions.queryVectorEngine ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: MEMBERS DIRECTORY */}
      {activeTab === 'members' && (
        <div className="members-container">
          <div className="members-search-bar">
            <div className="search-input-box">
              <Search size={14} className="search-icon" />
              <input
                type="text"
                placeholder="Search team members by name, email, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="members-table-card">
            <table className="members-table">
              <thead>
                <tr>
                  <th>User Details</th>
                  <th>Department</th>
                  <th>Assigned Role</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member.id}>
                    <td>
                      <div className="user-info-cell">
                        <span className="user-name">{member.name}</span>
                        <span className="user-email">{member.email}</span>
                      </div>
                    </td>

                    <td>
                      <span className="dept-tag">{member.department}</span>
                    </td>

                    <td>
                      <select
                        className="role-select-inline"
                        value={member.role}
                        onChange={(e) => {
                          const updatedRole = e.target.value
                          setMembers((prev) =>
                            prev.map((m) => (m.id === member.id ? { ...m, role: updatedRole } : m))
                          )
                        }}
                      >
                        <option value="Knowledge Admin">Knowledge Admin</option>
                        <option value="Department Lead">Department Lead</option>
                        <option value="Standard Employee">Standard Employee</option>
                      </select>
                    </td>

                    <td>
                      <span className="status-pill active">{member.status}</span>
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <button className="manage-member-btn">Edit Scope</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: VECTOR ISOLATION POLICIES */}
      {activeTab === 'departments' && (
        <div className="dept-policy-container">
          <div className="dept-grid">
            <div className="dept-card">
              <div className="dept-card-header">
                <Building size={18} className="dept-icon" />
                <h3>Engineering Vector Space</h3>
              </div>
              <p>Contains API specs, architecture diagrams, and deployment SOPs.</p>
              <div className="dept-setting">
                <span>Access Rule:</span>
                <strong>Engineering, Product</strong>
              </div>
              <div className="dept-setting">
                <span>Enforce Department Filter:</span>
                <span className="badge-enabled">Strict Isolation</span>
              </div>
            </div>

            <div className="dept-card">
              <div className="dept-card-header">
                <Building size={18} className="dept-icon" />
                <h3>Human Resources Vector Space</h3>
              </div>
              <p>Contains payroll guides, benefits policies, and employee handbooks.</p>
              <div className="dept-setting">
                <span>Access Rule:</span>
                <strong>HR Only (Sensitive)</strong>
              </div>
              <div className="dept-setting">
                <span>Enforce Department Filter:</span>
                <span className="badge-enabled">Strict Isolation</span>
              </div>
            </div>

            <div className="dept-card">
              <div className="dept-card-header">
                <Building size={18} className="dept-icon" />
                <h3>Sales & Marketing Space</h3>
              </div>
              <p>Contains sales playbooks, competitor matrices, and pitch decks.</p>
              <div className="dept-setting">
                <span>Access Rule:</span>
                <strong>Global Company Access</strong>
              </div>
              <div className="dept-setting">
                <span>Enforce Department Filter:</span>
                <span className="badge-disabled">Public Workspace</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INVITE MEMBER MODAL */}
      {showInviteModal && (
        <div className="modal-backdrop">
          <div className="invite-modal">
            <button className="close-modal-btn" onClick={() => setShowInviteModal(false)}>
              <X size={16} />
            </button>

            <h2>Invite Team Member</h2>
            <p>Grant workspace access and assign department vector permissions.</p>

            <form onSubmit={handleInviteUser}>
              <div className="form-group">
                <label>Work Email Address</label>
                <input
                  type="email"
                  placeholder="employee@company.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  required
                  className="modal-input"
                />
              </div>

              <div className="form-group">
                <label>Department Scope</label>
                <select
                  value={newDepartment}
                  onChange={(e) => setNewDepartment(e.target.value)}
                  className="modal-select"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Sales">Sales</option>
                  <option value="Product">Product</option>
                </select>
              </div>

              <div className="form-group">
                <label>Assigned RBAC Role</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="modal-select"
                >
                  <option value="Standard Employee">Standard Employee</option>
                  <option value="Department Lead">Department Lead</option>
                  <option value="Knowledge Admin">Knowledge Admin</option>
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowInviteModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="submit-invite-btn">
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}