# 📞 CallFlow AI — Smart Follow-Up Messaging

> AI-powered calling app with intelligent follow-up messaging to re-engage leads and boost conversions.

![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🚀 Overview

**CallFlow AI** is a modern, AI-powered calling application designed to help sales teams manage calls and automate follow-up messaging for leads who haven't purchased yet. The app uses AI to analyze call data, suggest personalized follow-up messages, and provide actionable insights to improve conversion rates.

### ✨ Key Features

| Feature | Description |
|---------|-------------|
| 📊 **Dashboard** | Real-time overview of calls, follow-ups, conversions, and missed calls with trend indicators |
| 💬 **AI Follow-Up Messages** | Smart, AI-generated follow-up messages based on call context and lead behavior |
| 📞 **Call History** | Complete log of all incoming, outgoing, and missed calls with recordings |
| 👥 **Contact Management** | Organized contact cards with starring, search, and quick actions |
| 📈 **Analytics** | Weekly charts, conversion funnels, and campaign performance tracking |
| 🤖 **AI Insights Panel** | Real-time AI recommendations including best send times, tone analysis, and engagement scores |
| 🎙️ **Active Call UI** | Live call interface with wave animation, AI insights, mute/speaker controls, and live transcript |

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Routing:** React Router DOM
- **Font:** Inter (Google Fonts)

---

## 📁 Project Structure

```
client_app/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── ActiveCall.jsx       # Live call modal with controls & AI insights
│   │   ├── Analytics.jsx        # Analytics dashboard with charts & funnels
│   │   ├── CallHistory.jsx      # Call history table with filters
│   │   ├── Contacts.jsx         # Contact card grid with management
│   │   ├── Dashboard.jsx        # Main dashboard with stats & overview
│   │   ├── FollowUpMessages.jsx # Core follow-up messaging system
│   │   └── Sidebar.jsx          # Navigation sidebar with AI status
│   ├── App.jsx              # Main app with view routing
│   ├── App.css              # (Managed by Tailwind)
│   ├── index.css            # Tailwind config, theme, animations
│   └── main.jsx             # React entry point
├── index.html               # HTML template with Inter font
├── vite.config.js           # Vite + React + Tailwind plugin config
├── package.json
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/callflow-ai.git
cd callflow-ai

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173/** (or the next available port).

### Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist/` folder.

---

## 🎨 Design System

### Color Palette

| Token | Color | Usage |
|-------|-------|-------|
| `--color-primary` | `#6366f1` (Indigo) | Primary actions, highlights |
| `--color-secondary` | `#8b5cf6` (Violet) | AI features, secondary elements |
| `--color-accent` | `#06b6d4` (Cyan) | Accent highlights |
| `--color-success` | `#10b981` (Emerald) | Positive states, active indicators |
| `--color-warning` | `#f59e0b` (Amber) | Warnings, pending states |
| `--color-danger` | `#ef4444` (Red) | Errors, missed calls, high priority |
| `--color-surface` | `#0f172a` (Slate) | Dark background surfaces |

### Custom Utilities

- **`.glass`** — Glassmorphism effect with blur and translucent background
- **`.glass-card`** — Subtle glass card variant
- **`.gradient-primary`** — Indigo → Violet → Cyan gradient
- **`.gradient-text`** — Gradient text with background clip
- **`.glow`** / **`.glow-sm`** — Neon glow box shadows

### Animations

- `animate-float` — Gentle floating motion
- `animate-pulse-glow` — Pulsing glow effect (used on active call avatar)
- `animate-slide-up` — Slide up entrance
- `animate-fade-in` — Fade in entrance
- `animate-scale-in` — Scale in entrance
- `animate-wave` — Audio wave bar animation

---

## 💬 Follow-Up Messaging System

The core feature of CallFlow AI. Here's how it works:

1. **Call Analysis** — After each call, the AI analyzes the conversation context
2. **Reason Detection** — Automatically identifies why the lead didn't purchase (price, competitors, approval needed, etc.)
3. **Message Generation** — AI generates personalized follow-up messages based on the lead's specific objections
4. **AI Insights** — Provides best send times, tone analysis, engagement scores, and recommended actions
5. **Send & Track** — Send messages directly and track status (Pending → Sent → Replied / No Response)

---

## 📸 Screenshots

### Dashboard
- Real-time stats cards with trend indicators
- Recent calls list with quick call-back action
- Pending follow-ups with priority badges

### Follow-Up Messages
- Contact list with search & status filters
- Message history with AI suggestions
- AI Assistant panel with engagement insights

### Active Call
- Live call timer with wave animation
- AI live insights during the call
- Mute, speaker, hold, and transcript controls

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Al Amin**

---

<p align="center">
  Made with ❤️ using React + Tailwind CSS
</p>
