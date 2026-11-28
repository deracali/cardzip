import React, { useState } from 'react';


const callData = [
  {
    id: 1,
    rep: {
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      status: 'Live now',
      isLive: true,
    },
    prospect: {
      name: 'Northwind Traders',
      deal: '$84K · Negotiation',
    },
    platform: 'Zoom',
    duration: '42:18',
    talkListen: { talk: 38, listen: 62 },
    objections: { count: 3, label: 'Pricing x2, Timing' },
    statusCheck: 'green',
  },
  {
    id: 2,
    rep: {
      name: 'David Okafor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      status: 'Live now',
      isLive: true,
    },
    prospect: {
      name: 'Verselia Inc',
      deal: '$120K · Proposal',
    },
    platform: 'Meet',
    duration: '31:05',
    talkListen: { talk: 45, listen: 55 },
    objections: { count: 2, label: 'Budget, Authority' },
    statusCheck: 'amber',
  },
  {
    id: 3,
    rep: {
      name: 'Maria Santos',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      status: 'Processed 12m ago',
      isLive: false,
    },
    prospect: {
      name: 'CloudNine Co',
      deal: '$45K · Discovery',
    },
    platform: 'Zoom',
    duration: '28:44',
    talkListen: { talk: 52, listen: 48 },
    objections: { count: 1, label: 'Need' },
    statusCheck: 'green',
  },
  {
    id: 4,
    rep: {
      name: 'James Park',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
      status: 'Processed 12m ago',
      isLive: false,
    },
    prospect: {
      name: 'Datawise Labs',
      deal: '$210K · Closing',
    },
    platform: 'Zoom',
    duration: '55:02',
    talkListen: { talk: 34, listen: 66 },
    objections: { count: 4, label: 'Pricing x3, Risk' },
    statusCheck: 'red',
  },
  {
    id: 5,
    rep: {
      name: 'Aisha Bello',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
      status: 'Processed 12m ago',
      isLive: false,
    },
    prospect: {
      name: 'Brightline SaaS',
      deal: '$68K · Demo',
    },
    platform: 'Meet',
    duration: '36:19',
    talkListen: { talk: 41, listen: 59 },
    objections: { clean: true },
    statusCheck: 'green',
  },
  {
    id: 6,
    rep: {
      name: 'Tom Becker',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80',
      status: 'Processed 12m ago',
      isLive: false,
    },
    prospect: {
      name: 'Helios Energy',
      deal: '$95K · Negotiation',
    },
    platform: 'Zoom',
    duration: '47:51',
    talkListen: { talk: 49, listen: 51 },
    objections: { count: 2, label: 'Timing x2' },
    statusCheck: 'amber',
  },
];

export default function LiveCallQueueTable() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="call-queue-container">
      {/* Header Bar */}
      <div className="table-header">
        <div className="header-title-group">
          <h2 className="table-title">Live Call Queue & Team Analytics</h2>
          <span className="live-pill">
            <span className="live-dot"></span> 2 LIVE
          </span>
        </div>
        <div className="header-meta">
          <span className="meta-text">38 active · 214 today</span>
        </div>
      </div>

      {/* Filter Row */}
      <div className="filters-row">
        <div className="filter-group">
          <button className="filter-btn">
            <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Rep: All</span>
            <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <button className="filter-btn">
            <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
            <span>Deal Stage</span>
            <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <button className="filter-btn">
            <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Date</span>
            <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <button className="filter-btn">
            <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
              <line x1="4" y1="22" x2="4" y2="15" />
            </svg>
            <span>Objection</span>
            <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>

        <button className="reset-btn">
          <svg className="reset-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M23 4v6h-6" />
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
          </svg>
          <span>Reset</span>
        </button>
      </div>

      {/* Table Section */}
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>REPRESENTATIVE</th>
              <th>PROSPECT</th>
              <th>PLATFORM</th>
              <th>DURATION</th>
              <th>TALK / LISTEN</th>
              <th>OBJECTIONS</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {callData.map((row) => (
              <tr key={row.id}>
                {/* Representative */}
                <td>
                  <div className="rep-cell">
                    <img src={row.rep.avatar} alt={row.rep.name} className="avatar" />
                    <div>
                      <div className="rep-name-row">
                        <span className="rep-name">{row.rep.name}</span>
                        {row.rep.isLive && <span className="red-dot"></span>}
                      </div>
                      <span className={`rep-status ${row.rep.isLive ? 'live-text' : ''}`}>
                        {row.rep.status}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Prospect */}
                <td>
                  <div className="prospect-cell">
                    <span className="prospect-name">{row.prospect.name}</span>
                    <span className="prospect-deal">{row.prospect.deal}</span>
                  </div>
                </td>

                {/* Platform */}
                <td>
                  <span className={`platform-tag platform-${row.platform.toLowerCase()}`}>
                    <svg className="platform-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                    </svg>
                    {row.platform}
                  </span>
                </td>

                {/* Duration */}
                <td>
                  <span className="duration-text">{row.duration}</span>
                </td>

                {/* Talk / Listen Split */}
                <td>
                  <div className="talk-listen-cell">
                    <div className="split-bar">
                      <div className="cyan-bar" style={{ width: `${row.talkListen.talk}%` }}></div>
                      <div className="green-bar" style={{ width: `${row.talkListen.listen}%` }}></div>
                    </div>
                    <span className="split-labels">
                      {row.talkListen.talk}:{row.talkListen.listen}
                    </span>
                  </div>
                </td>

                {/* Objections */}
                <td>
                  {row.objections.clean ? (
                    <span className="clean-badge">— Clean</span>
                  ) : (
                    <div className="objection-cell">
                      <span className="objection-pill">
                        <svg className="flag-icon" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z" />
                        </svg>
                        {row.objections.count}
                      </span>
                      <span className="objection-label">{row.objections.label}</span>
                    </div>
                  )}
                </td>

                {/* Status Indicator */}
                <td className="status-cell">
                  {row.statusCheck === 'green' && (
                    <svg className="check-icon status-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                  {row.statusCheck === 'amber' && (
                    <span className="amber-dot-indicator">C</span>
                  )}
                  {row.statusCheck === 'red' && (
                    <svg className="alert-icon status-red" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer / Pagination */}
      <div className="table-footer">
        <span className="page-info">Page 1 of 36</span>
        <div className="pagination">
          <button
            className={`page-num ${currentPage === 1 ? 'active' : ''}`}
            onClick={() => setCurrentPage(1)}
          >
            1
          </button>
          <button
            className={`page-num ${currentPage === 2 ? 'active' : ''}`}
            onClick={() => setCurrentPage(2)}
          >
            2
          </button>
          <button
            className={`page-num ${currentPage === 3 ? 'active' : ''}`}
            onClick={() => setCurrentPage(3)}
          >
            3
          </button>
          <button className="next-btn">Next ›</button>
        </div>
      </div>
    </div>
  );
}