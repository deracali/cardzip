import React, { useState } from 'react';
import { 
  TrendingUp, Users, DollarSign, Activity, Calendar, 
  Download, Filter, ChevronRight, ArrowUpRight, ArrowDownRight 
} from 'lucide-react';

const servicePerformance = [
  { name: 'Facial Contouring', category: 'Surgical & Aesthetics', volume: 142, revenue: '$284,000', growth: '+14.2%', status: 'up' },
  { name: 'Porcelain Veneers', category: 'Cosmetic Dentistry', volume: 98, revenue: '$245,000', growth: '+22.5%', status: 'up' },
  { name: 'Botox & Dermal Fillers', category: 'Injectables', volume: 312, revenue: '$187,200', growth: '+8.1%', status: 'up' },
  { name: 'Invisalign Setup', category: 'Orthodontics', volume: 64, revenue: '$128,000', growth: '-3.4%', status: 'down' },
  { name: 'IPL Laser Resurfacing', category: 'Laser Care', volume: 88, revenue: '$105,600', growth: '+5.7%', status: 'up' },
];

export default function PatientServicesAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('This Month');

  return (
    <div className="analytics-page-wrapper">
      {/* Top Header */}
      <header className="analytics-header">
        <div>
          <div className="breadcrumb">Analytics <ChevronRight size={12} /> Patient & Services</div>
          <h1 className="page-title">Patient Services Analytics</h1>
          <p className="page-subtitle">Service line efficiency, procedure revenue, and patient acquisition metrics</p>
        </div>
        <div className="header-actions">
          <div className="time-select-wrapper">
            <Calendar size={14} />
            <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
              <option>Last 7 Days</option>
              <option>This Month</option>
              <option>Last Quarter</option>
              <option>Year to Date</option>
            </select>
          </div>
          <button className="btn-primary"><Download size={14} /> Export Report</button>
        </div>
      </header>

      {/* Metric Cards Grid */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">TOTAL PROCEDURE REVENUE</span>
            <div className="icon-wrapper green"><DollarSign size={16} /></div>
          </div>
          <div className="metric-value">$949,800</div>
          <div className="metric-footer green">
            <ArrowUpRight size={14} /> <span>+12.4% vs previous period</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">TOTAL COMPLETED SERVICES</span>
            <div className="icon-wrapper blue"><Activity size={16} /></div>
          </div>
          <div className="metric-value">704</div>
          <div className="metric-footer green">
            <ArrowUpRight size={14} /> <span>+8.2% procedure volume</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">ACTIVE PATIENT COUNT</span>
            <div className="icon-wrapper purple"><Users size={16} /></div>
          </div>
          <div className="metric-value">1,248</div>
          <div className="metric-footer green">
            <ArrowUpRight size={14} /> <span>184 new onboardings</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">AVG. CASE VALUE</span>
            <div className="icon-wrapper orange"><TrendingUp size={16} /></div>
          </div>
          <div className="metric-value">$1,349</div>
          <div className="metric-footer red">
            <ArrowDownRight size={14} /> <span>-1.1% treatment ticket</span>
          </div>
        </div>
      </div>

      {/* Main Analytics Breakdown */}
      <div className="analytics-body-grid">
        {/* Table Card */}
        <div className="table-card">
          <div className="card-header-row">
            <h3 className="card-title">Top Performing Service Lines</h3>
            <button className="btn-secondary"><Filter size={13} /> Filter Services</button>
          </div>
          <table className="analytics-table">
            <thead>
              <tr>
                <th>SERVICE NAME</th>
                <th>CATEGORY</th>
                <th>VOLUME</th>
                <th>REVENUE</th>
                <th>GROWTH</th>
              </tr>
            </thead>
            <tbody>
              {servicePerformance.map((row, idx) => (
                <tr key={idx}>
                  <td className="font-bold">{row.name}</td>
                  <td className="text-muted">{row.category}</td>
                  <td>{row.volume} cases</td>
                  <td className="font-bold">{row.revenue}</td>
                  <td>
                    <span className={`growth-pill ${row.status}`}>
                      {row.growth}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Breakdown Card */}
        <div className="breakdown-card">
          <h3 className="card-title">Demographic Distribution</h3>
          <div className="demo-list">
            <div className="demo-item">
              <div className="demo-label-row">
                <span>Aesthetics & Facial</span>
                <span className="font-bold">42%</span>
              </div>
              <div className="bar-track"><div className="bar-fill teal" style={{ width: '42%' }}></div></div>
            </div>
            <div className="demo-item">
              <div className="demo-label-row">
                <span>Cosmetic Dentistry</span>
                <span className="font-bold">31%</span>
              </div>
              <div className="bar-track"><div className="bar-fill blue" style={{ width: '31%' }}></div></div>
            </div>
            <div className="demo-item">
              <div className="demo-label-row">
                <span>Injectables & Fillers</span>
                <span className="font-bold">18%</span>
              </div>
              <div className="bar-track"><div className="bar-fill purple" style={{ width: '18%' }}></div></div>
            </div>
            <div className="demo-item">
              <div className="demo-label-row">
                <span>Orthodontics</span>
                <span className="font-bold">9%</span>
              </div>
              <div className="bar-track"><div className="bar-fill orange" style={{ width: '9%' }}></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}