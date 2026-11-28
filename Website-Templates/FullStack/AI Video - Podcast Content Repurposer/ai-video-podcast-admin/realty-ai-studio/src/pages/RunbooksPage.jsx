import React, { useState } from 'react'
import {
  BookOpen,
  Play,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Terminal,
  RefreshCw,
  Plus,
  ChevronRight,
  ShieldAlert
} from 'lucide-react'


const runbooksData = [
  {
    id: 'RB-01',
    title: 'Cluster Node Failover & Traffic Rerouting',
    description: 'Triggered when a GPU region reports VRAM critical saturation or heartbeat timeout.',
    lastRun: '12 mins ago',
    status: 'Ready',
    type: 'Automated',
    stepsCount: 4
  },
  {
    id: 'RB-02',
    title: 'Model Fallback Routing (GPT-4o -> Claude 3.5)',
    description: 'Executes automatically upon high latency spike (>2500ms) on primary model endpoints.',
    lastRun: '2 hours ago',
    status: 'Active',
    type: 'Automated',
    stepsCount: 3
  },
  {
    id: 'RB-03',
    title: 'Queue Purge & Stale Job Flusher',
    description: 'Manual emergency action to drain dead-letter queues and reset worker states.',
    lastRun: '3 days ago',
    status: 'Manual',
    type: 'Manual',
    stepsCount: 5
  },
  {
    id: 'RB-04',
    title: 'Database Read-Replica Scale Out',
    description: 'Spins up secondary PostgreSQL read replicas when connection pool reaches 85%.',
    lastRun: '1 week ago',
    status: 'Ready',
    type: 'Scheduled',
    stepsCount: 3
  }
]

export default function RunbooksPage() {
  const [selectedRunbook, setSelectedRunbook] = useState(runbooksData[0])

  return (
    <div className="dashboard-page runbooks-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-left">
          <div className="title-with-badge">
            <h1 className="page-title">Runbooks &amp; Automated Playbooks</h1>
            <span className="live-pill">
              <span className="live-dot"></span> OPERATIONAL
            </span>
          </div>
          <p className="page-subtitle">
            Manage incident mitigation workflows, automated cluster failover, and emergency action triggers.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Terminal size={14} />
            <span>Execution Audit</span>
          </button>
          <button className="btn-primary">
            <Plus size={14} />
            <span>Create Runbook</span>
          </button>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="runbook-layout">
        {/* Left Panel: Runbook List */}
        <div className="runbook-list-card">
          <div className="card-block-header">
            <h3 className="card-block-title">Operational Playbooks</h3>
            <span className="count-tag">{runbooksData.length} Configured</span>
          </div>

          <div className="runbook-cards-wrapper">
            {runbooksData.map((rb) => (
              <div
                key={rb.id}
                className={`runbook-item ${selectedRunbook.id === rb.id ? 'active' : ''}`}
                onClick={() => setSelectedRunbook(rb)}
              >
                <div className="runbook-item-top">
                  <span className="rb-id">{rb.id}</span>
                  <span className={`rb-type-pill type-${rb.type.toLowerCase()}`}>
                    {rb.type}
                  </span>
                </div>
                <h4 className="rb-title">{rb.title}</h4>
                <p className="rb-desc">{rb.description}</p>
                <div className="rb-meta">
                  <span><Clock size={11} /> {rb.lastRun}</span>
                  <span>{rb.stepsCount} Steps</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Runbook Inspector & Step Flow */}
        <div className="runbook-detail-card">
          <div className="detail-top-bar">
            <div>
              <div className="detail-id-group">
                <span className="text-amber font-mono">{selectedRunbook.id}</span>
                <h2 className="detail-title">{selectedRunbook.title}</h2>
              </div>
              <p className="detail-desc">{selectedRunbook.description}</p>
            </div>
            <button className="btn-primary btn-run">
              <Play size={14} />
              <span>Execute Playbook</span>
            </button>
          </div>

          <div className="execution-steps-block">
            <h4 className="steps-heading">PLAYBOOK WORKFLOW STEPS</h4>

            <div className="timeline-steps">
              <div className="timeline-step step-complete">
                <div className="step-marker">
                  <CheckCircle2 size={16} />
                </div>
                <div className="step-content">
                  <div className="step-header">
                    <span className="step-title">1. Health Check &amp; Node Isolation</span>
                    <span className="step-tag tag-auto">AUTO</span>
                  </div>
                  <p className="step-text">Verify HTTP 5xx rate on active nodes. Isolate failing node pool from ingress balancer.</p>
                </div>
              </div>

              <div className="timeline-step step-active">
                <div className="step-marker">
                  <RefreshCw size={16} className="spin-icon" />
                </div>
                <div className="step-content">
                  <div className="step-header">
                    <span className="step-title">2. Traffic Re-Routing &amp; DNS Failover</span>
                    <span className="step-tag tag-auto">AUTO</span>
                  </div>
                  <p className="step-text">Reroute global edge requests to secondary fallback cluster in eu-west-1.</p>
                </div>
              </div>

              <div className="timeline-step step-pending">
                <div className="step-marker">
                  <Clock size={16} />
                </div>
                <div className="step-content">
                  <div className="step-header">
                    <span className="step-title">3. Warm Secondary GPU Pool</span>
                    <span className="step-tag tag-manual">REQUIRES AUTH</span>
                  </div>
                  <p className="step-text">Scale target GPU deployment from 8 to 16 instances and verify model VRAM residency.</p>
                </div>
              </div>

              <div className="timeline-step step-pending">
                <div className="step-marker">
                  <Clock size={16} />
                </div>
                <div className="step-content">
                  <div className="step-header">
                    <span className="step-title">4. Alert On-Call Engineering</span>
                    <span className="step-tag tag-auto">AUTO</span>
                  </div>
                  <p className="step-text">Send high-priority notification to PagerDuty channel #ops-alerts.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}