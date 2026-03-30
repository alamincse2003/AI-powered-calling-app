import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import FollowUpMessages from './components/FollowUpMessages'
import CallHistory from './components/CallHistory'
import Contacts from './components/Contacts'
import ActiveCall from './components/ActiveCall'
import Analytics from './components/Analytics'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [showActiveCall, setShowActiveCall] = useState(false)
  const [callingContact, setCallingContact] = useState(null)

  const handleStartCall = (contact) => {
    setCallingContact(contact)
    setShowActiveCall(true)
  }

  const handleEndCall = () => {
    setShowActiveCall(false)
    setCallingContact(null)
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onStartCall={handleStartCall} />
      case 'follow-up':
        return <FollowUpMessages />
      case 'calls':
        return <CallHistory onStartCall={handleStartCall} />
      case 'contacts':
        return <Contacts onStartCall={handleStartCall} />
      case 'analytics':
        return <Analytics />
      default:
        return <Dashboard onStartCall={handleStartCall} />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0e1a]">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-y-auto">
        <div className="animate-fade-in">
          {renderView()}
        </div>
      </main>
      {showActiveCall && (
        <ActiveCall contact={callingContact} onEndCall={handleEndCall} />
      )}
    </div>
  )
}

export default App
