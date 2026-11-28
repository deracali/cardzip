import React from 'react';

const logs = [
  {
    timestamp: '2024-03-15 14:32:01',
    storeName: 'GlowAura-Beauty',
    eventType: 'Image Parsing Failure',
    status: 'Failed',
    statusClass: 'failed',
    canRetry: true,
  },
  {
    timestamp: '2024-03-15 14:31:40',
    storeName: 'NordicDesign.store',
    eventType: 'Alt-Text Generation',
    status: 'Retrying',
    statusClass: 'retrying',
    canRetry: false,
  },
  {
    timestamp: '2024-03-15 14:30:12',
    storeName: 'LuxeApparel.co',
    eventType: 'Webhook Push',
    status: 'Success',
    statusClass: 'success',
    canRetry: false,
  },
  {
    timestamp: '2024-03-15 14:28:55',
    storeName: 'TheGearDrop',
    eventType: 'Image Parsing Failure',
    status: 'Failed',
    statusClass: 'failed',
    canRetry: true,
  },
  {
    timestamp: '2024-03-15 14:27:10',
    storeName: 'SoleStep-Footwear',
    eventType: 'Alt-Text Generation',
    status: 'Success',
    statusClass: 'success',
    canRetry: false,
  },
  {
    timestamp: '2024-03-15 14:25:32',
    storeName: 'LuxeApparel.co',
    eventType: 'Webhook Push',
    status: 'Failed',
    statusClass: 'failed',
    canRetry: true,
  },
];

export default function SystemAuditLogs() {
  return (
    <div className="audit-logs-card">
      {/* Header */}
      <div className="audit-logs-header">
        <div>
          <h3 className="audit-logs-title">System Audit Logs & Webhook Failures</h3>
          <p className="audit-logs-subtitle">Real-time execution failures and task retries</p>
        </div>
        <button className="export-btn">Export Logs</button>
      </div>

      {/* Logs Table */}
      <div className="table-responsive">
        <table className="audit-logs-table">
          <thead>
            <tr>
              <th>TIMESTAMP</th>
              <th>STORE NAME</th>
              <th>EVENT TYPE</th>
              <th>STATUS</th>
              <th className="th-action">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, index) => (
              <tr key={index}>
                <td className="td-timestamp">{log.timestamp}</td>
                <td className="td-store">{log.storeName}</td>
                <td className="td-event">{log.eventType}</td>
                <td>
                  <span className={`status-badge ${log.statusClass}`}>
                    {log.status}
                  </span>
                </td>
                <td className="td-action">
                  {log.canRetry ? (
                    <button className="retry-btn">Retry</button>
                  ) : (
                    <span className="no-action">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}