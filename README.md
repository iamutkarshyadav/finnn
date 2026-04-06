# Antigravity Finance Dashboard

A production-grade, high-performance finance tracking application built with React 19, Vite, and Zustand. This dashboard provides users with real-time insights into their spending, income, and overall financial health with a premium, responsive UI.

## 🚀 Features

- **Financial Overview**: Real-time calculation of Total Balance, Income, and Expenses.
- **Interactive Charts**:
  - **Balance Trend**: Area chart visualizing income vs. expenses over time.
  - **Category Breakdown**: Pie chart showing spending distribution across different categories.
- **Transaction Management**:
  - Full CRUD (Create, Read, Update, Delete) for financial records.
  - Advanced filtering by category and transaction type.
  - Real-time search functionality.
- **Role-Based Access Control (RBAC)**:
  - **Admin**: Full control over transactions (Add, Edit, Delete).
  - **Viewer**: Read-only access to data and analytics.
- **Dark Mode Support**: Beautifully crafted dark and light themes with smooth transitions.
- **Persistent State**: Data is automatically saved to local storage using Zustand middleware.
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewports.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: [Zustand 5](https://zustand-demo.pmnd.rs/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Date Handling**: [date-fns](https://date-fns.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📂 Architecture

The project follows a clean, modular architecture:

```text
src/
├── components/   # Reusable UI and Feature components
│   ├── charts/   # Recharts implementations
│   ├── dashboard/# Summary cards and layout-specific components
│   ├── ui/        # Atomic UI components (Button, Card, Input)
│   └── transactions/ # CRUD-related components
├── store/        # Zustand global state management
├── utils/        # Business logic and formatting helpers
├── pages/        # Main route views
├── layouts/      # High-level UI wrappers (Sidebar, Header)
├── types/        # TypeScript interfaces and types
└── data/         # Mock data and initial state seeding
```

## 🔐 Role Simulation

You can toggle between **Admin** and **Viewer** roles using the switcher in the header:
- **Admin**: Enables "Add Transaction" button and table actions (Edit/Delete).
- **Viewer**: Restricts all write operations, providing a safe "read-only" environment for reviewing data.

## 📦 Setup Instructions

Follow these steps to run the project locally:

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd finnn
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🔮 Future Improvements

- [ ] **Multi-currency Support**: Allow tracking in different currencies with real-time conversion.
- [ ] **Data Export**: Export transaction history to CSV or PDF reports.
- [ ] **Sub-categories**: More granular spending analysis.
- [ ] **Budgeting**: Set monthly targets and receive alerts when nearing limits.
- [ ] **Bank API Integration**: Connect to real banking institutions via Plaid or similar APIs.

---

Built with ❤️ by the Antigravity Team.
