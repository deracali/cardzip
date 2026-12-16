const STORAGE_KEY = 'remixai.agent.workspace.v1'

const initialState = {
  queue: [
    { id: 'task-2201', title: 'The future of independent media', tenant: 'Northstar Media', task: 'Find 5 short-clip moments', status: 'Needs review', priority: 'High', updatedAt: new Date().toISOString() },
    { id: 'task-2200', title: 'Building a better creator workflow', tenant: 'Signal Podcast Co.', task: 'Transcribe episode', status: 'Running', priority: 'Normal', updatedAt: new Date().toISOString() },
    { id: 'task-2199', title: 'Season 3 trailer', tenant: 'Northstar Media', task: 'Draft episode summary', status: 'Queued', priority: 'Normal', updatedAt: new Date().toISOString() },
  ],
  settings: {
    activeAgent: 'ClipFinder AI',
    autoApprove: false,
    requireReview: true,
    minimumScore: 85,
    maxTokens: 8000,
    clipPrompt: 'Find concise, self-contained moments with a clear hook and useful takeaway. Do not invent quotes.',
    copyPrompt: 'Write conversational, specific copy for podcast audiences. Preserve the speaker’s meaning and avoid unsupported claims.',
  },
  activity: [{ id: 'event-1', action: 'Agent workspace initialized', target: 'RemixAI Ops', createdAt: new Date().toISOString() }],
}

export function readAgentWorkspace() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState))
      return initialState
    }
    return { ...initialState, ...JSON.parse(saved) }
  } catch (error) {
    console.error('Unable to read agent workspace', error)
    return initialState
  }
}

export function writeAgentWorkspace(workspace) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace))
  window.dispatchEvent(new CustomEvent('remixai:agent-workspace-updated'))
}

export function recordAgentActivity(action, target) {
  const workspace = readAgentWorkspace()
  workspace.activity = [{
    id: `event-${Date.now()}`,
    action,
    actor: window.localStorage.getItem('remixai.agent.email.v1') || 'operator@remixai.local',
    target,
    createdAt: new Date().toISOString(),
  }, ...(workspace.activity || [])].slice(0, 100)
  writeAgentWorkspace(workspace)
}
