# MAVRIQ AI — Premium SaaS Dashboard

A production-grade AI agent management dashboard built with **React + Vite + Tailwind CSS + React Hook Form**.

---

## 🚀 Quick Start

```bash
# 1. Unzip the project
unzip mavriq-dashboard.zip
cd mavriq-ai-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

---

## 📦 Build for Production

```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build
```

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.3 | UI framework |
| Vite | 5.3 | Build tool & dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| React Hook Form | 7.51 | Form management |
| Recharts | 2.12 | Charts & analytics |
| Google Fonts (Inter) | — | Typography |

---

## 📁 Project Structure

```
src/
├── App.jsx                    ← Root component + client-side routing
├── main.jsx                   ← Entry point
│
├── components/
│   ├── ui/                    ← Reusable primitives
│   │   ├── index.js           ← Barrel export
│   │   ├── Icon.jsx           ← SVG icon system
│   │   ├── Button.jsx
│   │   ├── Badge.jsx
│   │   ├── Toggle.jsx
│   │   ├── Card.jsx
│   │   ├── StatCard.jsx
│   │   └── Input.jsx          ← Input / Textarea / Select
│   │
│   ├── layout/                ← Shell components
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── Logo.jsx
│   │
│   └── agents/                ← Agent-specific tab components
│       ├── AgentKnowledge.jsx
│       ├── FirstMessage.jsx
│       └── AgentPrompts.jsx
│
├── pages/                     ← Full page views
│   ├── DashboardPage.jsx
│   ├── MyAgentsPage.jsx       ← List + Create agent
│   ├── AgentDetailsPage.jsx   ← 3-tab detail (Knowledge / Message / Prompts)
│   ├── AnalyticsPage.jsx
│   ├── PhoneNumbersPage.jsx
│   ├── LeadsPage.jsx
│   ├── CallHistoryPage.jsx
│   ├── MeetingsPage.jsx
│   ├── EmailsPage.jsx
│   ├── WhatsAppPage.jsx
│   ├── WidgetsPage.jsx
│   ├── IntegrationsPage.jsx
│   ├── AgentLeadsPage.jsx
│   └── SettingsPage.jsx
│
├── hooks/
│   ├── useTheme.js            ← Dark/Light mode toggle
│   └── useAgents.js           ← Agent state management
│
├── lib/
│   ├── data.js                ← Seed data (agents, leads, calls, integrations)
│   └── theme.js               ← Color tokens for dark/light
│
├── utils/
│   ├── cn.js                  ← classname helper
│   └── format.js              ← String/number formatters
│
└── styles/
    └── globals.css            ← Tailwind + full CSS design system
```

---

## ✅ Features

### Navigation (Sidebar — Main items only)
- Dashboards · My Agents · Analytics · Phone Numbers
- Leads · Call History · Meetings · Emails
- WhatsApp Messages · Widgets · Agent Leads · Integrations · Settings

### Agent System
- **My Agents** — table view, create agent with React Hook Form, toggle status
- **Agent Details Page** — opens when clicking an agent row
  - **Tab 1 — Agents Knowledge** — upload files, add URL/text, remove sources
  - **Tab 2 — First Message** — edit with React Hook Form + save confirmation
  - **Tab 3 — Agents Prompts** — system prompt editor with save confirmation

### Dashboard
- 4 stat cards (Total Calls, Total Agents, Today's Calls, Positive Leads)
- Credits donut chart + buy/support CTAs
- Calls target breakdown
- Recent call activity table

### Other Pages
- Analytics with agent filter + Excel export button
- Phone number assignment form
- Lead groups grid with delete
- Call history table with agent filter
- Calendar with date/time selection
- Agent emails viewer
- WhatsApp solutions (Bulk Sender + AI Agent)
- Widgets table with copy-to-clipboard
- Integrations grid (Salesforce, HubSpot, Twilio, Zendesk, etc.)
- Settings: profile form + credits/plan card

### Design System
- **Dark mode** (default) + **Light mode** toggle
- Collapsible sidebar with hamburger menu
- CSS variables for full theming
- Smooth animations (fade-in, slide-up)
- Responsive layout (mobile-friendly)
- Inter font (Google Fonts) + JetBrains Mono for code
- Accessible focus rings, ARIA roles

---

## 🎨 Color System

| Token | Dark | Light |
|-------|------|-------|
| `--bg` | `#0C0D10` | `#F5F6FA` |
| `--surface` | `#13141A` | `#FFFFFF` |
| `--accent` | `#818CF8` | `#6366F1` |
| `--success` | `#34D399` | `#10B981` |
| `--danger` | `#F87171` | `#EF4444` |
| `--warning` | `#FBBF24` | `#F59E0B` |

---

## ⚠️ Important Design Rules (Per Spec)

> The **sidebar must remain clean and minimal**.  
> Do NOT place the following in the sidebar:
> - Create Knowledge Base  
> - Agents Knowledge  
> - First Message  
> - Agents Prompts  
>
> These features appear **inside the Agent Details page as tabs**.

---

© 2026 MAVRIQ AI · Built with ❤️ using React + Tailwind
