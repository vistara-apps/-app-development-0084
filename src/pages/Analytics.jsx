import React, { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { TrendingUp, Users, Eye, MessageSquare, Calendar, Filter } from 'lucide-react'
import StatCard from '../components/StatCard'
import PollCard from '../components/PollCard'
import { usePoll } from '../context/PollContext'

export default function Analytics() {
  const { polls } = usePoll()
  const [selectedPoll, setSelectedPoll] = useState(polls[0])
  const [timeRange, setTimeRange] = useState('7d')

  // Generate analytics data
  const getAnalyticsData = (poll) => {
    const responseData = poll.options.map(option => ({
      name: option,
      votes: poll.responses?.filter(r => r.response === option).length || 0,
      percentage: poll.responses?.length > 0 
        ? Math.round((poll.responses.filter(r => r.response === option).length / poll.responses.length) * 100)
        : 0
    }))

    return responseData
  }

  const engagementData = [
    { name: 'Mon', votes: 12, views: 45 },
    { name: 'Tue', votes: 19, views: 52 },
    { name: 'Wed', votes: 8, views: 38 },
    { name: 'Thu', votes: 27, views: 61 },
    { name: 'Fri', votes: 22, views: 55 },
    { name: 'Sat', votes: 15, views: 42 },
    { name: 'Sun', votes: 18, views: 48 }
  ]

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#F97316']

  const analyticsData = selectedPoll ? getAnalyticsData(selectedPoll) : []
  const totalVotes = selectedPoll?.responses?.length || 0
  const engagementRate = totalVotes > 0 ? Math.round((totalVotes / 150) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Poll Analytics</h1>
          <p className="text-text-secondary mt-1">Deep insights into your poll performance</p>
        </div>
        
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Views"
          value="1,247"
          change="+18% vs last week"
          trend="up"
          icon={Eye}
        />
        <StatCard
          title="Total Votes"
          value={polls.reduce((sum, poll) => sum + (poll.responses?.length || 0), 0)}
          change="+12% vs last week"
          trend="up"
          icon={Users}
        />
        <StatCard
          title="Engagement Rate"
          value={`${engagementRate}%`}
          change="+5.2% vs last week"
          trend="up"
          icon={TrendingUp}
        />
        <StatCard
          title="Avg. Response Time"
          value="2.3h"
          change="-15min vs last week"
          trend="up"
          icon={MessageSquare}
        />
      </div>

      {/* Poll Selection */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Select Poll to Analyze</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {polls.map(poll => (
            <button
              key={poll.pollId}
              onClick={() => setSelectedPoll(poll)}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                selectedPoll?.pollId === poll.pollId
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <h3 className="font-medium text-text-primary mb-2 line-clamp-2">
                {poll.question}
              </h3>
              <div className="flex items-center justify-between text-sm text-text-secondary">
                <span>{poll.responses?.length || 0} votes</span>
                <span>{new Date(poll.createdAt).toLocaleDateString()}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedPoll && (
        <>
          {/* Poll Results */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bar Chart */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Vote Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="votes" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Vote Percentage</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={analyticsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="votes"
                  >
                    {analyticsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Engagement Timeline */}
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Engagement Timeline</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="votes" stroke="#3B82F6" strokeWidth={3} />
                <Line type="monotone" dataKey="views" stroke="#10B981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Poll Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <PollCard poll={selectedPoll} variant="results" />
            </div>
            
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Poll Insights</h3>
              <div className="space-y-4">
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-800">High Engagement</span>
                  </div>
                  <p className="text-sm text-green-700">
                    This poll has {engagementRate}% engagement rate, above average!
                  </p>
                </div>
                
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-blue-800">Popular Choice</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    "{analyticsData[0]?.name}" is the leading option with {analyticsData[0]?.percentage}% votes.
                  </p>
                </div>

                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-purple-600" />
                    <span className="font-medium text-purple-800">Time Active</span>
                  </div>
                  <p className="text-sm text-purple-700">
                    Active for {Math.ceil((new Date() - new Date(selectedPoll.createdAt)) / (1000 * 60 * 60 * 24))} days
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}