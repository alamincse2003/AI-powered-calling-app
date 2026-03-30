import {
  Phone,
  PhoneOutgoing,
  PhoneMissed,
  MessageSquareText,
  TrendingUp,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Sparkles,
  ChevronRight,
} from 'lucide-react'

const stats = [
  {
    label: 'Total Calls Today',
    value: '247',
    change: '+12.5%',
    trend: 'up',
    icon: Phone,
    color: 'primary',
  },
  {
    label: 'Follow-ups Sent',
    value: '89',
    change: '+24.3%',
    trend: 'up',
    icon: MessageSquareText,
    color: 'secondary',
  },
  {
    label: 'Conversion Rate',
    value: '34.2%',
    change: '+5.7%',
    trend: 'up',
    icon: TrendingUp,
    color: 'success',
  },
  {
    label: 'Missed Calls',
    value: '12',
    change: '-8.1%',
    trend: 'down',
    icon: PhoneMissed,
    color: 'danger',
  },
]

const recentCalls = [
  { name: 'Sarah Johnson', phone: '+1 (555) 234-5678', time: '2 min ago', status: 'completed', duration: '4:32', avatar: 'SJ' },
  { name: 'Mike Chen', phone: '+1 (555) 876-5432', time: '15 min ago', status: 'missed', duration: '-', avatar: 'MC' },
  { name: 'Emily Davis', phone: '+1 (555) 345-6789', time: '32 min ago', status: 'completed', duration: '8:15', avatar: 'ED' },
  { name: 'James Wilson', phone: '+1 (555) 567-8901', time: '1 hr ago', status: 'follow-up', duration: '2:45', avatar: 'JW' },
  { name: 'Lisa Anderson', phone: '+1 (555) 432-1098', time: '2 hrs ago', status: 'completed', duration: '6:20', avatar: 'LA' },
]

const pendingFollowUps = [
  { name: 'Robert Taylor', reason: 'Price concern - needs discount offer', priority: 'high', daysAgo: 1 },
  { name: 'Amanda White', reason: 'Comparing with competitors', priority: 'medium', daysAgo: 2 },
  { name: 'David Brown', reason: 'Needs manager approval', priority: 'low', daysAgo: 3 },
  { name: 'Jennifer Lee', reason: 'Feature request - API integration', priority: 'high', daysAgo: 1 },
]

const colorMap = {
  primary: 'bg-primary/15 text-primary-light',
  secondary: 'bg-secondary/15 text-secondary',
  success: 'bg-success/15 text-success',
  danger: 'bg-danger/15 text-danger',
}

const iconBgMap = {
  primary: 'bg-primary/20',
  secondary: 'bg-[#8b5cf6]/20',
  success: 'bg-success/20',
  danger: 'bg-danger/20',
}

export default function Dashboard({ onStartCall }) {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            Good Morning, <span className="gradient-text">Al Amin</span> 👋
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            Here's your AI calling dashboard overview
          </p>
        </div>
        <button
          onClick={() => onStartCall({ name: 'New Call', phone: '', avatar: 'NC' })}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-all glow cursor-pointer"
        >
          <PhoneOutgoing className="w-4 h-4" />
          New Call
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div
              key={idx}
              className="glass-card rounded-2xl p-5 hover:border-primary/30 transition-all duration-300 group animate-slide-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl ${iconBgMap[stat.color]} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${colorMap[stat.color].split(' ')[1]}`} />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-semibold ${stat.trend === 'up' ? 'text-success' : 'text-danger'}`}>
                  {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-text-primary">{stat.value}</h3>
              <p className="text-xs text-text-muted mt-1">{stat.label}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Calls */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
              <Phone className="w-5 h-5 text-primary-light" />
              Recent Calls
            </h2>
            <button className="text-xs text-primary-light hover:text-primary font-medium flex items-center gap-1 cursor-pointer">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentCalls.map((call, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-light/40 transition-all group"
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
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      call.status === 'completed' ? 'bg-success/15 text-success' :
                      call.status === 'missed' ? 'bg-danger/15 text-danger' :
                      'bg-warning/15 text-warning'
                    }`}>
                      {call.status}
                    </span>
                    <p className="text-[11px] text-text-muted mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {call.time}
                    </p>
                  </div>
                  <button
                    onClick={() => onStartCall(call)}
                    className="opacity-0 group-hover:opacity-100 w-8 h-8 rounded-lg bg-success/15 text-success flex items-center justify-center hover:bg-success/25 transition-all cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Follow-Ups */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-warning" />
              Follow-Ups
            </h2>
            <span className="bg-danger/20 text-danger text-[10px] font-bold px-2.5 py-1 rounded-full">
              {pendingFollowUps.length} Pending
            </span>
          </div>
          <div className="space-y-3">
            {pendingFollowUps.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-border/30 hover:border-primary/20 transition-all group"
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm font-medium text-text-primary">{item.name}</p>
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                    item.priority === 'high' ? 'bg-danger/15 text-danger' :
                    item.priority === 'medium' ? 'bg-warning/15 text-warning' :
                    'bg-primary/15 text-primary-light'
                  }`}>
                    {item.priority}
                  </span>
                </div>
                <p className="text-xs text-text-muted mb-3">{item.reason}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-text-muted">{item.daysAgo}d ago</span>
                  <button className="text-[11px] font-medium text-primary-light hover:text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all cursor-pointer">
                    <MessageSquareText className="w-3 h-3" /> Send Message
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
