import React from 'react'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function MetricCard({
  title,
  value,
  changeText,
  isPositive = true,
  subtitle,
  icon: Icon,
  iconColor = 'text-emerald-400',
}) {
  return (
    <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-zinc-700/80 transition-colors">
      <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
        <span>{title}</span>
        {Icon && <Icon size={16} className={iconColor} />}
      </div>

      <div className="text-2xl font-bold text-zinc-100 mt-2 font-mono">
        {value}
      </div>

      <div className="mt-2">
        {changeText && (
          <div
            className={`text-[11px] font-medium flex items-center gap-1 ${
              isPositive ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {isPositive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            <span>{changeText}</span>
          </div>
        )}
        {subtitle && (
          <div className="text-[11px] text-zinc-500 font-sans mt-0.5">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  )
}