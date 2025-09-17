import React, { createContext, useContext, useState } from 'react'

const PollContext = createContext()

export function usePoll() {
  const context = useContext(PollContext)
  if (!context) {
    throw new Error('usePoll must be used within a PollProvider')
  }
  return context
}

export function PollProvider({ children }) {
  const [polls, setPolls] = useState([
    {
      pollId: 'poll_1',
      creatorId: 'user_1',
      groupId: 'group_1',
      question: 'What\'s your favorite programming language?',
      options: ['JavaScript', 'Python', 'TypeScript', 'Go'],
      type: 'single',
      createdAt: new Date('2024-01-20'),
      endDate: new Date('2024-01-27'),
      isPublic: true,
      responses: [
        { responseId: 'r1', userId: 'u1', response: 'JavaScript', timestamp: new Date() },
        { responseId: 'r2', userId: 'u2', response: 'Python', timestamp: new Date() },
        { responseId: 'r3', userId: 'u3', response: 'JavaScript', timestamp: new Date() },
        { responseId: 'r4', userId: 'u4', response: 'TypeScript', timestamp: new Date() },
      ]
    },
    {
      pollId: 'poll_2',
      creatorId: 'user_1',
      groupId: 'group_1',
      question: 'Which feature should we prioritize next?',
      options: ['Dark Mode', 'Mobile App', 'Advanced Analytics', 'Team Collaboration'],
      type: 'single',
      createdAt: new Date('2024-01-18'),
      endDate: new Date('2024-01-25'),
      isPublic: true,
      responses: [
        { responseId: 'r5', userId: 'u5', response: 'Dark Mode', timestamp: new Date() },
        { responseId: 'r6', userId: 'u6', response: 'Mobile App', timestamp: new Date() },
        { responseId: 'r7', userId: 'u7', response: 'Dark Mode', timestamp: new Date() },
      ]
    }
  ])

  const createPoll = (pollData) => {
    const newPoll = {
      pollId: `poll_${Date.now()}`,
      creatorId: 'user_1',
      groupId: 'group_1',
      ...pollData,
      createdAt: new Date(),
      responses: []
    }
    setPolls(prev => [...prev, newPoll])
    return newPoll
  }

  const addResponse = (pollId, response) => {
    setPolls(prev => prev.map(poll => {
      if (poll.pollId === pollId) {
        return {
          ...poll,
          responses: [...poll.responses, {
            responseId: `r_${Date.now()}`,
            userId: 'user_1',
            response,
            timestamp: new Date()
          }]
        }
      }
      return poll
    }))
  }

  return (
    <PollContext.Provider value={{
      polls,
      setPolls,
      createPoll,
      addResponse
    }}>
      {children}
    </PollContext.Provider>
  )
}