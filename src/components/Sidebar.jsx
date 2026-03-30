import {
  LayoutDashboard,
  MessageSquareText,
  Phone,
  Users,
  BarChart3,
  Settings,
  Headphones,
  Sparkles,
  LogOut,
} from 'lucide-react'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'follow-up', label: 'Follow-Up', icon: MessageSquareText },
  { id: 'calls', label: 'Call History', icon: Phone },
  { id: 'contacts', label: 'Contacts', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

export default function Sidebar({ activeView, setActiveView }) {
  return (
    <aside className="w-[260px] h-screen flex flex-col glass border-r border-border/50 shrink-0">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-border/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-sm">
            <Headphones className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-text-primary tracking-tight">
              CallFlow
            </h1>
            <span className="text-xs text-text-muted flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-primary-light" />
              AI Powered
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
                ${isActive
                  ? 'bg-primary/15 text-primary-light border border-primary/20 glow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-light/50'
                }`}
            >
              <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-primary-light' : ''}`} />
              {item.label}
              {item.id === 'follow-up' && (
                <span className="ml-auto bg-danger/20 text-danger text-[10px] font-bold px-2 py-0.5 rounded-full">
                  12
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* AI Status */}
      <div className="px-4 py-3">
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-xs font-medium text-success">AI Agent Active</span>
          </div>
          <p className="text-[11px] text-text-muted leading-relaxed">
            Processing 3 follow-up campaigns with 89% engagement rate
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-border/30 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-text-secondary hover:text-text-primary hover:bg-surface-light/50 transition-all cursor-pointer">
          <Settings className="w-[18px] h-[18px]" />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-text-secondary hover:text-danger hover:bg-danger/10 transition-all cursor-pointer">
          <LogOut className="w-[18px] h-[18px]" />
          Log Out
        </button>
      </div>
    </aside>
  )
}
