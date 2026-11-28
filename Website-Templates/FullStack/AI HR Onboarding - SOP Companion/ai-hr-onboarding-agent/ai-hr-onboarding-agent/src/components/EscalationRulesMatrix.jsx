import React, { useState } from 'react'


const initialRules = [
  {
    id: 'harassment',
    trigger: 'Harassment',
    icon: '🚨',
    theme: 'pink',
    routing: 'Employee Relations',
    sla: '15 min',
    auto: true,
  },
  {
    id: 'medical-leave',
    trigger: 'Medical Leave',
    icon: '🩹',
    theme: 'orange',
    routing: 'Benefits + Leave',
    sla: '2 hrs',
    auto: true,
  },
  {
    id: 'pay-dispute',
    trigger: 'Pay Dispute',
    icon: '💳',
    theme: 'purple',
    routing: 'Payroll Ops',
    sla: '4 hrs',
    auto: false,
  },
  {
    id: 'visa-i9',
    trigger: 'Visa / I-9',
    icon: '🪪',
    theme: 'green',
    routing: 'Immigration Desk',
    sla: '24 hrs',
    auto: false,
  },
]

export default function EscalationRulesMatrix() {
  const [rules, setRules] = useState(initialRules)

  const toggleAuto = (id) => {
    setRules((prev) =>
      prev.map((rule) =>
        rule.id === id ? { ...rule, auto: !rule.auto } : rule
      )
    )
  }

  return (
    <div className="escalation-matrix-card">
      {/* Header Bar */}
      <div className="matrix-header">
        <div className="title-group">
          <span className="header-icon">🏷️</span>
          <h3>Escalation Rules Matrix</h3>
        </div>
        <button className="btn-add-rule">+ Add rule</button>
      </div>

      {/* Rules Table */}
      <div className="matrix-table-container">
        <table className="matrix-table">
          <thead>
            <tr>
              <th>SENSITIVE TRIGGER</th>
              <th>HUMAN HR ROUTING</th>
              <th>SLA</th>
              <th className="align-right">AUTO</th>
            </tr>
          </thead>
          <tbody>
            {rules.map((rule) => (
              <tr key={rule.id}>
                {/* Sensitive Trigger Badge */}
                <td>
                  <div className={`trigger-badge badge-${rule.theme}`}>
                    <span className="badge-icon">{rule.icon}</span>
                    <span className="badge-label">{rule.trigger}</span>
                  </div>
                </td>

                {/* Human HR Routing */}
                <td>
                  <div className="routing-cell">
                    <span>{rule.routing}</span>
                    <span className="arrow-icon">→</span>
                  </div>
                </td>

                {/* SLA */}
                <td className="sla-cell">{rule.sla}</td>

                {/* Toggle Switch */}
                <td className="align-right">
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={rule.auto}
                      onChange={() => toggleAuto(rule.id)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}