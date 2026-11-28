import React, { useState } from 'react'
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Phone,
  Globe,
  MessageSquare,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from 'lucide-react'


const initialTenants = [
  {
    id: '1',
    name: 'Rivera HVAC Services',
    owner: 'Carlos Rivera',
    email: 'carlos@riverahvac.com',
    status: 'active',
    channels: ['voice', 'web', 'whatsapp'],
    leadsBooked: 1240,
    monthlyRevenue: 28450,
    joinedDate: 'Jan 15, 2026',
  },
  {
    id: '2',
    name: 'Sunshine Plumbing',
    owner: 'Sarah Jenkins',
    email: 's.jenkins@sunshineplumbing.io',
    status: 'active',
    channels: ['voice', 'whatsapp'],
    leadsBooked: 962,
    monthlyRevenue: 22100,
    joinedDate: 'Feb 02, 2026',
  },
  {
    id: '3',
    name: 'Peak Roofing Co.',
    owner: 'David Miller',
    email: 'contact@peakroofing.com',
    status: 'active',
    channels: ['voice', 'web'],
    leadsBooked: 748,
    monthlyRevenue: 19850,
    joinedDate: 'Mar 10, 2026',
  },
  {
    id: '4',
    name: 'Atlas Electrical',
    owner: 'Mark Vance',
    email: 'mvance@atlaselectrical.net',
    status: 'warning',
    channels: ['voice', 'web'],
    leadsBooked: 612,
    monthlyRevenue: 14300,
    joinedDate: 'Apr 18, 2026',
  },
  {
    id: '5',
    name: 'GreenLeaf Landscaping',
    owner: 'Elena Rostova',
    email: 'info@greenleaflandscaping.org',
    status: 'active',
    channels: ['web', 'whatsapp'],
    leadsBooked: 498,
    monthlyRevenue: 9200,
    joinedDate: 'May 22, 2026',
  },
  {
    id: '6',
    name: 'Apex Garage Doors',
    owner: 'Tom Peterson',
    email: 'tom@apexgaragedoors.com',
    status: 'inactive',
    channels: ['voice'],
    leadsBooked: 112,
    monthlyRevenue: 3400,
    joinedDate: 'Jun 05, 2026',
  },
]

export default function Tenants() {
  const [tenants] = useState(initialTenants)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredTenants = tenants.filter((tenant) => {
    const matchesSearch =
      tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.email.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' || tenant.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="tenants-page">
      {/* Top Header & Actions */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Tenants Directory</h1>
          <p className="page-subtitle">
            Manage active client accounts, channel integrations, and revenue tracking.
          </p>
        </div>
        <button className="btn-primary">
          <Plus size={16} /> Add New Tenant
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="table-controls">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search tenant name, owner, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-box">
          <Filter size={16} className="filter-icon" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="warning">Warning</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Main Tenants Table */}
      <div className="table-container">
        <table className="tenants-table">
          <thead>
            <tr>
              <th>TENANT NAME</th>
              <th>STATUS</th>
              <th>ACTIVE CHANNELS</th>
              <th>LEADS BOOKED</th>
              <th>MONTHLY REVENUE</th>
              <th>JOINED DATE</th>
              <th className="text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredTenants.map((tenant) => (
              <tr key={tenant.id}>
                <td>
                  <div className="tenant-info">
                    <span className="tenant-name">{tenant.name}</span>
                    <span className="tenant-email">{tenant.email}</span>
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${tenant.status}`}>
                    {tenant.status === 'active' && <CheckCircle2 size={12} />}
                    {tenant.status === 'warning' && <AlertTriangle size={12} />}
                    {tenant.status === 'inactive' && <XCircle size={12} />}
                    {tenant.status}
                  </span>
                </td>
                <td>
                  <div className="channel-icons">
                    {tenant.channels.includes('voice') && (
                      <span className="channel-tag" title="Voice Channel">
                        <Phone size={13} />
                      </span>
                    )}
                    {tenant.channels.includes('web') && (
                      <span className="channel-tag" title="Web Integration">
                        <Globe size={13} />
                      </span>
                    )}
                    {tenant.channels.includes('whatsapp') && (
                      <span className="channel-tag" title="WhatsApp Business">
                        <MessageSquare size={13} />
                      </span>
                    )}
                  </div>
                </td>
                <td>
                  <span className="font-semibold">
                    {tenant.leadsBooked.toLocaleString()}
                  </span>
                </td>
                <td>
                  <span className="font-semibold text-emerald">
                    ${tenant.monthlyRevenue.toLocaleString()}
                  </span>
                </td>
                <td>
                  <span className="text-muted">{tenant.joinedDate}</span>
                </td>
                <td className="text-right">
                  <button className="icon-btn" title="Tenant Options">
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