import React, { useState } from 'react'


const initialUsers = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    email: 'sarah.j@realtyexecs.com',
    plan: 'Enterprise',
    status: 'Active',
    joined: 'Jan 12, 2024',
    listingsCount: 42,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    name: 'Marcus Vance',
    email: 'm.vance@primeproperties.io',
    plan: 'Pro',
    status: 'Active',
    joined: 'Feb 04, 2024',
    listingsCount: 18,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    name: 'Elena Rostova',
    email: 'elena@rostovagroup.com',
    plan: 'Pro',
    status: 'Active',
    joined: 'Mar 19, 2024',
    listingsCount: 29,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    name: 'David Miller',
    email: 'david.m@freelancerealty.com',
    plan: 'Free',
    status: 'Canceled',
    joined: 'Apr 02, 2024',
    listingsCount: 3,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
  },
]

export default function UsersSubscriptions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [planFilter, setPlanFilter] = useState('All')

  const filteredUsers = initialUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPlan = planFilter === 'All' || user.plan === planFilter

    return matchesSearch && matchesPlan
  })

  return (
    <div className="users-subscriptions-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Users & Subscriptions</h1>
          <p className="page-subtitle">Manage customer accounts, active subscriptions, and user tiers.</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="metrics-row">
        <div className="metric-card">
          <span className="metric-label">Total Active Subscribers</span>
          <span className="metric-value">1,284</span>
          <span className="metric-subtext">+12% from last month</span>
        </div>
        <div className="metric-card">
          <span className="metric-label">Pro Tier Users</span>
          <span className="metric-value">842</span>
          <span className="metric-subtext">65% of total userbase</span>
        </div>
        <div className="metric-card">
          <span className="metric-label">Enterprise Tier Users</span>
          <span className="metric-value">194</span>
          <span className="metric-subtext">15% of total userbase</span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="controls-bar">
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search user name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-pills">
          {['All', 'Enterprise', 'Pro', 'Free'].map((plan) => (
            <button
              key={plan}
              className={`filter-pill ${planFilter === plan ? 'active' : ''}`}
              onClick={() => setPlanFilter(plan)}
            >
              {plan}
            </button>
          ))}
        </div>
      </div>

      {/* Users Data Table */}
      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Subscription Plan</th>
              <th>Status</th>
              <th>Listings Generated</th>
              <th>Joined Date</th>
              <th className="actions-cell">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="user-cell">
                    <img src={user.avatar} alt={user.name} className="user-avatar" />
                    <div className="user-details">
                      <span className="user-name">{user.name}</span>
                      <span className="user-email">{user.email}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`plan-badge ${user.plan.toLowerCase()}`}>
                    {user.plan}
                  </span>
                </td>
                <td>
                  <span className={`status-pill ${user.status.toLowerCase()}`}>
                    <span className="status-dot"></span>
                    {user.status}
                  </span>
                </td>
                <td>{user.listingsCount} Listings</td>
                <td>{user.joined}</td>
                <td className="actions-cell">
                  <button className="btn-action-sm">Manage Account</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}