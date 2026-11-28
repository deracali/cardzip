import React, { useState } from 'react';
import { 
  TrendingUp, Users, DollarSign, Activity, Calendar, 
  Download, Filter, ChevronRight, ArrowUpRight, ArrowDownRight,
  BarChart2, PieChart, RefreshCw
} from 'lucide-react';


const performanceData = [
  { metric: 'AI Diagnostic Accuracy', current: '98.4%', target: '95.0%', status: 'exceeded', change: '+1.2%' },
  { metric: 'Avg. Patient Triage Time', current: '2.4 min', target: '5.0 min', status: 'exceeded', change: '-45s' },
  { metric: 'Case Conversion Rate', current: '76.8%', target: '70.0%', status: 'exceeded', change: '+4.3%' },
  { metric: 'Patient Satisfaction (NPS)', current: '92', target: '85', status: 'exceeded', change: '+3 pts' },
  { metric: 'Scan Processing Latency', current: '1.1 sec', target: '2.0 sec', status: 'exceeded', change: '-0.3s' },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('This Month');

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <div>
          <div className="breadcrumb">Dashboard <ChevronRight size={12} /> Analytics</div>
          <h1 className="page-title">Clinic Performance & Analytics</h1>
          <p className="page-subtitle">Real-time clinical throughput, AI precision metrics, and practice performance</p>
        </div>
        <div className="header-actions">
          <div className="select-box-wrapper">
            <Calendar size={14} />
            <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
              <option>Today</option>
              <option>Last 7 Days</option>
              <option>This Month</option>
              <option>This Quarter</option>
            </select>
          </div>
          <button className="btn-primary"><Download size={14} /> Export Report</button>
        </div>
      </header>

      {/* Metric Cards */}
      <div className="stats-kpi-grid">
        <div className="kpi-card">
          <div className="kpi-card-header">
            <span className="kpi-label">TOTAL CLINICAL REVENUE</span>
            <div className="kpi-icon-badge green"><DollarSign size={16} /></div>
          </div>
          <div className="kpi-number">$949,800</div>
          <div className="kpi-trend positive"><ArrowUpRight size={14} /> +12.4% vs last month</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-header">
            <span className="kpi-label">PROCEDURES COMPLETED</span>
            <div className="kpi-icon-badge blue"><Activity size={16} /></div>
          </div>
          <div className="kpi-number">704</div>
          <div className="kpi-trend positive"><ArrowUpRight size={14} /> +8.2% volume</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-header">
            <span className="kpi-label">ACTIVE PATIENTS</span>
            <div className="kpi-icon-badge purple"><Users size={16} /></div>
          </div>
          <div className="kpi-number">1,248</div>
          <div className="kpi-trend positive"><ArrowUpRight size={14} /> +184 new</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-header">
            <span className="kpi-label">AI AUTO-APPROVAL RATE</span>
            <div className="kpi-icon-badge teal"><TrendingUp size={16} /></div>
          </div>
          <div className="kpi-number">68.4%</div>
          <div className="kpi-trend positive"><ArrowUpRight size={14} /> +3.1% automation</div>
        </div>
      </div>

      {/* Main Analytics Content Grid */}
      <div className="analytics-grid">
        {/* Key Operational Targets Table */}
        <div className="card-panel">
          <div className="card-panel-header">
            <div>
              <h3 className="card-panel-title">Operational Benchmarks</h3>
              <p className="card-panel-subtitle">Target metrics vs actual clinical output</p>
            </div>
            <button className="btn-secondary"><RefreshCw size={13} /> Refresh</button>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>METRIC KEY</th>
                <th>CURRENT ACTUAL</th>
                <th>TARGET BENCHMARK</th>
                <th>CHANGE</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {performanceData.map((row, i) => (
                <tr key={i}>
                  <td className="font-semibold">{row.metric}</td>
                  <td className="font-bold">{row.current}</td>
                  <td className="text-muted">{row.target}</td>
                  <td className="text-teal font-semibold">{row.change}</td>
                  <td>
                    <span className="badge-status-teal">Optimal</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Category Share Breakdown */}
        <div className="card-panel">
          <div className="card-panel-header">
            <h3 className="card-panel-title">Procedure Volume Share</h3>
          </div>

          <div className="volume-share-list">
            <div className="share-item">
              <div className="share-info">
                <span>Facial Aesthetics</span>
                <span className="font-bold">42%</span>
              </div>
              <div className="share-bar-track">
                <div className="share-bar-fill teal" style={{ width: '42%' }}></div>
              </div>
            </div>

            <div className="share-item">
              <div className="share-info">
                <span>Cosmetic Dentistry</span>
                <span className="font-bold">31%</span>
              </div>
              <div className="share-bar-track">
                <div className="share-bar-fill blue" style={{ width: '31%' }}></div>
              </div>
            </div>

            <div className="share-item">
              <div className="share-info">
                <span>Injectables & Fillers</span>
                <span className="font-bold">18%</span>
              </div>
              <div className="share-bar-track">
                <div className="share-bar-fill purple" style={{ width: '18%' }}></div>
              </div>
            </div>

            <div className="share-item">
              <div className="share-info">
                <span>Orthodontics</span>
                <span className="font-bold">9%</span>
              </div>
              <div className="share-bar-track">
                <div className="share-bar-fill orange" style={{ width: '9%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}