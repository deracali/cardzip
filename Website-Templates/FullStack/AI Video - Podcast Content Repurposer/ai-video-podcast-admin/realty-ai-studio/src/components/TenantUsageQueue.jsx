import React from 'react'
import {
  Search,
  Filter,
  Plus,
  FileVideo,
  RotateCcw,
  Terminal,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'


const jobsData = [
  {
    id: 1,
    tenant: 'Loomly Media',
    tier: 'Pro · us-east',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80',
    media: 'Keynote_Launch.mp4',
    duration: '42min',
    progress: 65,
    status: 'Processing',
    model: 'Whisper L · GPT-4o',
    burned: '84.2K tok'
  },
  {
    id: 2,
    tenant: 'FitFuel Co.',
    tier: 'Pro · us-east',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80',
    media: 'Podcast_Ep88.wav',
    duration: '61min',
    status: 'Completed',
    model: 'Whisper M · Claude 3.5',
    burned: '51.9K tok'
  },
  {
    id: 3,
    tenant: 'Northbeam Labs',
    tier: 'Pro · us-east',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80',
    media: 'Webinar_Q3.mov',
    duration: '88min',
    status: 'Queued',
    model: 'Render Farm B',
    burned: '—'
  },
  {
    id: 4,
    tenant: 'CreatorOS',
    tier: 'Pro · us-east',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80',
    media: 'Vlog_Dubai.mp4',
    duration: '18min',
    progress: 40,
    status: 'Processing',
    model: 'Whisper L · GPT-4o',
    burned: '32.4K tok'
  },
  {
    id: 5,
    tenant: 'Halo Finance',
    tier: 'Pro · us-east',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80',
    media: 'Earnings_Call.mp3',
    duration: '35min',
    status: 'Failed',
    model: 'Claude 3.5 · retry 2',
    burned: '12.8K tok'
  },
  {
    id: 6,
    tenant: 'Bloom & Co',
    tier: 'Pro · us-east',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80',
    media: 'Masterclass_04.mp4',
    duration: '54min',
    status: 'Completed',
    model: 'Whisper L · GPT-4o',
    burned: '96.1K tok'
  }
]

export default function TenantUsageQueue() {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Processing':
        return (
          <span className="status-badge status-processing">
            <span className="dot dot-processing"></span> Processing
          </span>
        )
      case 'Completed':
        return (
          <span className="status-badge status-completed">
            <span className="dot dot-completed"></span> Completed
          </span>
        )
      case 'Queued':
        return (
          <span className="status-badge status-queued">
            <span className="dot dot-queued"></span> Queued
          </span>
        )
      case 'Failed':
        return (
          <span className="status-badge status-failed">
            <span className="dot dot-failed"></span> Failed
          </span>
        )
      default:
        return null
    }
  }

  return (
    <div className="tenant-queue-card">
      {/* Header Controls */}
      <div className="queue-card-header">
        <div className="header-title-group">
          <h3 className="queue-card-title">Tenant Usage & Queue</h3>
          <p className="queue-card-subtitle">
            Live processing jobs across all workspaces
          </p>
        </div>

        <div className="queue-card-actions">
          {/* Search Box */}
          <div className="queue-search-wrapper">
            <Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Search jobs..."
              className="queue-search-input"
            />
          </div>

          {/* Filter Dropdown */}
          <button className="queue-filter-btn">
            <Filter size={13} />
            <span>Status: All</span>
          </button>

          {/* New Job Button */}
          <button className="new-job-btn">
            <Plus size={14} />
            <span>New Job</span>
          </button>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="table-responsive">
        <table className="queue-table">
          <thead>
            <tr>
              <th>TENANT NAME</th>
              <th>SOURCE MEDIA</th>
              <th>STATUS</th>
              <th>GPU / LLM MODEL</th>
              <th>BURNED</th>
              <th className="text-right">QUICK ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {jobsData.map((job) => (
              <tr key={job.id}>
                {/* Tenant Name */}
                <td>
                  <div className="tenant-cell">
                    <img
                      src={job.avatar}
                      alt={job.tenant}
                      className="tenant-avatar"
                    />
                    <div className="tenant-info">
                      <span className="tenant-name">{job.tenant}</span>
                      <span className="tenant-tier">{job.tier}</span>
                    </div>
                  </div>
                </td>

                {/* Source Media */}
                <td>
                  <div className="media-cell">
                    <FileVideo size={14} className="media-icon" />
                    <span className="media-name">
                      {job.media} <span className="media-duration">· {job.duration}</span>
                    </span>
                  </div>
                  {job.status === 'Processing' && (
                    <div className="media-progress-bar">
                      <div
                        className="media-progress-fill"
                        style={{ width: `${job.progress}%` }}
                      ></div>
                    </div>
                  )}
                </td>

                {/* Status */}
                <td>{getStatusBadge(job.status)}</td>

                {/* GPU / LLM Model */}
                <td>
                  <span className="model-name">{job.model}</span>
                </td>

                {/* Burned Tokens */}
                <td>
                  <span className="burned-tokens">{job.burned}</span>
                </td>

                {/* Quick Actions */}
                <td>
                  <div className="actions-group">
                    <button className="action-btn" aria-label="Retry">
                      <RotateCcw size={13} />
                    </button>
                    <button className="action-btn" aria-label="View Logs">
                      <Terminal size={13} />
                    </button>
                    <button className="action-btn action-danger" aria-label="Cancel Job">
                      <X size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card Footer / Pagination */}
      <div className="queue-card-footer">
        <div className="footer-info">Showing 6 of 312 jobs</div>

        <div className="pagination">
          <button className="page-btn page-nav-btn">
            <ChevronLeft size={13} /> Prev
          </button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <button className="page-btn page-nav-btn">
            Next <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}