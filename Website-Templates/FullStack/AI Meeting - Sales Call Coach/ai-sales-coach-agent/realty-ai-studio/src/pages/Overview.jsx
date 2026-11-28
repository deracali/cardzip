import React from 'react'
import Header from '../components/Header'
import AgentHeaderBanner from '../components/AgentHeaderBanner'
import LiveExecutionTrace from '../components/LiveExecutionTrace'
import ModelSettingsPanel from '../components/ModelSettingsPanel'
import RealTimeTestBench from '../components/RealTimeTestBench'
import SystemPromptInstructions from '../components/SystemPromptInstructions'
import TriggerCounterPitchRules from '../components/TriggerCounterPitchRules'


export default function Overview({ onLogout }) {
  return (
    <div className="overview-container">
      <div className="overview-layout">
        {/* Left Column (Header + Main Agent Configuration) */}
        <div className="overview-main-column">
          <Header onLogout={onLogout} />
          <AgentHeaderBanner />
          <SystemPromptInstructions />
          <ModelSettingsPanel />
          <TriggerCounterPitchRules />
        </div>

        {/* Right Column (Starts at the top) */}
        <div className="overview-sidebar-column">
          <RealTimeTestBench />
          <LiveExecutionTrace />
        </div>
      </div>
    </div>
  )
}