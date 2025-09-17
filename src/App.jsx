import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import CreatePoll from './pages/CreatePoll'
import Analytics from './pages/Analytics'
import Rewards from './pages/Rewards'
import { PollProvider } from './context/PollContext'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'create':
        return <CreatePoll />
      case 'analytics':
        return <Analytics />
      case 'rewards':
        return <Rewards />
      default:
        return <Dashboard />
    }
  }

  return (
    <UserProvider>
      <PollProvider>
        <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
          {renderPage()}
        </AppShell>
      </PollProvider>
    </UserProvider>
  )
}

export default App