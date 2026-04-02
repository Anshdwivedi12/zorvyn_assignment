<div align="center">
  
# 💰 FinancePro Dashboard

A professional, fully-featured personal finance and transaction management dashboard. Built to be interactive, visually stunning, and highly responsive.

**[Explore the Code]** · **[Report a Bug]** · **[Request Feature]**

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Vanilla_CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="Vanilla CSS" />
</p>

---

</div>

## 🚀 Features Highlights

This dashboard brings a seamless, animated, and dark-themed UI to life with realistic mock data capabilities.

- 🇮🇳 **Indian Localization**: Natively styled with the `₹` (Indian Rupee) symbol, specific locales (`en-IN`), and localized placeholder names.
- 🌓 **Advanced Theme Engine**: Effortlessly toggle between a carefully curated Dark Mode and Light Mode, utilizing CSS variables.
- 🌫️ **Glassmorphism Design**: Modern, frosted glass styling for cards, modals, and sidebars, delivering a premium feel.
- ✨ **Micro-Animations**: Powered by `framer-motion` to provide smooth layout transitions, interactive buttons, and spring-loaded dialogs.
- 📊 **Dynamic Data Grouping & Filtering**: Interactively filter transactions by Date Ranges, Categories, or visually group them by Type/Category.
- 💾 **Data Persistence**: Context-driven architecture seamlessly synchronized with `localStorage` so you never lose your data to a page refresh.
- 📥 **One-Click Export**: Export your generated transactions instantly to **CSV** or **JSON** for offline analysis.
- ⏳ **Mock API Integration**: Simulates professional data loading states for true frontend evaluation.

---

## 🛠️ Architecture & Tech Stack

- **Framework**: `React 18` + `Vite` (Lightning fast HMR & build).
- **Styling**: `Vanilla CSS` with a robust custom variables system (no CSS frameworks!).
- **Icons**: `lucide-react` for beautifully crisp scalable vector icons.
- **Charts**: `recharts` for highly customized, responsive area and pie charts.
- **State Management**: `React Context API` configured with custom hooks (`useDashboard()`).

---

## 💻 Getting Started locally

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need `npm` or `yarn` installed on your machine.

### Installation

1. **Clone the repository**
   ```sh
   git clone https://github.com/Anshdwivedi12/zorvyn_assignment.git
   ```
2. **Navigate to the directory**
   ```sh
   cd zorvyn_assignment
   ```
3. **Install NPM packages**
   ```sh
   npm install
   ```
4. **Start the Development Server**
   ```sh
   npm run dev
   ```
5. Open your browser to `http://localhost:5173` to view the dashboard!

---

## 🎨 UI Showcase Walkthrough

- **Sidebar Configuration**: Persistent navigation built on flexbox layouts.
- **Cards & Data Display**: Flex & Grid alignments dynamically adjust to mobile and desktop width.
- **Interactive Modals**: Form validation, error tooltips, and smooth focus rings provide excellent user feedback.

### Project Structure Overview
```text
src/
├── components/          # Reusable UI Blocks
│   ├── Dashboard/       # Overview Charts & Stats
│   ├── Insights/        # Intelligent Data Readouts
│   ├── Transactions/    # Transaction Tables & Modals
│   ├── Header.jsx       # Global Navigation & Theme Toggles
│   └── Sidebar.jsx      # Navigation Menu
├── context/
│   └── DashboardContext.jsx # The Global State Engine
├── App.jsx              # Main Integration Point
└── index.css            # The Design System Core
```

---

<div align="center">
  <i>Assignment developed with meticulous attention to detail.</i>
</div>
