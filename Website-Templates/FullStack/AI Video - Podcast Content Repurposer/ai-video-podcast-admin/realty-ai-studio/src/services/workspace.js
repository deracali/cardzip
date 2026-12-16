const STORAGE_KEY = 'remixai.admin.workspace.v1'

const initialState = {
  tenants: [
    { id: 'tenant-1', name: 'Northstar Media', owner: 'Avery Chen', plan: 'Studio', status: 'Active', projects: 24, createdAt: '2026-11-18' },
    { id: 'tenant-2', name: 'Signal Podcast Co.', owner: 'Jordan Lee', plan: 'Creator', status: 'Active', projects: 11, createdAt: '2026-11-22' },
    { id: 'tenant-3', name: 'Field Notes Network', owner: 'Morgan Diaz', plan: 'Starter', status: 'Review', projects: 4, createdAt: '2026-12-01' },
  ],
  jobs: [
    { id: 'job-1042', title: 'The future of independent media', tenant: 'Northstar Media', type: 'Transcript + clips', status: 'Review', progress: 100, createdAt: '2026-12-04 10:42' },
    { id: 'job-1041', title: 'Building a better creator workflow', tenant: 'Signal Podcast Co.', type: 'Transcription', status: 'Processing', progress: 64, createdAt: '2026-12-04 10:18' },
    { id: 'job-1040', title: 'Season 3 trailer', tenant: 'Northstar Media', type: 'Short clips', status: 'Queued', progress: 0, createdAt: '2026-12-04 09:56' },
  ],
  assets: [
    { id: 'asset-1', title: 'Why retention beats reach', tenant: 'Northstar Media', type: 'Short clip', status: 'Review', score: 94 },
    { id: 'asset-2', title: 'Five lessons from a year of podcasting', tenant: 'Signal Podcast Co.', type: 'Social thread', status: 'Approved', score: 87 },
    { id: 'asset-3', title: 'Our sponsor read', tenant: 'Field Notes Network', type: 'Transcript excerpt', status: 'Flagged', score: 42 },
  ],
  models: [
    { id: 'model-1', name: 'Transcript summarizer', provider: 'OpenAI', model: 'gpt-4.1-mini', status: 'Active', budget: '62%' },
    { id: 'model-2', name: 'Clip moment ranker', provider: 'Anthropic', model: 'claude-3.7-sonnet', status: 'Active', budget: '48%' },
    { id: 'model-3', name: 'Speech transcription', provider: 'Whisper', model: 'whisper-large-v3', status: 'Active', budget: '71%' },
  ],
  keys: [
    { id: 'key-1', name: 'Production API', prefix: 'rk_live_••••a92d', scope: 'Read + write', status: 'Active', createdAt: '2026-11-20' },
    { id: 'key-2', name: 'Analytics export', prefix: 'rk_live_••••19fc', scope: 'Read only', status: 'Active', createdAt: '2026-11-29' },
  ],
  settings: { moderationRequired: true, autoApproveHighScore: false, retentionDays: 90, supportEmail: 'support@remixai.example' },
  audit: [{ id: 'audit-1', action: 'Workspace initialized', actor: 'admin@remixai.local', target: 'Admin console', createdAt: new Date().toISOString() }],
}

function browserStorage() {
  return typeof window !== 'undefined' && window.localStorage
}

export function readWorkspace() {
  const storage = browserStorage()
  if (!storage) return initialState
  try {
    const saved = storage.getItem(STORAGE_KEY)
    if (!saved) {
      storage.setItem(STORAGE_KEY, JSON.stringify(initialState))
      return initialState
    }
    return { ...initialState, ...JSON.parse(saved) }
  } catch (error) {
    console.error('Unable to read RemixAI admin workspace', error)
    return initialState
  }
}

export function writeWorkspace(workspace) {
  const storage = browserStorage()
  if (!storage) throw new Error('Local storage is not available in this browser.')
  storage.setItem(STORAGE_KEY, JSON.stringify(workspace))
  window.dispatchEvent(new CustomEvent('remixai:admin-workspace-updated'))
}

export function recordAudit(action, target) {
  const workspace = readWorkspace()
  workspace.audit = [{
    id: `audit-${Date.now()}`,
    action,
    actor: window.localStorage.getItem('remixai.admin.email.v1') || 'admin@remixai.local',
    target,
    createdAt: new Date().toISOString(),
  }, ...(workspace.audit || [])].slice(0, 100)
  writeWorkspace(workspace)
}

export const resetWorkspace = () => {
  writeWorkspace(initialState)
  return initialState
}
