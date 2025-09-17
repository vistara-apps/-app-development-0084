import React from 'react'
import { BarChart3, Users, Trophy, TrendingUp, Plus, Eye } from 'lucide-react'
import StatCard from '../components/StatCard'
import PollCard from '../components/PollCard'
import { usePoll } from '../context/PollContext'
import { useUser } from '../context/UserContext'

export default function Dashboard() {
  const { polls, addResponse } = usePoll()
  const { user, addPoints } = useUser()

  const handleVote = (pollId, option) => {
    addResponse(pollId, option)
    addPoints(10) // Reward for participation
  }

  const recentPolls = polls.slice(0, 2)
  const totalVotes = polls.reduce((sum, poll) => sum + (poll.responses?.length || 0), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">Welcome back! Here's what's happening with your polls.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create Poll
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Polls"
          value={polls.length}
          change="+3 this week"
          trend="up"
          icon={BarChart3}
        />
        <StatCard
          title="Total Votes"
          value={totalVotes}
          change="+12% from last week"
          trend="up"
          icon={Users}
        />
        <StatCard
          title="Your Points"
          value={user.points.toLocaleString()}
          change="+250 today"
          trend="up"
          icon={Trophy}
        />
        <StatCard
          title="Engagement Rate"
          value="78.5%"
          change="+5.2% this month"
          trend="up"
          icon={TrendingUp}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Polls */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Recent Polls</h2>
            <button className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1">
              <Eye className="w-4 h-4" />
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentPolls.map(poll => (
              <PollCard 
                key={poll.pollId} 
                poll={poll} 
                variant="preview"
                onVote={handleVote}
              />
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">Activity Feed</h2>
          <div className="card space-y-4">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Trophy className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">Points Earned</p>
                <p className="text-xs text-text-secondary">+10 points for poll participation</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">New Poll Created</p>
                <p className="text-xs text-text-secondary">Programming language preferences</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">High Engagement</p>
                <p className="text-xs text-text-secondary">Your poll got 50+ votes!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}