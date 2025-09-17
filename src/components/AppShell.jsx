import React from 'react'
import Sidebar from './Sidebar'

export default function AppShell({ children, currentPage, onPageChange }) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="flex max-w-7xl mx-auto">
        <Sidebar currentPage={currentPage} onPageChange={onPageChange} />
        <main className="flex-1 p-6 ml-64">
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}