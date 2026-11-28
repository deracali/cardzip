import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  CalendarCheck,
  PhoneCall,
  Sparkles,
  Download,
  Filter,
  BarChart3,
  PieChart as PieIcon,
  ArrowUpRight
} from 'lucide-react';


export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState('analytics');
  const [timeRange, setTimeRange] = useState('30d'); // '7d', '30d', '90d', 'year'

  const kpiData = [
    {
      title: 'Gross Revenue',
      value: '$128,450.00',
      change: '+14.2%',
      isPositive: true,
      subtext: 'vs. previous 30 days'
    },
    {
      title: 'Appointment Conversion',
      value: '78.4%',
      change: '+5.1%',
      isPositive: true,
      subtext: 'Leads to booked appointments'
    },
    {
      title: 'AI Callback Response',
      value: '1.8 mins',
      change: '-32s',
      isPositive: true,
      subtext: 'Avg speed to answer leads'
    },
    {
      title: 'No-Show / Cancel Rate',
      value: '4.2%',
      change: '-1.8%',
      isPositive: true,
      subtext: 'Industry avg is 12%'
    }
  ];

  const conversionFunnel = [
    { stage: 'Inbound Inquiries / Calls', count: 1420, percentage: '100%' },
    { stage: 'AI Verified & Qualified', count: 1180, percentage: '83.1%' },
    { stage: 'Appointments Scheduled', count: 926, percentage: '65.2%' },
    { stage: 'Completed Appointments', count: 887, percentage: '62.4%' }
  ];

  const providerPerformance = [
    { name: 'Dr. Evelyn Harper', patients: 142, revenue: '$64,200', utilization: '94%' },
    { name: 'Dr. James Chen', patients: 118, revenue: '$41,800', utilization: '88%' },
    { name: 'Sarah Jenkins (RDH)', patients: 165, revenue: '$22,450', utilization: '91%' }
  ];

  return (
    <div className="glow-dashboard-layout font-sans">
     
      <div className="main-container">
        

        <main className="analytics-main">
          {/* Top Control Bar */}
          <div className="analytics-controls">
            <div>
              <h2 className="analytics-title">Practice Performance & Intelligence</h2>
              <p className="analytics-subtitle">Track revenue growth, patient conversion, and operational metrics.</p>
            </div>

            <div className="analytics-actions">
              <div className="time-filter-pills">
                {[
                  { key: '7d', label: '7 Days' },
                  { key: '30d', label: '30 Days' },
                  { key: '90d', label: '90 Days' },
                  { key: 'year', label: 'Year' }
                ].map((t) => (
                  <button
                    key={t.key}
                    className={`time-pill ${timeRange === t.key ? 'active' : ''}`}
                    onClick={() => setTimeRange(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <button className="btn-export">
                <Download size={14} /> Export Report
              </button>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="kpi-grid">
            {kpiData.map((kpi, index) => (
              <div key={index} className="kpi-card">
                <span className="kpi-title">{kpi.title}</span>
                <div className="kpi-value-row">
                  <span className="kpi-value">{kpi.value}</span>
                  <span className={`kpi-badge ${kpi.isPositive ? 'positive' : 'negative'}`}>
                    {kpi.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {kpi.change}
                  </span>
                </div>
                <span className="kpi-subtext">{kpi.subtext}</span>
              </div>
            ))}
          </div>

          {/* AI Intelligence Executive Summary */}
          <div className="ai-analytics-card">
            <div className="ai-card-header">
              <Sparkles size={16} className="ai-icon" />
              <span>AI PRACTICE GROWTH INSIGHTS</span>
            </div>
            <p className="ai-card-body">
              Invisalign consultation bookings increased by **24%** this month following automated SMS recall workflows. Tuesday and Thursday mornings show the highest demand—consider opening an additional hygiene chair slot.
            </p>
          </div>

          {/* Main Visual Workspaces Grid */}
          <div className="analytics-grid">
            {/* Left: Patient Acquisition Funnel */}
            <div className="analytics-panel">
              <div className="panel-header">
                <h3 className="panel-title">PATIENT ACQUISITION FUNNEL</h3>
                <BarChart3 size={16} className="panel-icon" />
              </div>

              <div className="funnel-list">
                {conversionFunnel.map((step, idx) => (
                  <div key={idx} className="funnel-step">
                    <div className="funnel-info">
                      <span className="step-name">{step.stage}</span>
                      <span className="step-count">{step.count.toLocaleString()} ({step.percentage})</span>
                    </div>
                    <div className="funnel-bar-bg">
                      <div
                        className="funnel-bar-fill"
                        style={{ width: step.percentage }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Provider Productivity */}
            <div className="analytics-panel">
              <div className="panel-header">
                <h3 className="panel-title">PROVIDER PRODUCTIVITY</h3>
                <Users size={16} className="panel-icon" />
              </div>

              <div className="provider-table font-sans">
                <div className="p-row p-head">
                  <span>Provider</span>
                  <span>Patients</span>
                  <span>Gross Revenue</span>
                  <span>Chair Utilization</span>
                </div>
                {providerPerformance.map((prov, idx) => (
                  <div key={idx} className="p-row">
                    <span className="p-name">{prov.name}</span>
                    <span>{prov.patients}</span>
                    <span className="green">{prov.revenue}</span>
                    <span>{prov.utilization}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}