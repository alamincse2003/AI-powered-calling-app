import {
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Search,
  Clock,
  Calendar,
  ArrowUpRight,
  Play,
  MoreVertical,
} from 'lucide-react'

const calls = [
  { id: 1, name: 'Sarah Johnson', phone: '+1 (555) 234-5678', avatar: 'SJ', type: 'outgoing', status: 'completed', duration: '4:32', date: 'Today, 9:15 AM', recording: true },
  { id: 2, name: 'Mike Chen', phone: '+1 (555) 876-5432', avatar: 'MC', type: 'incoming', status: 'missed', duration: '-', date: 'Today, 8:45 AM', recording: false },
  { id: 3, name: 'Emily Davis', phone: '+1 (555) 345-6789', avatar: 'ED', type: 'outgoing', status: 'completed', duration: '8:15', date: 'Today, 7:30 AM', recording: true },
  { id: 4, name: 'James Wilson', phone: '+1 (555) 567-8901', avatar: 'JW', type: 'incoming', status: 'completed', duration: '2:45', date: 'Yesterday, 4:20 PM', recording: true },
  { id: 5, name: 'Lisa Anderson', phone: '+1 (555) 432-1098', avatar: 'LA', type: 'outgoing', status: 'completed', duration: '6:20', date: 'Yesterday, 2:10 PM', recording: true },
  { id: 6, name: 'Robert Taylor', phone: '+1 (555) 111-2233', avatar: 'RT', type: 'outgoing', status: 'completed', duration: '12:05', date: 'Yesterday, 11:00 AM', recording: true },
  { id: 7, name: 'Amanda White', phone: '+1 (555) 444-5566', avatar: 'AW', type: 'incoming', status: 'missed', duration: '-', date: 'Mar 27, 3:45 PM', recording: false },
  { id: 8, name: 'David Brown', phone: '+1 (555) 777-8899', avatar: 'DB', type: 'outgoing', status: 'completed', duration: '5:40', date: 'Mar 27, 1:30 PM', recording: true },
  { id: 9, name: 'Jennifer Lee', phone: '+1 (555) 222-3344', avatar: 'JL', type: 'incoming', status: 'completed', duration: '15:22', date: 'Mar 26, 10:15 AM', recording: true },
  { id: 10, name: 'Marcus Johnson', phone: '+1 (555) 999-0011', avatar: 'MJ', type: 'outgoing', status: 'completed', duration: '3:10', date: 'Mar 25, 9:00 AM', recording: true },
]

const typeIcons = {
  outgoing: PhoneOutgoing,
  incoming: PhoneIncoming,
}

export default function CallHistory({ onStartCall }) {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <Phone className="w-6 h-6 text-primary-light" />
            Call History
          </h1>
          <p className="text-text-secondary text-sm mt-1">View and manage all your past calls</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search calls..."
              className="pl-10 pr-4 py-2.5 rounded-xl bg-surface-light/50 border border-border/30 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/40 transition-all w-[240px]"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Calls', value: '1,247', icon: Phone, color: 'primary' },
          { label: 'Outgoing', value: '856', icon: PhoneOutgoing, color: 'success' },
          { label: 'Incoming', value: '312', icon: PhoneIncoming, color: 'accent' },
          { label: 'Missed', value: '79', icon: PhoneMissed, color: 'danger' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} className="glass-card rounded-2xl p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl bg-${s.color}/15 flex items-center justify-center`}>
                <Icon className={`w-5 h-5 text-${s.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-text-primary">{s.value}</p>
                <p className="text-xs text-text-muted">{s.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Call List */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[1fr_140px_100px_100px_120px_70px] gap-4 px-6 py-3.5 border-b border-border/30 text-xs font-semibold text-text-muted uppercase tracking-wider">
          <span>Contact</span>
          <span>Date</span>
          <span>Type</span>
          <span>Duration</span>
          <span>Status</span>
          <span>Action</span>
        </div>
        {calls.map((call, idx) => {
          const TypeIcon = typeIcons[call.type]
          return (
            <div
              key={call.id}
              className="grid grid-cols-[1fr_140px_100px_100px_120px_70px] gap-4 px-6 py-4 border-b border-border/10 hover:bg-surface-light/30 transition-all group items-center"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white">
                  {call.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{call.name}</p>
                  <p className="text-xs text-text-muted">{call.phone}</p>
                </div>
              </div>
              <div className="flex items-center text-xs text-text-secondary">
                <Calendar className="w-3 h-3 mr-1.5 text-text-muted" />
                {call.date}
              </div>
              <div className="flex items-center gap-1.5">
                <TypeIcon className={`w-3.5 h-3.5 ${call.type === 'outgoing' ? 'text-success' : 'text-accent'}`} />
                <span className="text-xs text-text-secondary capitalize">{call.type}</span>
              </div>
              <div className="flex items-center text-sm text-text-primary font-medium">
                <Clock className="w-3 h-3 mr-1.5 text-text-muted" />
                {call.duration}
              </div>
              <span className={`text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full w-fit ${
                call.status === 'completed' ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger'
              }`}>
                {call.status}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onStartCall(call)}
                  className="w-8 h-8 rounded-lg bg-success/10 text-success flex items-center justify-center hover:bg-success/20 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                >
                  <Phone className="w-3.5 h-3.5" />
                </button>
                {call.recording && (
                  <button className="w-8 h-8 rounded-lg bg-primary/10 text-primary-light flex items-center justify-center hover:bg-primary/20 transition-all cursor-pointer opacity-0 group-hover:opacity-100">
                    <Play className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
