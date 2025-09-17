import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    userId: 'user_1',
    telegramUsername: '@johndoe',
    points: 1250,
    tier: 'Gold',
    createdAt: new Date('2024-01-15'),
    pollsCreated: 23,
    pollsParticipated: 156
  })

  const addPoints = (points) => {
    setUser(prev => ({
      ...prev,
      points: prev.points + points
    }))
  }

  const spendPoints = (points) => {
    if (user.points >= points) {
      setUser(prev => ({
        ...prev,
        points: prev.points - points
      }))
      return true
    }
    return false
  }

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      addPoints,
      spendPoints
    }}>
      {children}
    </UserContext.Provider>
  )
}