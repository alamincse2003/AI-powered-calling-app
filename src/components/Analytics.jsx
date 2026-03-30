import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Phone,
  MessageSquareText,
  Users,
  DollarSign,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
} from 'lucide-react'

const weeklyData = [
  { day: 'Mon', calls: 42, followUps: 15, conversions: 6 },
  { day: 'Tue', calls: 55, followUps: 22, conversions: 9 },
  { day: 'Wed', calls: 38, followUps: 12, conversions: 5 },
  { day: 'Thu', calls: 63, followUps: 28, conversions: 12 },
  { day: 'Fri', calls: 51, followUps: 18, conversions: 8 },
  { day: 'Sat', calls: 24, followUps: 8, conversions: 3 },
  { day: 'Sun', calls: 15, followUps: 5, conversions: 2 },
]

const maxCalls = Math.max(...weeklyData.map((d) => d.calls))

const topPerformers = [
  { name: 'Email Follow-Up', rate: '42%', total: 156, color: 'primary' },
  { name: 'SMS Reminder', rate: '38%', total: 89, color: 'secondary' },
  { name: 'Discount Offer', rate: '55%', total: 67, color: 'success' },
  { name: 'Demo Invite', rate: '31%', total: 45, color: 'warning' },
  { name: 'Case Study Share', rate: '28%', total: 34, color: 'accent' },
]

const funnelData = [
  { stage: 'Total Leads', count: 1247, pct: 100, color: 'from-primary/40 to-primary/10' },
  { stage: 'Contacted', count: 856, pct: 68.6, color: 'from-secondary/40 to-secondary/10' },
  { stage: 'Follow-Up Sent', count: 423, pct: 33.9, color: 'from-warning/40 to-warning/10' },
  { stage: 'Replied', count: 198, pct: 15.9, color: 'from-accent/40 to-accent/10' },
  { stage: 'Converted', count: 89, pct: 7.1, color: 'from-success/40 to-success/10' },
]

export default function Analytics() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-primary-light" />
          Analytics
        </h1>
        <p className="text-text-secondary text-sm mt-1">Track performance and conversion metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Revenue Generated', value: '$24,580', change: '+18.2%', trend: 'up', icon: DollarSign, color: 'success' },
          { label: 'Follow-Up Rate', value: '89.3%', change: '+5.4%', trend: 'up', icon: MessageSquareText, color: 'primary' },
          { label: 'Avg Call Duration', value: '6:42', change: '-0:32', trend: 'down', icon: Clock, color: 'warning' },
          { label: 'Conversion Rate', value: '34.2%', change: '+7.1%', trend: 'up', icon: Target, color: 'secondary' },
        ].map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="glass-card rounded-2xl p-5 animate-slide-up" style={{ animationDelay: `${idx * 80}ms` }}>
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-${stat.color}/15 flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 text-${stat.color}`} />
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
        {/* Weekly Chart */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-6">Weekly Overview</h2>
          <div className="flex items-end gap-3 h-[200px]">
            {weeklyData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col items-center gap-1 flex-1 justify-end">
                  <span className="text-[10px] font-semibold text-primary-light">{d.calls}</span>
                  <div
                    className="w-full max-w-[32px] rounded-t-lg bg-gradient-to-t from-primary to-primary-light/60 transition-all duration-500 hover:opacity-80"
                    style={{ height: `${(d.calls / maxCalls) * 140}px` }}
                  />
                </div>
                <span className="text-[11px] text-text-muted font-medium">{d.day}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border/20">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-primary" />
              <span className="text-xs text-text-muted">Calls</span>
            </div>
            <div className="text-xs text-text-secondary">
              Total: <span className="font-semibold text-text-primary">288 calls</span> this week
            </div>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-5">Conversion Funnel</h2>
          <div className="space-y-3">
            {funnelData.map((item, idx) => (
              <div key={idx} className="animate-slide-up" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-text-secondary">{item.stage}</span>
                  <span className="text-xs font-bold text-text-primary">{item.count.toLocaleString()}</span>
                </div>
                <div className="h-3 bg-surface-light/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-700`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
                <p className="text-[10px] text-text-muted mt-0.5 text-right">{item.pct}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Follow-Up Campaign Performance */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-text-primary mb-5">Follow-Up Campaign Performance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {topPerformers.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border border-${item.color}/20 bg-${item.color}/5 hover:bg-${item.color}/10 transition-all`}
            >
              <p className="text-sm font-semibold text-text-primary mb-1">{item.name}</p>
              <p className={`text-2xl font-bold text-${item.color}`}>{item.rate}</p>
              <p className="text-xs text-text-muted mt-1">
                {item.total} sent • Conversion rate
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
