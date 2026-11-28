import React, { useState } from 'react'
import { Plus, Search, Filter, Phone, MessageSquare, Megaphone, MoreVertical, Building2 } from 'lucide-react'


const initialTenants = [
  { id: 1, name: 'Ace Plumbing Co.', category: 'Plumbing & Drainage', phone: '+1 (555) 234-5678', channels: ['WA', 'Call'], activeJobs: 312, totalRevenue: '$8,450', status: 'Active' },
  { id: 2, name: 'Valley HVAC Pros', category: 'Heating & Air Conditioning', phone: '+1 (555) 876-5432', channels: ['Call', 'Ads'], activeJobs: 284, totalRevenue: '$7,200', status: 'Active' },
  { id: 3, name: 'QuickFix Electrical', category: 'Electrical Services', phone: '+1 (555) 345-6789', channels: ['WA', 'Ads'], activeJobs: 210, totalRevenue: '$5,900', status: 'Active' },
  { id: 4, name: 'Summit Roofing', category: 'Roofing & Gutters', phone: '+1 (555) 901-2345', channels: ['Call'], activeJobs: 185, totalRevenue: '$5,100', status: 'Active' },
  { id: 5, name: 'CleanPro Services', category: 'Commercial Cleaning', phone: '+1 (555) 456-7890', channels: ['WA'], activeJobs: 142, totalRevenue: '$3,800', status: 'Paused' },
  { id: 6, name: 'Apex Garage Doors', category: 'Garage Door Repair', phone: '+1 (555) 678-9012', channels: ['Call', 'WA'], activeJobs: 98, totalRevenue: '$2,450', status: 'Active' },
]

export default function TenantsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTenants = initialTenants.filter(t =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="tenants-container">
      {/* Top Header Bar */}
      <div className="tenants-header">
        <div>
          <h2 className="tenants-title">Tenants Directory</h2>
          <p className="tenants-subtitle">Manage client profiles, lead integration channels, and revenue metrics.</p>
        </div>
        <button className="add-tenant-btn">
          <Plus size={16} />
          <span>Add New Tenant</span>
        </button>
      </div>

      {/* Control Bar: Search & Filters */}
      <div className="tenants-controls">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search tenants or service category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="control-actions">
          <button className="filter-btn">
            <Filter size={14} />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Tenants Table */}
      <div className="table-card">
        <table className="tenants-table">
          <thead>
            <tr>
              <th>Tenant & Category</th>
              <th>Contact Phone</th>
              <th className="text-center">Connected Channels</th>
              <th className="text-right">Active Jobs</th>
              <th className="text-right">Total Revenue</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTenants.map((tenant) => (
              <tr key={tenant.id}>
                <td>
                  <div className="tenant-profile font-semibold">
                    <div className="tenant-avatar">
                      <Building2 size={16} />
                    </div>
                    <div>
                      <div className="tenant-name">{tenant.name}</div>
                      <div className="tenant-category">{tenant.category}</div>
                    </div>
                  </div>
                </td>
                <td className="text-subtle font-mono">{tenant.phone}</td>
                <td>
                  <div className="badge-group justify-center">
                    {tenant.channels.includes('WA') && (
                      <span className="channel-badge badge-wa">
                        <MessageSquare size={10} /> WA
                      </span>
                    )}
                    {tenant.channels.includes('Call') && (
                      <span className="channel-badge badge-call">
                        <Phone size={10} /> Call
                      </span>
                    )}
                    {tenant.channels.includes('Ads') && (
                      <span className="channel-badge badge-ads">
                        <Megaphone size={10} /> Ads
                      </span>
                    )}
                  </div>
                </td>
                <td className="text-right font-medium">{tenant.activeJobs}</td>
                <td className="text-right text-emerald font-bold">{tenant.totalRevenue}</td>
                <td>
                  <span className={`status-pill ${tenant.status === 'Active' ? 'pill-success' : 'pill-warning'}`}>
                    {tenant.status}
                  </span>
                </td>
                <td className="text-right">
                  <button className="icon-action-btn" aria-label="Tenant Options">
                    <MoreVertical size={16} />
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