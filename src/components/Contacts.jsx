import { useState } from 'react'
import {
  Users,
  Search,
  Plus,
  Phone,
  Mail,
  MessageSquareText,
  MoreVertical,
  Star,
  StarOff,
  Building2,
  MapPin,
} from 'lucide-react'

const contactsData = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@techcorp.com', phone: '+1 (555) 234-5678', avatar: 'SJ', company: 'TechCorp Inc.', location: 'San Francisco, CA', status: 'active', starred: true, lastContact: '2 hrs ago', totalCalls: 12 },
  { id: 2, name: 'Mike Chen', email: 'mike.c@startup.io', phone: '+1 (555) 876-5432', avatar: 'MC', company: 'StartUp.io', location: 'New York, NY', status: 'lead', starred: false, lastContact: '1 day ago', totalCalls: 5 },
  { id: 3, name: 'Emily Davis', email: 'emily.d@design.co', phone: '+1 (555) 345-6789', avatar: 'ED', company: 'Design Co.', location: 'Austin, TX', status: 'active', starred: true, lastContact: '3 hrs ago', totalCalls: 18 },
  { id: 4, name: 'James Wilson', email: 'james.w@corp.net', phone: '+1 (555) 567-8901', avatar: 'JW', company: 'Corp Network', location: 'Chicago, IL', status: 'inactive', starred: false, lastContact: '1 week ago', totalCalls: 3 },
  { id: 5, name: 'Lisa Anderson', email: 'lisa.a@retail.com', phone: '+1 (555) 432-1098', avatar: 'LA', company: 'Retail Plus', location: 'Seattle, WA', status: 'lead', starred: false, lastContact: '2 days ago', totalCalls: 7 },
  { id: 6, name: 'Robert Taylor', email: 'robert.t@fin.com', phone: '+1 (555) 111-2233', avatar: 'RT', company: 'FinTech Solutions', location: 'Boston, MA', status: 'active', starred: true, lastContact: '5 hrs ago', totalCalls: 22 },
  { id: 7, name: 'Amanda White', email: 'amanda.w@media.co', phone: '+1 (555) 444-5566', avatar: 'AW', company: 'Media Group', location: 'Los Angeles, CA', status: 'lead', starred: false, lastContact: '3 days ago', totalCalls: 4 },
  { id: 8, name: 'David Brown', email: 'david.b@health.org', phone: '+1 (555) 777-8899', avatar: 'DB', company: 'HealthFirst', location: 'Denver, CO', status: 'active', starred: false, lastContact: '6 hrs ago', totalCalls: 15 },
]

const statusColors = {
  active: 'bg-success/15 text-success',
  lead: 'bg-warning/15 text-warning',
  inactive: 'bg-text-muted/15 text-text-muted',
}

export default function Contacts({ onStartCall }) {
  const [search, setSearch] = useState('')
  const [contacts, setContacts] = useState(contactsData)

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase())
  )

  const toggleStar = (id) => {
    setContacts(contacts.map((c) => c.id === id ? { ...c, starred: !c.starred } : c))
  }

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <Users className="w-6 h-6 text-primary-light" />
            Contacts
          </h1>
          <p className="text-text-secondary text-sm mt-1">Manage your contacts and leads</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl bg-surface-light/50 border border-border/30 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/40 transition-all w-[240px]"
            />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-all glow cursor-pointer">
            <Plus className="w-4 h-4" />
            Add Contact
          </button>
        </div>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((contact, idx) => (
          <div
            key={contact.id}
            className="glass-card rounded-2xl p-5 hover:border-primary/25 transition-all duration-300 group animate-slide-up"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-white">
                  {contact.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{contact.name}</p>
                  <p className="text-xs text-text-muted flex items-center gap-1">
                    <Building2 className="w-3 h-3" /> {contact.company}
                  </p>
                </div>
              </div>
              <button
                onClick={() => toggleStar(contact.id)}
                className="p-1 cursor-pointer"
              >
                {contact.starred
                  ? <Star className="w-4 h-4 text-warning fill-warning" />
                  : <StarOff className="w-4 h-4 text-text-muted hover:text-warning transition-colors" />
                }
              </button>
            </div>

            <div className="space-y-2 mb-4">
              <p className="text-xs text-text-secondary flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-text-muted" /> {contact.email}
              </p>
              <p className="text-xs text-text-secondary flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-text-muted" /> {contact.phone}
              </p>
              <p className="text-xs text-text-secondary flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-text-muted" /> {contact.location}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border/20">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${statusColors[contact.status]}`}>
                  {contact.status}
                </span>
                <span className="text-[11px] text-text-muted">{contact.totalCalls} calls</span>
              </div>
              <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all">
                <button
                  onClick={() => onStartCall(contact)}
                  className="w-8 h-8 rounded-lg bg-success/15 text-success flex items-center justify-center hover:bg-success/25 transition-all cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-primary/15 text-primary-light flex items-center justify-center hover:bg-primary/25 transition-all cursor-pointer">
                  <MessageSquareText className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
