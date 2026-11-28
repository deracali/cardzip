import React from 'react'
import {
  DollarSign,
  Users,
  Cpu,
  TrendingUp,
  Building2,
  Sparkles,
  FileText,
  ArrowUpRight,
  Zap,
} from 'lucide-react'

const overviewTerminalLogs = [
  {
    time: '17:34:02',
    level: 'INFO',
    message: 'GET /v1/generate-listing - 200 OK (1.2s) - Agent: Sarah Jenkins',
    color: 'text-emerald',
  },
  {
    time: '17:33:45',
    level: 'INFO',
    message: 'POST /v1/social-caption - 200 OK (0.4s) - Model: gemini-3.1-flash-lite',
    color: 'text-emerald',
  },
  {
    time: '17:32:10',
    level: 'WARN',
    message: 'POST /v1/virtual-staging - 429 Rate Limit (3.8s) - Photo count: 12',
    color: 'text-amber',
  },
  {
    time: '17:30:15',
    level: 'INFO',
    message: 'POST /v1/generate-listing - 200 OK (1.1s) - Model: gemini-3.5-flash',
    color: 'text-emerald',
  },
]

const mockRecentListings = [
  {
    id: 1,
    title: '742 Evergreen Terrace',
    agent: 'Sarah Jenkins',
    type: 'Luxury Villa',
    status: 'Staged & Published',
    tokens: '1.4k',
    time: '12m ago',
  },
  {
    id: 2,
    title: '1204 Ocean Avenue, Penthouse B',
    agent: 'Marcus Vance',
    type: 'Condo',
    status: 'Drafting Description',
    tokens: '820',
    time: '45m ago',
  },
  {
    id: 3,
    title: '88 Skyline Boulevard',
    agent: 'Elena Rostova',
    type: 'Single Family',
    status: 'Social Posts Ready',
    tokens: '2.1k',
    time: '2h ago',
  },
]

const mockSubscribers = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    agency: 'Apex Luxury Realty',
    plan: 'Pro Agent ($79/mo)',
    status: 'Active',
    date: 'Sep 01, 2026',
  },
  {
    id: 2,
    name: 'Marcus Vance',
    agency: 'Vance & Co. Real Estate',
    plan: 'Brokerage Unlimited ($299/mo)',
    status: 'Active',
    date: 'Aug 28, 2026',
  },
  {
    id: 3,
    name: 'Elena Rostova',
    agency: 'Skyline Properties',
    plan: 'Pro Agent ($79/mo)',
    status: 'Active',
    date: 'Aug 15, 2026',
  },
]

function LocalMetricCard({ title, value, changeText, subtitle, isPositive, icon: Icon, iconColor }) {
  return (
    <div className="card-base metric-card">
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        {Icon && <Icon className={iconColor} size={18} />}
      </div>
      <div className="metric-body">
        <div className="metric-value">{value}</div>
        {changeText && (
          <div className={`metric-change ${isPositive ? 'text-emerald' : 'text-amber'}`}>
            {changeText}
          </div>
        )}
        {subtitle && <div className="metric-subtitle">{subtitle}</div>}
      </div>
    </div>
  )
}

function LocalStatsOverview() {
  return (
    <div className="overview-grid-3">
      <div className="card-base stat-card">
        <div className="stat-icon-wrapper stat-icon-violet">
          <Sparkles size={20} />
        </div>
        <div>
          <div className="stat-label">Total AI Generations</div>
          <div className="stat-value">14,280 Listings</div>
        </div>
      </div>
      <div className="card-base stat-card">
        <div className="stat-icon-wrapper stat-icon-blue">
          <Building2 size={20} />
        </div>
        <div>
          <div className="stat-label">Managed Properties</div>
          <div className="stat-value">342 Active Homes</div>
        </div>
      </div>
      <div className="card-base stat-card">
        <div className="stat-icon-wrapper stat-icon-emerald">
          <Zap size={20} />
        </div>
        <div>
          <div className="stat-label">Avg. Generation Time</div>
          <div className="stat-value">1.1 Seconds</div>
        </div>
      </div>
    </div>
  )
}

function LocalInstantGenerator() {
  return (
    <div className="instant-generator-banner">
      <div>
        <div className="banner-tag">
          <Sparkles size={14} /> AI Real Estate Suite
        </div>
        <h3 className="banner-title">Generate Instant Property Listing & Staging</h3>
        <p className="banner-desc">
          Paste property notes or MLS specs to automatically output full Descriptions, Virtual Staging, and Social Kits.
        </p>
      </div>
      <button className="btn-primary">
        Create New AI Listing <ArrowUpRight size={14} />
      </button>
    </div>
  )
}

function LocalRecentListings() {
  return (
    <div className="card-base">
      <div className="card-header" style={{ justifyContent: 'space-between' }}>
        <h3 className="card-title">
          <Building2 size={16} className="text-violet" /> Recent AI Property Outputs
        </h3>
        <span className="text-zinc-dark" style={{ fontSize: '0.6875rem' }}>Live Workspace Feed</span>
      </div>
      <div>
        {mockRecentListings.map((listing) => (
          <div key={listing.id} className="list-item">
            <div>
              <div style={{ fontWeight: 600, color: '#e4e4e7' }}>{listing.title}</div>
              <div className="text-zinc-dark" style={{ fontSize: '0.625rem' }}>
                {listing.type} • Agent: {listing.agent}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="badge-purple">{listing.status}</span>
              <div className="text-zinc-dark" style={{ fontSize: '0.625rem', marginTop: '0.25rem' }}>
                {listing.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function LocalContentActivity() {
  return (
    <div className="card-base">
      <div className="card-header" style={{ justifyContent: 'space-between' }}>
        <h3 className="card-title">
          <FileText size={16} className="text-blue" /> Content Type Distribution
        </h3>
        <span className="text-zinc-dark" style={{ fontSize: '0.6875rem' }}>This Month</span>
      </div>
      <div className="progress-group">
        <div>
          <div className="progress-header">
            <span>MLS Listing Descriptions</span>
            <span style={{ color: '#f4f4f5', fontWeight: 700 }}>58%</span>
          </div>
          <div className="progress-bg">
            <div className="progress-fill-violet" style={{ width: '58%' }} />
          </div>
        </div>
        <div>
          <div className="progress-header">
            <span>Virtual Staging Prompts</span>
            <span style={{ color: '#f4f4f5', fontWeight: 700 }}>27%</span>
          </div>
          <div className="progress-bg">
            <div className="progress-fill-blue" style={{ width: '27%' }} />
          </div>
        </div>
        <div>
          <div className="progress-header">
            <span>Social Captions & Instagram Reels</span>
            <span style={{ color: '#f4f4f5', fontWeight: 700 }}>15%</span>
          </div>
          <div className="progress-bg">
            <div className="progress-fill-emerald" style={{ width: '15%' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

function LocalGenerationsChart() {
  return (
    <div className="card-base">
      <div className="card-header" style={{ justifyBetween: 'space-between', justifyContent: 'space-between' }}>
        <h3 className="card-title">Daily Generation Volume</h3>
        <span className="text-zinc-dark" style={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>Last 7 Days</span>
      </div>
      <div className="chart-container">
        {[40, 65, 30, 85, 95, 70, 110].map((val, idx) => (
          <div key={idx} className="chart-bar-wrapper">
            <div className="chart-bar" style={{ height: `${(val / 110) * 100}%` }} />
            <span className="text-zinc-dark" style={{ fontSize: '0.625rem', fontFamily: 'monospace' }}>Day {idx + 1}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function LocalTokenCostChart() {
  return (
    <div className="card-base">
      <div className="card-header" style={{ justifyContent: 'space-between' }}>
        <h3 className="card-title">API Token Consumption</h3>
        <span className="text-amber" style={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>Gemini API</span>
      </div>
      <div style={{ fontSize: '0.75rem' }}>
        <div className="cost-row">
          <span className="text-zinc-muted">gemini-3.5-flash</span>
          <span className="text-zinc-light" style={{ fontFamily: 'monospace', fontWeight: 700 }}>$12.10</span>
        </div>
        <div className="cost-row">
          <span className="text-zinc-muted">gemini-3.1-flash-lite</span>
          <span className="text-zinc-light" style={{ fontFamily: 'monospace', fontWeight: 700 }}>$6.32</span>
        </div>
        <div className="cost-row" style={{ borderBottom: 'none' }}>
          <span className="text-zinc-muted" style={{ fontWeight: 600 }}>Total Cost</span>
          <span className="text-amber" style={{ fontFamily: 'monospace', fontWeight: 700 }}>$18.42</span>
        </div>
      </div>
    </div>
  )
}

function LocalHealthTerminal({ logs, fileName }) {
  return (
    <div className="terminal-container">
      <div className="terminal-header">
        <div className="terminal-dots">
          <div className="dot-red" />
          <div className="dot-amber" />
          <div className="dot-emerald" />
          <span className="text-zinc-muted" style={{ fontSize: '0.6875rem', marginLeft: '0.5rem' }}>{fileName}</span>
        </div>
        <span className="text-zinc-dark" style={{ fontSize: '0.625rem' }}>STREAMING</span>
      </div>
      <div className="terminal-body">
        {logs.map((log, index) => (
          <div key={index} className="terminal-line">
            <span className="text-zinc-dark">{log.time}</span>
            <span className={log.color} style={{ fontWeight: 700 }}>{log.level}</span>
            <span style={{ color: '#d4d4d8' }}>{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function LocalSubscriberTable() {
  return (
    <div className="table-container">
      <div style={{ overflowX: 'auto' }}>
        <table className="custom-table">
          <thead>
            <tr>
              <th>Agent / Broker</th>
              <th>Agency</th>
              <th>Subscription Plan</th>
              <th>Joined Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockSubscribers.map((sub) => (
              <tr key={sub.id}>
                <td style={{ fontWeight: 600, color: '#e4e4e7' }}>{sub.name}</td>
                <td className="text-zinc-muted">{sub.agency}</td>
                <td style={{ color: '#d4d4d8' }}>{sub.plan}</td>
                <td className="text-zinc-dark">{sub.date}</td>
                <td>
                  <span className="badge-emerald">{sub.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function Overview() {
  return (
    <div className="overview-container">
      <LocalStatsOverview />
      <LocalInstantGenerator />

      <div className="overview-grid-2">
        <LocalRecentListings />
        <LocalContentActivity />
      </div>

      <div className="telemetry-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">SaaS Admin Telemetry & Real-Time Analytics</h2>
            <p className="section-subtitle">
              Live financial overview, Gemini API token metrics, and streaming system logs.
            </p>
          </div>
          <div className="status-badge">
            <span className="status-dot" />
            All APIs Operational
          </div>
        </div>

        <div className="overview-grid-4">
          <LocalMetricCard
            title="Monthly Recurring Revenue"
            value="$4,850 / mo"
            changeText="+12% growth vs last month"
            isPositive={true}
            icon={DollarSign}
            iconColor="text-emerald"
          />
          <LocalMetricCard
            title="Active Subscribers"
            value="82 Agents"
            subtitle="6 Brokerage Teams / 76 Individual"
            icon={Users}
            iconColor="text-violet"
          />
          <LocalMetricCard
            title="Gemini API Cost (This Mo.)"
            value="$18.42"
            changeText="-4.1% cost efficiency"
            isPositive={true}
            icon={Cpu}
            iconColor="text-amber"
          />
          <LocalMetricCard
            title="Gross Margin Percentage"
            value="96.2%"
            subtitle="Net Margin after compute overhead"
            icon={TrendingUp}
            iconColor="text-emerald"
          />
        </div>

        <div className="overview-grid-charts">
          <LocalGenerationsChart />
          <LocalTokenCostChart />
        </div>

        <LocalHealthTerminal logs={overviewTerminalLogs} fileName="live_gemini_api_stream.log" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#e4e4e7' }}>
            Recent Subscriber Subscriptions
          </h3>
          <LocalSubscriberTable />
        </div>
      </div>
    </div>
  )
}