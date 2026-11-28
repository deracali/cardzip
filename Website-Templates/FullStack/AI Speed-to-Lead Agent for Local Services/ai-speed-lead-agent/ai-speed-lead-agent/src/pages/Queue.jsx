import React, { useState } from 'react'
import {
  ListFilter,
  RotateCw,
  Clock,
  CheckCircle,
  AlertOctagon,
  Play,
  Trash2,
} from 'lucide-react'


const queueData = [
  {
    id: 'JOB-9042',
    tenant: 'Rivera HVAC Services',
    type: 'Lead Dispatch Webhook',
    payload: '{ "lead_id": "LD-881", "type": "voice" }',
    status: 'pending',
    attempts: 0,
    created: '2 secs ago',
  },
  {
    id: 'JOB-9041',
    tenant: 'Sunshine Plumbing',
    type: 'CRM Contact Sync',
    payload: '{ "contact_id": "CT-102", "sync": true }',
    status: 'processing',
    attempts: 1,
    created: '12 secs ago',
  },
  {
    id: 'JOB-9039',
    tenant: 'Peak Roofing Co.',
    type: 'Meta Messaging Trigger',
    payload: '{ "msg_id": "WA-9920", "status": "sent" }',
    status: 'completed',
    attempts: 1,
    created: '1 min ago',
  },
  {
    id: 'JOB-9038',
    tenant: 'Atlas Electrical',
    type: 'Twilio Outbound Dial',
    payload: '{ "phone": "+15550192", "agent_id": "AG-4" }',
    status: 'failed',
    attempts: 3,
    created: '4 mins ago',
  },
  {
    id: 'JOB-9035',
    tenant: 'GreenLeaf Landscaping',
    type: 'Appointment Booking',
    payload: '{ "slot": "2026-09-08T10:00:00Z" }',
    status: 'completed',
    attempts: 1,
    created: '8 mins ago',
  },
]

export default function ShopifyApiQueue() {
  const [jobs, setJobs] = useState(queueData)

  return (
    <div className="queue-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Execution Queue</h1>
          <p className="page-subtitle">
            Monitor real-time task ingestion, background job retries, and worker processing.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <RotateCw size={14} /> Refresh Queue
          </button>
        </div>
      </div>

      {/* Queue Statistics Bar */}
      <div className="queue-stats-bar">
        <div className="stat-pill pending">
          <Clock size={14} />
          <span>Pending: <strong>14</strong></span>
        </div>
        <div className="stat-pill processing">
          <RotateCw size={14} className="spin" />
          <span>Processing: <strong>3</strong></span>
        </div>
        <div className="stat-pill completed">
          <CheckCircle size={14} />
          <span>Completed: <strong>1,240</strong></span>
        </div>
        <div className="stat-pill failed">
          <AlertOctagon size={14} />
          <span>Failed / Dead Letter: <strong>2</strong></span>
        </div>
      </div>

      {/* Queue Table */}
      <div className="table-container">
        <table className="queue-table">
          <thead>
            <tr>
              <th>JOB ID</th>
              <th>TENANT</th>
              <th>EVENT TYPE</th>
              <th>PAYLOAD PREVIEW</th>
              <th>STATUS</th>
              <th>ATTEMPTS</th>
              <th>QUEUED TIME</th>
              <th className="text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td className="font-mono text-bold">{job.id}</td>
                <td>{job.tenant}</td>
                <td>
                  <span className="event-type">{job.type}</span>
                </td>
                <td>
                  <code className="payload-code">{job.payload}</code>
                </td>
                <td>
                  <span className={`status-tag ${job.status}`}>
                    {job.status}
                  </span>
                </td>
                <td>{job.attempts} / 3</td>
                <td className="text-muted">{job.created}</td>
                <td className="text-right">
                  <div className="action-group">
                    {job.status === 'failed' && (
                      <button className="btn-action retry" title="Retry Job">
                        <Play size={13} />
                      </button>
                    )}
                    <button className="btn-action delete" title="Purge Job">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}