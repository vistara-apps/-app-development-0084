import React from 'react'
import { 
  BarChart3, 
  Plus, 
  Trophy, 
  Home, 
  TrendingUp,
  Users,
  Settings,
  Zap
} from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function Sidebar({ currentPage, onPageChange }) {
  const { user } = useUser()
  
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'create', icon: Plus, label: 'Create Poll' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'rewards', icon: Trophy, label: 'Rewards' },
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-surface shadow-lg border-r border-gray-100 p-6">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text-primary">Pollify</h1>
          <p className="text-sm text-text-secondary">Engage & Reward</p>
        </div>
      </div>

      {/* User Info */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">
              {user.telegramUsername.charAt(1).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="font-medium text-text-primary">{user.telegramUsername}</p>
            <p className="text-sm text-text-secondary">{user.tier} Member</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">Points</span>
          <span className="font-bold text-accent">{user.points.toLocaleString()}</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive 
                  ? 'bg-primary text-white shadow-lg' 
                  : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Stats */}
      <div className="mt-8 space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Polls Created</span>
          <span className="font-semibold text-text-primary">{user.pollsCreated}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Participated</span>
          <span className="font-semibold text-text-primary">{user.pollsParticipated}</span>
        </div>
      </div>
    </div>
  )
}