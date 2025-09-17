import React, { useState } from 'react'
import { Trophy, Gift, Star, Crown, Zap, ShoppingBag } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function Rewards() {
  const { user, spendPoints } = useUser()
  const [activeTab, setActiveTab] = useState('rewards')

  const rewards = [
    {
      id: 'r1',
      name: 'Premium Poll Templates',
      description: 'Access to 50+ beautifully designed poll templates',
      pointsCost: 500,
      available: true,
      icon: Gift,
      category: 'features'
    },
    {
      id: 'r2',
      name: 'Advanced Analytics',
      description: 'Unlock detailed sentiment analysis and competitor insights',
      pointsCost: 1000,
      available: true,
      icon: Star,
      category: 'features'
    },
    {
      id: 'r3',
      name: 'Custom Branding',
      description: 'Add your logo and colors to polls',
      pointsCost: 750,
      available: true,
      icon: Crown,
      category: 'features'
    },
    {
      id: 'r4',
      name: 'Priority Support',
      description: '24/7 premium support with faster response times',
      pointsCost: 300,
      available: true,
      icon: Zap,
      category: 'support'
    },
    {
      id: 'r5',
      name: 'Beta Features Access',
      description: 'Get early access to new features before public release',
      pointsCost: 1500,
      available: false,
      icon: Gift,
      category: 'features'
    }
  ]

  const achievements = [
    {
      id: 'a1',
      name: 'First Poll Creator',
      description: 'Created your first poll',
      achieved: true,
      points: 50,
      icon: Trophy
    },
    {
      id: 'a2',
      name: 'Community Engager',
      description: 'Participated in 50 polls',
      achieved: true,
      points: 100,
      icon: Star
    },
    {
      id: 'a3',
      name: 'Poll Master',
      description: 'Created 25 polls',
      achieved: false,
      points: 200,
      icon: Crown,
      progress: 23,
      target: 25
    },
    {
      id: 'a4',
      name: 'Viral Creator',
      description: 'Had a poll reach 1000+ votes',
      achieved: false,
      points: 500,
      icon: Zap,
      progress: 156,
      target: 1000
    }
  ]

  const handleRedeem = (reward) => {
    if (user.points >= reward.pointsCost && reward.available) {
      if (spendPoints(reward.pointsCost)) {
        alert(`Successfully redeemed ${reward.name}! Check your account for access.`)
      }
    } else if (!reward.available) {
      alert('This reward is not available yet.')
    } else {
      alert('Insufficient points to redeem this reward.')
    }
  }

  const getProgressPercentage = (achievement) => {
    if (achievement.achieved) return 100
    if (!achievement.progress || !achievement.target) return 0
    return Math.round((achievement.progress / achievement.target) * 100)
  }

  const tabs = [
    { id: 'rewards', label: 'Rewards Store', icon: ShoppingBag },
    { id: 'achievements', label: 'Achievements', icon: Trophy }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Rewards & Achievements</h1>
          <p className="text-text-secondary mt-1">Earn points and unlock exclusive features</p>
        </div>
        <div className="card p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-600" />
            <div>
              <p className="text-sm text-text-secondary">Your Points</p>
              <p className="text-2xl font-bold text-yellow-600">{user.points.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        {tabs.map(tab => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Content */}
      {activeTab === 'rewards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map(reward => {
            const Icon = reward.icon
            const canAfford = user.points >= reward.pointsCost
            
            return (
              <div key={reward.id} className={`card transition-all hover:shadow-lg ${
                !reward.available ? 'opacity-50' : ''
              }`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      reward.available && canAfford
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">{reward.name}</h3>
                      <p className="text-sm text-text-secondary capitalize">{reward.category}</p>
                    </div>
                  </div>
                  {!reward.available && (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-text-secondary mb-4">{reward.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span className="font-semibold text-text-primary">
                      {reward.pointsCost.toLocaleString()} points
                    </span>
                  </div>
                  
                  <button
                    onClick={() => handleRedeem(reward)}
                    disabled={!reward.available || !canAfford}
                    className={`px-4 py-2 rounded-md font-medium transition-all ${
                      reward.available && canAfford
                        ? 'bg-primary text-white hover:opacity-90'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {canAfford ? 'Redeem' : 'Need More Points'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map(achievement => {
            const Icon = achievement.icon
            const progress = getProgressPercentage(achievement)
            
            return (
              <div key={achievement.id} className={`card ${
                achievement.achieved ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' : ''
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    achievement.achieved
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-text-primary">{achievement.name}</h3>
                      {achievement.achieved && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Completed
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-text-secondary mb-3">{achievement.description}</p>
                    
                    {!achievement.achieved && achievement.progress !== undefined && (
                      <div className="mb-3">
                        <div className="flex justify-between text-sm text-text-secondary mb-1">
                          <span>Progress</span>
                          <span>{achievement.progress}/{achievement.target}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-1">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium text-text-primary">
                        {achievement.points} points
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* How to Earn Points */}
      <div className="card bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200">
        <h3 className="text-lg font-semibold text-text-primary mb-4">How to Earn Points</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
            <Gift className="w-8 h-8 text-blue-500" />
            <div>
              <p className="font-medium text-text-primary">Create Polls</p>
              <p className="text-sm text-text-secondary">+50 points each</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
            <Star className="w-8 h-8 text-green-500" />
            <div>
              <p className="font-medium text-text-primary">Participate</p>
              <p className="text-sm text-text-secondary">+10 points each</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
            <Crown className="w-8 h-8 text-purple-500" />
            <div>
              <p className="font-medium text-text-primary">Achievements</p>
              <p className="text-sm text-text-secondary">50-500 points</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}