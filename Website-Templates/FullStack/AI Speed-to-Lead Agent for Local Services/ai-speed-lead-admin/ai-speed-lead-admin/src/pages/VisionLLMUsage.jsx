import React from 'react';
import { 
  Eye, 
  Cpu, 
  Zap, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download, 
  Filter 
} from 'lucide-react';


const usageData = [
  { model: 'Gemini 1.5 Pro', type: 'LLM Text', requests: '142,800', tokens: '42.8M', avgLatency: '1.2s', status: 'Optimal' },
  { model: 'Google Vision API', type: 'Vision OCR', requests: '89,400', tokens: 'N/A', avgLatency: '0.8s', status: 'Optimal' },
  { model: 'Gemini 1.5 Flash', type: 'LLM Light', requests: '310,200', tokens: '18.4M', avgLatency: '0.4s', status: 'Optimal' },
  { model: 'Custom Vision Tagging', type: 'Vision Object', requests: '12,100', tokens: 'N/A', avgLatency: '2.1s', status: 'Degraded' },
];

export default function VisionLLMUsage() {
  return (
    <div className="usage-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Vision & LLM Usage</h1>
          <p className="page-subtitle">Monitor multi-modal API calls, token throughput, and model inference speed.</p>
        </div>
        <div className="header-actions">
          <button className="filter-btn"><Filter size={16} /> All Models</button>
          <button className="export-btn"><Download size={16} /> Export Logs</button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Total Token Throughput</span>
            <div className="kpi-icon-box"><Cpu size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">61.2M</span>
            <span className="kpi-badge positive"><ArrowUpRight size={12} /> +14.2%</span>
          </div>
          <span className="kpi-subtext">Across Gemini Pro & Flash</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Vision API Executions</span>
            <div className="kpi-icon-box"><Eye size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">101,500</span>
            <span className="kpi-badge positive"><ArrowUpRight size={12} /> +8.1%</span>
          </div>
          <span className="kpi-subtext">Image parsing & tagging</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Avg Inference Latency</span>
            <div className="kpi-icon-box"><Clock size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">1.12s</span>
            <span className="kpi-badge positive"><ArrowDownRight size={12} /> -0.05s</span>
          </div>
          <span className="kpi-subtext">p95 latency: 2.10s</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Cache Hit Ratio</span>
            <div className="kpi-icon-box"><Zap size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">84.6%</span>
            <span className="kpi-badge positive"><ArrowUpRight size={12} /> +2.4%</span>
          </div>
          <span className="kpi-subtext">Prompt & image cache saving</span>
        </div>
      </div>

      {/* Split Section */}
      <div className="usage-main-grid">
        {/* Token Volume Chart Card */}
        <div className="usage-card chart-card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Token & Image Request Load</h3>
              <p className="card-subtitle">Hourly distribution of model processing requests</p>
            </div>
            <div className="chart-legend">
              <span className="legend-item"><span className="dot llm-dot" /> LLM Tokens</span>
              <span className="legend-item"><span className="dot vision-dot" /> Vision Requests</span>
            </div>
          </div>
          <div className="chart-placeholder">
            <p className="placeholder-text">[ Token & Vision Inference Area Chart ]</p>
          </div>
        </div>

        {/* Model Distribution Card */}
        <div className="usage-card distribution-card">
          <div className="card-header">
            <h3 className="card-title">Model Volume Distribution</h3>
          </div>
          <div className="distribution-list">
            <div className="dist-item">
              <div className="dist-meta">
                <span>Gemini 1.5 Pro</span>
                <span>56%</span>
              </div>
              <div className="dist-bar-track"><div className="dist-bar-fill" style={{ width: '56%', backgroundColor: '#a855f7' }} /></div>
            </div>
            <div className="dist-item">
              <div className="dist-meta">
                <span>Google Vision API</span>
                <span>32%</span>
              </div>
              <div className="dist-bar-track"><div className="dist-bar-fill" style={{ width: '32%', backgroundColor: '#00bac6' }} /></div>
            </div>
            <div className="dist-item">
              <div className="dist-meta">
                <span>Gemini 1.5 Flash</span>
                <span>12%</span>
              </div>
              <div className="dist-bar-track"><div className="dist-bar-fill" style={{ width: '12%', backgroundColor: '#3b82f6' }} /></div>
            </div>
          </div>
        </div>
      </div>

      {/* Model Performance Table */}
      <div className="usage-card table-card">
        <div className="card-header">
          <h3 className="card-title">Model Endpoint Metrics</h3>
        </div>
        <table className="usage-table">
          <thead>
            <tr>
              <th>ENDPOINT / MODEL</th>
              <th>TYPE</th>
              <th>REQUESTS (30D)</th>
              <th>TOKEN VOLUME</th>
              <th>AVG LATENCY</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {usageData.map((row, index) => (
              <tr key={index}>
                <td className="model-name">{row.model}</td>
                <td><span className="type-badge">{row.type}</span></td>
                <td>{row.requests}</td>
                <td className="mono-text">{row.tokens}</td>
                <td className="mono-text">{row.avgLatency}</td>
                <td>
                  <span className={`status-pill ${row.status.toLowerCase()}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}