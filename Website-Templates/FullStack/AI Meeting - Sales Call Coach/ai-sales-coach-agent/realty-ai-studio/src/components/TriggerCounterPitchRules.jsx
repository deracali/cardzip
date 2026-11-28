import React, { useState } from 'react'
import { Plus } from 'lucide-react'


const initialRules = [
  {
    id: '1',
    category: 'Pricing / ROI',
    colorClass: 'color-red',
    triggers: '"too expensive", "budget freeze"',
    guidance: 'Compare TCO vs legacy setup',
    payload: 'Attach PDF',
    enabled: true
  },
  {
    id: '2',
    category: 'Timing',
    colorClass: 'color-orange',
    triggers: '"next quarter", "not now"',
    guidance: 'Offer pilot + Q-start onboarding',
    payload: 'Suggest Script',
    enabled: true
  },
  {
    id: '3',
    category: 'Authority',
    colorClass: 'color-cyan',
    triggers: '"need CFO sign-off"',
    guidance: 'Ask for multi-thread intro',
    payload: 'CRM Task',
    enabled: true
  },
  {
    id: '4',
    category: 'Competition',
    colorClass: 'color-emerald',
    triggers: '"evaluating Acme"',
    guidance: 'Trigger battlecard v3',
    payload: 'Inject Card',
    enabled: false
  }
]

export default function TriggerCounterPitchRules({ onAddRule }) {
  const [rules, setRules] = useState(initialRules)

  const toggleRule = (id) => {
    setRules((prev) =>
      prev.map((rule) =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      )
    )
  }

  return (
    <div className="rules-card">
      {/* Header */}
      <div className="rules-header">
        <div className="title-group">
          <h3 className="rules-title">Trigger & Counter-Pitch Rules</h3>
          <span className="rules-count">{rules.length} rules</span>
        </div>
        <button onClick={onAddRule} className="add-rule-btn">
          <Plus size={14} />
          <span>Add Rule</span>
        </button>
      </div>

      {/* Rules Table */}
      <div className="table-responsive">
        <table className="rules-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Keyword Triggers</th>
              <th>Rep Guidance</th>
              <th>Payload</th>
              <th className="text-right">Status</th>
            </tr>
          </thead>
          <tbody>
            {rules.map((rule) => (
              <tr key={rule.id}>
                {/* Category */}
                <td>
                  <div className="category-cell">
                    <span className={`category-bullet ${rule.colorClass}`}>■</span>
                    <span className={`category-name ${rule.colorClass}`}>
                      {rule.category}
                    </span>
                  </div>
                </td>

                {/* Triggers */}
                <td>
                  <span className="triggers-text">{rule.triggers}</span>
                </td>

                {/* Guidance */}
                <td>
                  <span className="guidance-text">{rule.guidance}</span>
                </td>

                {/* Payload Tag */}
                <td>
                  <span className="payload-tag">{rule.payload}</span>
                </td>

                {/* Status Toggle */}
                <td className="text-right">
                  <button
                    type="button"
                    className={`status-toggle ${rule.enabled ? 'active' : ''}`}
                    onClick={() => toggleRule(rule.id)}
                    aria-label={`Toggle ${rule.category}`}
                  >
                    <span className="toggle-knob" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}