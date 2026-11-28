import React, { useState } from 'react';
import { 
  Building2, 
  ShoppingBag, 
  Users, 
  ShieldCheck, 
  Plus, 
  Search, 
  MoreVertical, 
  ExternalLink,
  CheckCircle,
  AlertCircle
} from 'lucide-react';


const initialTenants = [
  {
    id: 'TNT-001',
    name: 'LuxeApparel Co.',
    domain: 'luxeapparel.myshopify.com',
    plan: 'Enterprise',
    storesConnected: 4,
    usersCount: 18,
    status: 'Active',
    monthlyQuota: '1,000,000 reqs',
    createdAt: 'Jan 12, 2026'
  },
  {
    id: 'TNT-002',
    name: 'Nordic Design Studio',
    domain: 'nordicdesign.myshopify.com',
    plan: 'Pro',
    storesConnected: 2,
    usersCount: 6,
    status: 'Active',
    monthlyQuota: '250,000 reqs',
    createdAt: 'Mar 28, 2026'
  },
  {
    id: 'TNT-003',
    name: 'SoleStep Footwear',
    domain: 'solestep.myshopify.com',
    plan: 'Enterprise',
    storesConnected: 8,
    usersCount: 32,
    status: 'Active',
    monthlyQuota: '2,500,000 reqs',
    createdAt: 'Nov 04, 2025'
  },
  {
    id: 'TNT-004',
    name: 'OmniGear Beauty',
    domain: 'omnigear-beauty.myshopify.com',
    plan: 'Pro',
    storesConnected: 1,
    usersCount: 3,
    status: 'Warning',
    monthlyQuota: '250,000 reqs',
    createdAt: 'Jul 19, 2026'
  },
  {
    id: 'TNT-005',
    name: 'Aura Home Goods',
    domain: 'aurahome.myshopify.com',
    plan: 'Starter',
    storesConnected: 1,
    usersCount: 2,
    status: 'Suspended',
    monthlyQuota: '50,000 reqs',
    createdAt: 'Aug 02, 2026'
  }
];

export default function Tenants() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTenants = initialTenants.filter((tenant) =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="tenants-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Tenant Organizations</h1>
          <p className="page-subtitle">Manage merchant accounts, access permissions, store connections, and API quotas.</p>
        </div>
        <button className="primary-btn">
          <Plus size={16} /> Add New Tenant
        </button>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Total Tenants</span>
            <div className="kpi-icon-box"><Building2 size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">142</span>
            <span className="kpi-badge positive">+12 this month</span>
          </div>
          <span className="kpi-subtext">Active multi-tenant instances</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Connected Stores</span>
            <div className="kpi-icon-box"><ShoppingBag size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">318</span>
            <span className="kpi-badge positive">99.4% Healthy</span>
          </div>
          <span className="kpi-subtext">Shopify OAuth integrations</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Total Provisioned Users</span>
            <div className="kpi-icon-box"><Users size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">1,240</span>
            <span className="kpi-badge neutral">8.7 users / tenant</span>
          </div>
          <span className="kpi-subtext">Role-based access enabled</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">System Compliance</span>
            <div className="kpi-icon-box"><ShieldCheck size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">98.5%</span>
            <span className="kpi-badge positive">Verified</span>
          </div>
          <span className="kpi-subtext">2 tenants pending verification</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="tenants-card">
        {/* Filter Controls */}
        <div className="table-controls">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search tenant name or myshopify domain..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="control-actions">
            <select className="filter-select">
              <option value="all">All Plans</option>
              <option value="enterprise">Enterprise</option>
              <option value="pro">Pro</option>
              <option value="starter">Starter</option>
            </select>
            <select className="filter-select">
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="warning">Warning</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <table className="tenants-table">
          <thead>
            <tr>
              <th>TENANT NAME</th>
              <th>PRIMARY DOMAIN</th>
              <th>PLAN</th>
              <th>STORES</th>
              <th>USERS</th>
              <th>API QUOTA</th>
              <th>STATUS</th>
              <th>CREATED</th>
              <th className="text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredTenants.map((tenant) => (
              <tr key={tenant.id}>
                <td>
                  <div className="tenant-cell">
                    <span className="tenant-name">{tenant.name}</span>
                    <span className="tenant-id">{tenant.id}</span>
                  </div>
                </td>
                <td>
                  <a href={`https://${tenant.domain}`} target="_blank" rel="noreferrer" className="domain-link">
                    {tenant.domain} <ExternalLink size={12} />
                  </a>
                </td>
                <td>
                  <span className={`plan-badge ${tenant.plan.toLowerCase()}`}>
                    {tenant.plan}
                  </span>
                </td>
                <td className="mono-text">{tenant.storesConnected}</td>
                <td className="mono-text">{tenant.usersCount}</td>
                <td className="mono-text">{tenant.monthlyQuota}</td>
                <td>
                  <span className={`status-pill ${tenant.status.toLowerCase()}`}>
                    {tenant.status === 'Active' && <CheckCircle size={12} />}
                    {tenant.status === 'Warning' && <AlertCircle size={12} />}
                    {tenant.status}
                  </span>
                </td>
                <td className="date-cell">{tenant.createdAt}</td>
                <td className="text-right">
                  <button className="action-btn">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}