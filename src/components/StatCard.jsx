import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ title, value, change, trend = 'neutral', icon: Icon }) {
  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-green-600'
      case 'down': return 'text-red-600'
      default: return 'text-text-secondary'
    }
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return TrendingUp
      case 'down': return TrendingDown
      default: return null
    }
  }

  const TrendIcon = getTrendIcon()

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
        {Icon && <Icon className="w-5 h-5 text-text-secondary" />}
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-text-primary">{value}</p>
          {change && (
            <div className={`flex items-center gap-1 text-sm ${getTrendColor()}`}>
              {TrendIcon && <TrendIcon className="w-4 h-4" />}
              <span>{change}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}