import React, { useState } from 'react'
import { Calendar, Users, TrendingUp, MessageCircle } from 'lucide-react'

export default function PollCard({ poll, variant = 'preview', onVote }) {
  const [selectedOption, setSelectedOption] = useState(null)
  
  const getTotalVotes = () => {
    return poll.responses?.length || 0
  }

  const getOptionPercentage = (option) => {
    const total = getTotalVotes()
    if (total === 0) return 0
    const count = poll.responses?.filter(r => r.response === option).length || 0
    return Math.round((count / total) * 100)
  }

  const getOptionCount = (option) => {
    return poll.responses?.filter(r => r.response === option).length || 0
  }

  const handleVote = (option) => {
    if (variant === 'preview' && onVote) {
      setSelectedOption(option)
      onVote(poll.pollId, option)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }

  return (
    <div className="card animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary leading-6">
          {poll.question}
        </h3>
        <div className="flex items-center gap-2 text-text-secondary text-sm">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(poll.createdAt)}</span>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-4">
        {poll.options.map((option, index) => {
          const percentage = getOptionPercentage(option)
          const count = getOptionCount(option)
          const isSelected = selectedOption === option
          
          return (
            <div key={index} className="relative">
              <button
                onClick={() => handleVote(option)}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                  variant === 'preview' 
                    ? isSelected
                      ? 'border-primary bg-blue-50 text-primary'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    : 'border-gray-200 cursor-default'
                }`}
                disabled={variant === 'results'}
              >
                {variant === 'results' && (
                  <div 
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                )}
                <div className="relative flex items-center justify-between">
                  <span className="font-medium">{option}</span>
                  {variant === 'results' && (
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <span>{count} votes</span>
                      <span className="font-semibold text-primary">{percentage}%</span>
                    </div>
                  )}
                </div>
              </button>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-4 text-sm text-text-secondary">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{getTotalVotes()} votes</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            <span>{poll.type}</span>
          </div>
        </div>
        {variant === 'results' && (
          <div className="flex items-center gap-1 text-accent">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Active</span>
          </div>
        )}
      </div>
    </div>
  )
}