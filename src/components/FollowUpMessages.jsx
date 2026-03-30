import { useState } from 'react'
import {
  MessageSquareText,
  Send,
  Sparkles,
  Search,
  Filter,
  Clock,
  CheckCheck,
  AlertCircle,
  ChevronDown,
  Plus,
  Zap,
  Eye,
  RotateCcw,
  User,
  X,
  Bot,
  Copy,
  RefreshCw,
} from 'lucide-react'

const followUpContacts = [
  {
    id: 1,
    name: 'Robert Taylor',
    email: 'robert.t@email.com',
    phone: '+1 (555) 111-2233',
    avatar: 'RT',
    reason: 'Price too high - asked for discount',
    lastCall: '1 day ago',
    status: 'pending',
    priority: 'high',
    callDuration: '4:32',
    notes: 'Interested in premium plan but found pricing steep. Mentioned competitor offering 20% less.',
    suggestedMessage: "Hi Robert! Thanks for your time yesterday. I wanted to follow up on our conversation about pricing. We have a special offer this week - 25% off the premium plan for the first 3 months. Would you like to schedule a quick call to discuss? 🎉",
    messages: [
      { type: 'ai', text: 'Follow-up recommended: Price negotiation opportunity detected.', time: '2 hrs ago' },
    ]
  },
  {
    id: 2,
    name: 'Amanda White',
    email: 'amanda.w@company.co',
    phone: '+1 (555) 444-5566',
    avatar: 'AW',
    reason: 'Comparing with competitors',
    lastCall: '2 days ago',
    status: 'sent',
    priority: 'medium',
    callDuration: '8:15',
    notes: 'Evaluating 3 different solutions. Key decision factors: API support, pricing, and customer service.',
    suggestedMessage: "Hey Amanda! I hope you're doing well. I know you're evaluating different solutions, and I wanted to share our latest comparison guide that highlights what sets us apart. Would love to address any questions you have! 📊",
    messages: [
      { type: 'ai', text: 'Competitive analysis follow-up generated.', time: '1 day ago' },
      { type: 'sent', text: "Hi Amanda! I wanted to share our feature comparison guide...", time: '1 day ago' },
    ]
  },
  {
    id: 3,
    name: 'David Brown',
    email: 'david.b@startup.io',
    phone: '+1 (555) 777-8899',
    avatar: 'DB',
    reason: 'Needs manager approval',
    lastCall: '3 days ago',
    status: 'pending',
    priority: 'low',
    callDuration: '6:20',
    notes: 'Loved the demo but needs to get sign-off from CTO. Expected decision by end of week.',
    suggestedMessage: "Hi David! Just checking in to see how things are going with the approval process. If it would help, I'd be happy to prepare a brief executive summary for your CTO. Let me know! 👍",
    messages: [
      { type: 'ai', text: 'Approval follow-up: 3 days since demo. Recommend gentle check-in.', time: '5 hrs ago' },
    ]
  },
  {
    id: 4,
    name: 'Jennifer Lee',
    email: 'jen.lee@enterprise.com',
    phone: '+1 (555) 222-3344',
    avatar: 'JL',
    reason: 'Feature request - API integration',
    lastCall: '1 day ago',
    status: 'replied',
    priority: 'high',
    callDuration: '12:45',
    notes: 'Enterprise client. Needs custom API integration with Salesforce. Budget approved but timeline concern.',
    suggestedMessage: "Hi Jennifer! Great news - I spoke with our engineering team about the Salesforce integration you need. We can have a custom solution ready within 2 weeks. Want to hop on a call to discuss the technical details? 🚀",
    messages: [
      { type: 'ai', text: 'High-value lead: Enterprise API integration opportunity.', time: '1 day ago' },
      { type: 'sent', text: "Hi Jennifer! I've discussed your API integration needs with our team...", time: '20 hrs ago' },
      { type: 'received', text: "Thanks! That sounds promising. Can we schedule a call for Thursday?", time: '18 hrs ago' },
    ]
  },
  {
    id: 5,
    name: 'Marcus Johnson',
    email: 'marcus.j@agency.com',
    phone: '+1 (555) 999-0011',
    avatar: 'MJ',
    reason: 'Budget constraints - Q2 allocation',
    lastCall: '5 days ago',
    status: 'no-response',
    priority: 'medium',
    callDuration: '3:10',
    notes: 'Interested but budget is locked until Q2. Follow up in April.',
    suggestedMessage: "Hi Marcus! I remember you mentioned Q2 budget planning would be starting soon. I'd love to schedule a quick catch-up to discuss how we can fit into your upcoming plans. Any availability next week? 📅",
    messages: [
      { type: 'ai', text: 'Budget cycle follow-up: Q2 starts soon. Re-engage lead.', time: '3 hrs ago' },
      { type: 'sent', text: "Hi Marcus! Following up on our conversation...", time: '3 days ago' },
    ]
  },
  {
    id: 6,
    name: 'Sophie Martinez',
    email: 'sophie.m@retail.com',
    phone: '+1 (555) 666-7788',
    avatar: 'SM',
    reason: 'Wants team demo before purchasing',
    lastCall: '4 days ago',
    status: 'pending',
    priority: 'high',
    callDuration: '7:55',
    notes: 'VP of Operations. Wants to include her team in a demo before making decision. Team size: 15 users.',
    suggestedMessage: "Hi Sophie! I'd love to arrange that team demo we discussed. I have availability this Thursday or Friday afternoon. We can customize the demo to focus on the operations workflows most relevant to your team. What works best? 🎯",
    messages: [
      { type: 'ai', text: 'High-priority: VP-level lead requesting team demo. Act fast.', time: '1 hr ago' },
    ]
  },
]

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-warning/15 text-warning', icon: Clock },
  sent: { label: 'Sent', color: 'bg-primary/15 text-primary-light', icon: Send },
  replied: { label: 'Replied', color: 'bg-success/15 text-success', icon: CheckCheck },
  'no-response': { label: 'No Response', color: 'bg-danger/15 text-danger', icon: AlertCircle },
}

const priorityConfig = {
  high: 'bg-danger/15 text-danger border-danger/20',
  medium: 'bg-warning/15 text-warning border-warning/20',
  low: 'bg-primary/15 text-primary-light border-primary/20',
}

export default function FollowUpMessages() {
  const [selectedContact, setSelectedContact] = useState(followUpContacts[0])
  const [messageInput, setMessageInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const [contacts, setContacts] = useState(followUpContacts)
  const [showAiPanel, setShowAiPanel] = useState(false)

  const filteredContacts = contacts.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.reason.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'all' || c.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const handleSendMessage = () => {
    if (!messageInput.trim()) return
    const updated = contacts.map((c) => {
      if (c.id === selectedContact.id) {
        return {
          ...c,
          status: 'sent',
          messages: [...c.messages, { type: 'sent', text: messageInput, time: 'Just now' }],
        }
      }
      return c
    })
    setContacts(updated)
    setSelectedContact({
      ...selectedContact,
      status: 'sent',
      messages: [...selectedContact.messages, { type: 'sent', text: messageInput, time: 'Just now' }],
    })
    setMessageInput('')
  }

  const handleUseSuggestion = () => {
    setMessageInput(selectedContact.suggestedMessage)
  }

  return (
    <div className="p-6 lg:p-8 h-[calc(100vh-0px)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <MessageSquareText className="w-6 h-6 text-primary-light" />
            Follow-Up Messages
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            AI-powered follow-up messaging for leads who haven't purchased yet
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAiPanel(!showAiPanel)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary/15 text-secondary text-sm font-medium hover:bg-secondary/25 transition-all cursor-pointer"
          >
            <Bot className="w-4 h-4" />
            AI Assistant
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-all glow cursor-pointer">
            <Plus className="w-4 h-4" />
            New Campaign
          </button>
        </div>
      </div>

      <div className="flex gap-6 h-[calc(100%-80px)]">
        {/* Contact List */}
        <div className="w-[380px] shrink-0 glass-card rounded-2xl flex flex-col overflow-hidden">
          {/* Search & Filter */}
          <div className="p-4 border-b border-border/30 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-light/50 border border-border/30 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/40 transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-light/50 text-xs text-text-secondary hover:text-text-primary transition-all cursor-pointer"
              >
                <Filter className="w-3.5 h-3.5" />
                Filter
                <ChevronDown className={`w-3 h-3 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
              {showFilters && (
                <div className="flex gap-1.5 animate-fade-in">
                  {['all', 'pending', 'sent', 'replied', 'no-response'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                        filterStatus === status
                          ? 'bg-primary/20 text-primary-light'
                          : 'bg-surface-light/30 text-text-muted hover:text-text-secondary'
                      }`}
                    >
                      {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Contact Items */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredContacts.map((contact) => {
              const StatusIcon = statusConfig[contact.status].icon
              const isSelected = selectedContact?.id === contact.id
              return (
                <button
                  key={contact.id}
                  onClick={() => setSelectedContact(contact)}
                  className={`w-full text-left p-3.5 rounded-xl transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary/10 border border-primary/25'
                      : 'hover:bg-surface-light/40 border border-transparent'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {contact.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-semibold text-text-primary truncate">{contact.name}</p>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusConfig[contact.status].color}`}>
                          {statusConfig[contact.status].label}
                        </span>
                      </div>
                      <p className="text-xs text-text-muted truncate">{contact.reason}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${priorityConfig[contact.priority]}`}>
                          {contact.priority}
                        </span>
                        <span className="text-[11px] text-text-muted flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {contact.lastCall}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Message Panel */}
        <div className="flex-1 glass-card rounded-2xl flex flex-col overflow-hidden">
          {selectedContact ? (
            <>
              {/* Contact Header */}
              <div className="p-5 border-b border-border/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-white">
                    {selectedContact.avatar}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">{selectedContact.name}</h3>
                    <div className="flex items-center gap-3 text-xs text-text-muted">
                      <span>{selectedContact.email}</span>
                      <span>•</span>
                      <span>{selectedContact.phone}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${statusConfig[selectedContact.status].color}`}>
                    {statusConfig[selectedContact.status].label}
                  </span>
                  <span className={`text-[10px] font-medium px-2 py-1 rounded-full border ${priorityConfig[selectedContact.priority]}`}>
                    {selectedContact.priority} priority
                  </span>
                </div>
              </div>

              {/* Call Notes & Reason */}
              <div className="px-5 py-4 border-b border-border/20 bg-surface/30">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-warning/15 flex items-center justify-center shrink-0">
                    <AlertCircle className="w-4 h-4 text-warning" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-warning mb-1">Why didn't they buy?</p>
                    <p className="text-sm text-text-primary font-medium">{selectedContact.reason}</p>
                    <p className="text-xs text-text-muted mt-1">{selectedContact.notes}</p>
                  </div>
                </div>
              </div>

              {/* Message History */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {selectedContact.messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.type === 'sent' ? 'justify-end' : msg.type === 'received' ? 'justify-end' : 'justify-start'} animate-slide-up`}
                  >
                    {msg.type === 'ai' ? (
                      <div className="flex items-start gap-2 max-w-[80%]">
                        <div className="w-7 h-7 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                          <Sparkles className="w-3.5 h-3.5 text-secondary" />
                        </div>
                        <div className="bg-secondary/10 border border-secondary/20 rounded-xl rounded-tl-sm px-4 py-2.5">
                          <p className="text-xs text-secondary font-medium">{msg.text}</p>
                          <p className="text-[10px] text-text-muted mt-1">{msg.time}</p>
                        </div>
                      </div>
                    ) : msg.type === 'sent' ? (
                      <div className="max-w-[75%]">
                        <div className="bg-primary/20 border border-primary/20 rounded-xl rounded-br-sm px-4 py-2.5">
                          <p className="text-sm text-text-primary">{msg.text}</p>
                          <p className="text-[10px] text-text-muted mt-1 flex items-center gap-1 justify-end">
                            <CheckCheck className="w-3 h-3 text-primary-light" /> {msg.time}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="max-w-[75%]">
                        <div className="bg-success/10 border border-success/20 rounded-xl rounded-bl-sm px-4 py-2.5">
                          <p className="text-sm text-text-primary">{msg.text}</p>
                          <p className="text-[10px] text-text-muted mt-1">{msg.time}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* AI Suggestion */}
              <div className="px-5 py-3 border-t border-border/20">
                <div className="bg-gradient-to-r from-secondary/10 to-primary/10 border border-secondary/20 rounded-xl p-4 mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-secondary">
                      <Sparkles className="w-3.5 h-3.5" />
                      AI Suggested Message
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          const updated = { ...selectedContact, suggestedMessage: selectedContact.suggestedMessage }
                          setSelectedContact(updated)
                        }}
                        className="p-1 rounded-md hover:bg-surface-light/50 transition-all cursor-pointer"
                        title="Regenerate"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-text-muted" />
                      </button>
                      <button
                        onClick={() => navigator.clipboard.writeText(selectedContact.suggestedMessage)}
                        className="p-1 rounded-md hover:bg-surface-light/50 transition-all cursor-pointer"
                        title="Copy"
                      >
                        <Copy className="w-3.5 h-3.5 text-text-muted" />
                      </button>
                      <button
                        onClick={handleUseSuggestion}
                        className="px-2.5 py-1 rounded-lg bg-secondary/20 text-secondary text-[11px] font-medium hover:bg-secondary/30 transition-all cursor-pointer"
                      >
                        Use This
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">{selectedContact.suggestedMessage}</p>
                </div>
              </div>

              {/* Message Input */}
              <div className="px-5 pb-5">
                <div className="flex items-end gap-3">
                  <div className="flex-1 relative">
                    <textarea
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                      placeholder="Type your follow-up message..."
                      rows={2}
                      className="w-full px-4 py-3 rounded-xl bg-surface-light/50 border border-border/30 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/40 resize-none transition-all"
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!messageInput.trim()}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                      messageInput.trim()
                        ? 'gradient-primary text-white glow-sm hover:opacity-90'
                        : 'bg-surface-light/50 text-text-muted'
                    }`}
                  >
                    <Send className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-text-muted">
              <div className="text-center">
                <MessageSquareText className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Select a contact to view follow-up details</p>
              </div>
            </div>
          )}
        </div>

        {/* AI Assistant Panel */}
        {showAiPanel && (
          <div className="w-[300px] shrink-0 glass-card rounded-2xl flex flex-col overflow-hidden animate-scale-in">
            <div className="p-4 border-b border-border/30 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2">
                <Bot className="w-4 h-4 text-secondary" />
                AI Insights
              </h3>
              <button onClick={() => setShowAiPanel(false)} className="p-1 rounded-md hover:bg-surface-light/50 cursor-pointer">
                <X className="w-4 h-4 text-text-muted" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="p-3 rounded-xl bg-success/10 border border-success/20">
                <p className="text-xs font-semibold text-success mb-1">Best Time to Send</p>
                <p className="text-[11px] text-text-secondary">Based on engagement patterns, Tuesday 10AM-12PM has the highest open rate (78%).</p>
              </div>
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                <p className="text-xs font-semibold text-primary-light mb-1">Tone Analysis</p>
                <p className="text-[11px] text-text-secondary">This lead responds better to casual, friendly tone. Avoid formal language.</p>
              </div>
              <div className="p-3 rounded-xl bg-warning/10 border border-warning/20">
                <p className="text-xs font-semibold text-warning mb-1">Engagement Score</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-2 bg-surface-light rounded-full overflow-hidden">
                    <div className="h-full bg-warning rounded-full" style={{ width: '72%' }} />
                  </div>
                  <span className="text-[11px] font-semibold text-warning">72%</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20">
                <p className="text-xs font-semibold text-secondary mb-1">Recommended Actions</p>
                <ul className="text-[11px] text-text-secondary space-y-1.5 mt-1">
                  <li className="flex items-start gap-1.5">
                    <Zap className="w-3 h-3 text-secondary mt-0.5 shrink-0" />
                    Offer limited-time discount
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Zap className="w-3 h-3 text-secondary mt-0.5 shrink-0" />
                    Share customer success story
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Zap className="w-3 h-3 text-secondary mt-0.5 shrink-0" />
                    Schedule demo with team
                  </li>
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-danger/10 border border-danger/20">
                <p className="text-xs font-semibold text-danger mb-1">⚠️ Risk Alert</p>
                <p className="text-[11px] text-text-secondary">Lead has been inactive for 3+ days. Follow up within 24 hours to prevent churn.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
